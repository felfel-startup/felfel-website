import { createHash, timingSafeEqual } from 'crypto';
import type { NextAuthOptions } from 'next-auth';
import Credentials from 'next-auth/providers/credentials';

const same = (a: string, b: string) => timingSafeEqual(createHash('sha256').update(a).digest(), createHash('sha256').update(b).digest());
let fails = 0;
let lockedUntil = 0;

export const authOptions: NextAuthOptions = {
  session: { strategy: 'jwt', maxAge: 60 * 60 * 2 },
  pages: { signIn: '/login' },
  providers: [
    Credentials({
      credentials: { email: {}, password: {} },
      async authorize(c) {
        const { ADMIN_EMAIL, ADMIN_PASSWORD } = process.env;
        if (!ADMIN_EMAIL || !ADMIN_PASSWORD || Date.now() < lockedUntil) return null;
        if (c && same(c.email.toLowerCase(), ADMIN_EMAIL.toLowerCase()) && same(c.password, ADMIN_PASSWORD)) {
          fails = 0;
          return { id: 'admin', email: ADMIN_EMAIL };
        }
        if (++fails >= 5) { fails = 0; lockedUntil = Date.now() + 5 * 60_000; }
        return null;
      },
    }),
  ],
};
