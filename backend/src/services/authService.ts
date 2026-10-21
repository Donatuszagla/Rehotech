import crypto from 'crypto';

const SALT = process.env.ADMIN_AUTH_SALT || 'rehotech-enterprise-admin-salt-2026';

export function hashPassword(password: string): string {
  return crypto.pbkdf2Sync(password, SALT, 1000, 64, 'sha512').toString('hex');
}

export function verifyPassword(password: string, hash: string): boolean {
  const computed = hashPassword(password);
  return crypto.timingSafeEqual(Buffer.from(computed), Buffer.from(hash));
}

export function generateAdminToken(adminId: string, role: string, email: string): string {
  const payload = {
    sub: adminId,
    role,
    email,
    exp: Date.now() + 7 * 24 * 60 * 60 * 1000, // 7 days
  };
  const jsonStr = JSON.stringify(payload);
  const base64 = Buffer.from(jsonStr).toString('base64url');
  const signature = crypto.createHmac('sha256', SALT).update(base64).digest('base64url');
  return `${base64}.${signature}`;
}

export function verifyAdminToken(token: string): { sub: string; role: string; email: string } | null {
  try {
    const parts = token.split('.');
    if (parts.length !== 2) return null;
    const [base64, sig] = parts;
    const expectedSig = crypto.createHmac('sha256', SALT).update(base64).digest('base64url');
    if (!crypto.timingSafeEqual(Buffer.from(sig), Buffer.from(expectedSig))) return null;
    const jsonStr = Buffer.from(base64, 'base64url').toString('utf8');
    const payload = JSON.parse(jsonStr);
    if (payload.exp && Date.now() > payload.exp) return null;
    return payload;
  } catch {
    return null;
  }
}
