import { authOptions } from "@/app/api/auth/[...nextauth]/route"; // your NextAuth config
import { getServerSession } from "next-auth";

export const sessionCallback = async ({ session, token }) => {
  if (token) {
    session.user.id = token.id;
    console
    session.user.accessToken = token.accessToken;
  }
  return session;
};

export const getUserSession = async () => {
  const authUserSession = await getServerSession(authOptions); // pass full authOptions
  return authUserSession?.user;
};

