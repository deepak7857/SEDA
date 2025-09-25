import { getServerSession } from "next-auth/next";
import { authOptions } from "../auth/[...nextauth]/route";
import { getGmailMessages } from "@/db/gmail";
import Gmail from "@/models/gmailModel";
import dbConnect from "@/db/connectDb";
const mongoose = require("mongoose");

export async function GET() {
  const session = await getServerSession(authOptions);
  console.log("Session:", session);

  if (!session?.accessToken) {
    return new Response(JSON.stringify({ error: "Not authenticated" }), { status: 401 });
  }

  try {
    const messagesResponse = await getGmailMessages(session.accessToken);
    const messages = messagesResponse.messages || [];

    await dbConnect();
    const savedMessages = [];

    for (const msg of messages) {
      const doc = await Gmail.findOneAndUpdate(
        { gmailid: msg.id }, 
        {
          userId: new mongoose.Types.ObjectId(session.user.id),
          gmailid: msg.id,
          threadId: msg.threadId,
          updatedAt: new Date(),
        },
        { upsert: true, new: true }
      );
      savedMessages.push(doc);
    }

    return new Response(JSON.stringify({ savedMessages }), { status: 200 });
  } catch (err) {
    return new Response(JSON.stringify({ error: err.message }), { status: 500 });
  }
}
