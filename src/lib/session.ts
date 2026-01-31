import { cookies } from "next/headers"
import { jwtVerify, SignJWT, type JWTPayload } from "jose"
import { z } from "zod"

import { Session, UserRole } from "@/modules/shared/types"

const COOKIE_NAME = "rappi_session"
const SESSION_VERSION = 1
const DEFAULT_MAX_AGE_SECONDS = 7 * 24 * 60 * 60 // 7 days

const sessionPayloadSchema = z.object({
  uid: z.string(),
  role: z.nativeEnum(UserRole),
  v: z.number(),
  exp: z.number(),
})

type SessionPayload = z.infer<typeof sessionPayloadSchema>

function getSecret(): Uint8Array {
  const secret = process.env.SESSION_SECRET
  if (process.env.NODE_ENV === "production" && !secret) {
    throw new Error("SESSION_SECRET is required in production")
  }
  if (!secret) {
    throw new Error("SESSION_SECRET is not set")
  }
  return new TextEncoder().encode(secret)
}

function payloadToSession(payload: SessionPayload): Session {
  return {
    userId: payload.uid,
    role: payload.role,
    version: payload.v,
  }
}

export async function getSession(): Promise<Session | null> {
  const cookieStore = await cookies()
  const token = cookieStore.get(COOKIE_NAME)?.value
  if (!token) return null

  try {
    const secret = getSecret()
    const { payload } = await jwtVerify(token, secret)
    const parsed = sessionPayloadSchema.safeParse(payload)
    if (!parsed.success) return null
    return payloadToSession(parsed.data)
  } catch {
    return null
  }
}

export async function hasRole(role: UserRole) {
  const session = await getSession()
  if (!session) return false
  return session.role === role
}

export interface CreateSessionInput {
  userId: string
  role: UserRole
  path: string
}

export async function createSession(input: CreateSessionInput): Promise<void> {
  const secret = getSecret()

  const maxAge =
    typeof process.env.SESSION_MAX_AGE === "string"
      ? parseInt(process.env.SESSION_MAX_AGE, 10)
      : DEFAULT_MAX_AGE_SECONDS
  const exp = Math.floor(Date.now() / 1000) + maxAge

  const { userId, role, path } = input

  const token = await new SignJWT({
    uid: userId,
    role,
    v: SESSION_VERSION,
    exp,
  } as JWTPayload & SessionPayload)
    .setProtectedHeader({ alg: "HS256" })
    .setExpirationTime(exp)
    .sign(secret)

  const cookieStore = await cookies()
  cookieStore.set(COOKIE_NAME, token, {
    httpOnly: true,
    secure: process.env.NODE_ENV === "production",
    sameSite: "lax",
    path,
    maxAge,
  })
}

export interface DeleteSessionInput {
  path: string
}

export async function deleteSession(input: DeleteSessionInput): Promise<void> {
  const cookieStore = await cookies()
  cookieStore.set(COOKIE_NAME, "", { maxAge: 0, path: input.path })
}
