export async function getGmailMessages(accessToken,gmailId) {
    const res =await fetch(
   `https://gmail.googleapis.com/gmail/v1/users/me/messages/${gmailId}`
   ,{
    headers:{
        Authorization:`Bearer ${accessToken}`,
    }
   }


    );
    if(!res.ok){
        throw new Error(`Gmail API error: ${res.statusText}`);
    }
    return await res.json();
}