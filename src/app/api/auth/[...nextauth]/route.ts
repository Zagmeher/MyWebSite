import NextAuth from 'next-auth';
import CredentialsProvider from 'next-auth/providers/credentials';
import { prisma } from '@/lib/prisma';
import bcrypt from 'bcryptjs';

const handler = NextAuth({
  providers: [
    CredentialsProvider({
      name: 'Credentials',
      credentials: {
        username: { label: 'Username', type: 'text' },
        password: { label: 'Password', type: 'password' },
      },
      async authorize(credentials) {
        if (!credentials?.username || !credentials?.password) {
          return null;
        }

        try {
          const user = await prisma.user.findFirst({
            where: {
              OR: [
                { nome: credentials.username },
                { email: credentials.username },
              ],
            },
          });

          if (!user) {
            return null;
          }

          // Per compatibilità con il vecchio sistema (password in chiaro)
          // e il nuovo sistema (password hashate)
          let isValid = false;
          
          // Prima prova a comparare come hash
          if (user.password.startsWith('$2')) {
            isValid = await bcrypt.compare(credentials.password, user.password);
          } else {
            // Fallback per password in chiaro (vecchio sistema)
            isValid = user.password === credentials.password;
          }

          if (!isValid) {
            return null;
          }

          if (!user.admin) {
            return null;
          }

          return {
            id: user.id.toString(),
            name: user.nome,
            email: user.email,
          };
        } catch (error) {
          console.error('Errore auth:', error);
          return null;
        }
      },
    }),
  ],
  pages: {
    signIn: '/login',
  },
  session: {
    strategy: 'jwt',
  },
  callbacks: {
    async jwt({ token, user }) {
      if (user) {
        token.id = user.id;
      }
      return token;
    },
    async session({ session, token }) {
      if (session.user) {
        session.user.id = token.id as string;
      }
      return session;
    },
  },
});

export { handler as GET, handler as POST };
