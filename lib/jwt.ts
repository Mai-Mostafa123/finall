// Simple JWT implementation for demo purposes
// In production, use a proper JWT library like jose

const JWT_SECRET = process.env.JWT_SECRET || 'blink-ecommerce-secret-key-2024'

interface JWTPayload {
  userId: number
  email: string
  role: 'user' | 'admin'
  iat: number
  exp: number
}

// Base64 URL encode
function base64UrlEncode(str: string): string {
  return Buffer.from(str)
    .toString('base64')
    .replace(/\+/g, '-')
    .replace(/\//g, '_')
    .replace(/=/g, '')
}

// Base64 URL decode
function base64UrlDecode(str: string): string {
  str = str.replace(/-/g, '+').replace(/_/g, '/')
  while (str.length % 4) {
    str += '='
  }
  return Buffer.from(str, 'base64').toString()
}

// Simple HMAC-like signature (for demo - use proper crypto in production)
function createSignature(data: string): string {
  let hash = 0
  const combined = data + JWT_SECRET
  for (let i = 0; i < combined.length; i++) {
    const char = combined.charCodeAt(i)
    hash = ((hash << 5) - hash) + char
    hash = hash & hash
  }
  return Math.abs(hash).toString(36)
}

export function createToken(payload: Omit<JWTPayload, 'iat' | 'exp'>): string {
  const header = { alg: 'HS256', typ: 'JWT' }
  const now = Math.floor(Date.now() / 1000)
  
  const fullPayload: JWTPayload = {
    ...payload,
    iat: now,
    exp: now + (7 * 24 * 60 * 60), // 7 days
  }

  const headerEncoded = base64UrlEncode(JSON.stringify(header))
  const payloadEncoded = base64UrlEncode(JSON.stringify(fullPayload))
  const signature = createSignature(`${headerEncoded}.${payloadEncoded}`)

  return `${headerEncoded}.${payloadEncoded}.${signature}`
}

export function verifyToken(token: string): JWTPayload | null {
  try {
    const parts = token.split('.')
    if (parts.length !== 3) return null

    const [headerEncoded, payloadEncoded, signature] = parts
    
    // Verify signature
    const expectedSignature = createSignature(`${headerEncoded}.${payloadEncoded}`)
    if (signature !== expectedSignature) return null

    // Decode payload
    const payload: JWTPayload = JSON.parse(base64UrlDecode(payloadEncoded))

    // Check expiration
    const now = Math.floor(Date.now() / 1000)
    if (payload.exp < now) return null

    return payload
  } catch {
    return null
  }
}

export function getTokenFromHeader(authHeader: string | null): string | null {
  if (!authHeader || !authHeader.startsWith('Bearer ')) {
    return null
  }
  return authHeader.slice(7)
}
