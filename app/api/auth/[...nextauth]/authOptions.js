// Extracted authOptions for shared use
import GoogleProvider from "next-auth/providers/google";
import CredentialsProvider from "next-auth/providers/credentials";
import User from "@/models/authModel";
import dbConnect from "@/db/connectDb";
import bcrypt from "bcrypt";


export const authOptions = {
  session: {
    strategy: "jwt",
  },
  providers: [
    GoogleProvider({
      clientId: process.env.GOOGLE_CLIENT_ID,
      clientSecret: process.env.GOOGLE_CLIENT_SECRET,
      authorization: {
        params: {
          scope: "openid profile email https://www.googleapis.com/auth/gmail.readonly",
          access_type: "offline",
          prompt: "consent",
        },
      },
    }),
    CredentialsProvider({
      name: "Credentials",
      credentials: {
        email: { label: "Email", type: "text" },
        password: { label: "Password", type: "password" },
      },
      async authorize(credentials) {
        await dbConnect();

        if (!credentials?.email || !credentials?.password) {
          throw new Error("Missing email or password");
        }

        const user = await User.findOne({ email: credentials.email }).select("+password");
        console.log(user);
        if (!user) throw new Error("No user found with this email");
      
        const isPasswordValid = await bcrypt.compare(credentials.password, user.password);
        if (!isPasswordValid) throw new Error("Invalid password");
        return user;
      },
    }),
  ],
  callbacks: {
    async session({ session, token,  }) {
      if (token) {
        session.user.id = token.id;
        session.user.accessToken = token.accessToken;
      }
    session.user.accessToken = token.accessToken;
   
    session.user.id = token.id
    console.log(session);
    return session
  
    },
    async jwt({ token, user, account }) {
        // console.log("user", User._id);
         if (user?.id) {
    // token.id = User._id.toString();
    session.user.id = token._id;  

  }
        //  if (account?.access_token) token.accessToken = account.access_token;
    //   if (user) {
    //      if (user?._id) token.id = user._id;
    //      if (user?._id) token.id = user._id.toString();
    //   }
      if (account?.access_token) token.accessToken = account.access_token;
    
      return token;
    },
  },
  pages: {
    signIn: "/auth/signin",
  },
};
