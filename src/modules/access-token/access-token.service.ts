import { type JwtPayload } from "jsonwebtoken"
import { AccessToken } from "../../models/access.model.js"
import {
 AccessTokenStatus,
 generateAccessTokenSchema,
 tokenStringSchema,
 type GenerateAccessTokenInput
} from "./access-token.validation.js"
import { JwtHelper } from "../../utils/jwt.helper.js"
import { MongoHelper } from "../../utils/mongo.helper.js"

const TOKEN_TTL_MINUTES = 30

export interface AccessTokenJwtPayload extends JwtPayload {
 userId: string
 userName: string
 accessToken: string
}

export class AccessTokenService {
 /**
  * 1. LOGIN: Generates a new active access token and returns a signed JWT.
  */
 async generate(data: GenerateAccessTokenInput) {
  const { userId, userName } = generateAccessTokenSchema.parse(data)

  const rawAccessToken = JwtHelper.generateAlphanumericString(32)
  const validDate = new Date(Date.now() + TOKEN_TTL_MINUTES * 60 * 1000)

  await AccessToken.create({
   userId: MongoHelper.toObjectId(userId),
   userName,
   accessToken: rawAccessToken,
   status: AccessTokenStatus.ACTIVE,
   validDate
  })

  const jwtToken = JwtHelper.generateToken(
   { userId, userName, accessToken: rawAccessToken },
   `${TOKEN_TTL_MINUTES}m`
  )

  return jwtToken
 }

 /**
  * 2. PRIVATE ROUTES: Validates JWT signature, database status, and expiration.
  */
 async verify(rawJwtToken: string) {
  const { token } = tokenStringSchema.parse({ token: rawJwtToken })

  // Verify cryptographic signature & JWT exp
  const decoded = JwtHelper.verifyToken<AccessTokenJwtPayload>(token)

  // Fetch matching token record from MongoDB
  const tokenRecord = await AccessToken.findOne({
   userId: decoded.userId,
   accessToken: decoded.accessToken
  })

  if (!tokenRecord) throw new Error("Access token not found")

  // Block REVOKED, SUSPENDED, or already EXPIRED tokens
  if (tokenRecord.status !== AccessTokenStatus.ACTIVE) throw new Error(`Access token is ${tokenRecord.status.toLowerCase()}`)

  // Check database expiration timestamp
  if (tokenRecord.validDate <= new Date()) {
   tokenRecord.status = AccessTokenStatus.EXPIRED
   await tokenRecord.save()
   throw new Error("Access token has expired")
  }

  return {
   userId: tokenRecord.userId,
   userName: tokenRecord.userName,
   tokenId: tokenRecord._id
  }
 }

 /**
  * 3. REFRESH: Rotates an active token by revoking the old one and issuing a new one.
  */
 async refresh(rawJwtToken: string) {
  // Ensure the current token is still ACTIVE and unexpired (blocks revoked tokens)
  const verified = await this.verify(rawJwtToken)

  // Revoke the old token immediately to prevent reuse
  await AccessToken.findByIdAndUpdate(verified.tokenId, { status: AccessTokenStatus.REVOKED })

  // Issue a brand new token
  return this.generate({ userId: verified.userId.toString(), userName: verified.userName })
 }

 /**
  * 4. LOGOUT: Permanently revokes a token so it cannot be used for private routes or refresh.
  */
 async revoke(rawJwtToken: string) {
  const { token } = tokenStringSchema.parse({ token: rawJwtToken })

  // Decode/verify signature to locate the record
  const decoded = JwtHelper.verifyToken<AccessTokenJwtPayload>(token)

  const updated = await AccessToken.findOneAndUpdate(
   {
    userId: decoded.userId,
    accessToken: decoded.accessToken,
    status: AccessTokenStatus.ACTIVE,
   },
   { status: AccessTokenStatus.REVOKED },
   { new: true }
  )

  if (!updated) throw new Error("Token is already revoked, expired, or invalid")

  return {
   id: updated._id,
   userId: updated.userId,
   status: updated.status
  }
 }
}