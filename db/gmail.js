export async function getGmailMessages(accessToken) {
  const res = await fetch(
    "https://gmail.googleapis.com/gmail/v1/users/me/messages?maxResults=10&q=subject:(login OR 'signed in')",
    {
      headers: {
        Authorization: `Bearer ${accessToken}`,
      },
    }
  );

  if (!res.ok) {
    throw new Error(`Gmail API error: ${res.statusText}`);
  }

  return await res.json();
}
