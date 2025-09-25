import { getServerSession } from "next-auth/next";

import { getGmailMessages } from "@/db/gmail";
import Gmail from "@/models/gmailModel";
import gmailMessages from "@/models/gmailmessageModel";
import dbConnect from "@/db/connectDb";
import { decodeBase64Url } from "@/models/gmailmessageModel";
import mongoose from "mongoose";

import { authOptions } from "@/app/api/auth/[...nextauth]/route";

export async function GET() {
  const session = await getServerSession(authOptions);
  console.log("Session:", session);

if (!session?.accessToken) {
    return new Response(JSON.stringify({ error: "Not authenticated" }), { status: 401 });
  }

  try {
    await dbConnect();
    
    const userGmail = await Gmail.findOne({ userId: session.user.id });
    if (!userGmail) {
      return new Response(JSON.stringify({ error: "No Gmail ID found for user" }), { status: 404 });
    }

    const gmailId = userGmail.gmailid;
    const message = await getGmailMessages(session.accessToken, gmailId);

    const headers = {};
    ["Subject", "Date", "From", "To"].forEach((key) => {
      const header = message.payload.headers.find((h) => h.name === key);
      headers[key.toLowerCase()] = header ? header.value : "";
    });

    const snippet = message.snippet || "";

    let body = "";
    if (message.payload.parts && message.payload.parts.length > 0 && message.payload.parts[0].body?.data) {
      body = decodeBase64Url(message.payload.parts[0].body.data);
    } else if (message.payload.body?.data) {
      body = decodeBase64Url(message.payload.body.data);
    }

    const doc = await gmailMessages.findOneAndUpdate(
      { gmailid: gmailId }, 
      {
        userId: new mongoose.Types.ObjectId(session.user.id),
        gmailid: gmailId,
        threadId: message.threadId,
        subject: headers.subject || "no subject",
        body: body || "no body",
        snippet: snippet,
        from: headers.from || "unknown",
        to: headers.to || "unknown",
        date: headers.date ? new Date(headers.date) : new Date(),
        updatedAt: new Date(),
      },
      { upsert: true, new: true }
    );

    return new Response(JSON.stringify({ doc }), { status: 200 });
  } catch (err) {
    console.error(err);
    return new Response(JSON.stringify({ error: err.message }), { status: 500 });
  }
}
