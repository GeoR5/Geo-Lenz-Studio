export default async (req) => {
  if (req.method !== "POST") {
    return new Response("Method not allowed", { status: 405 });
  }

  const { message } = await req.json();

  const reply = `
Thanks for reaching out to Geo Lenz Studio.

Based on what you said: "${message}"

I can help recommend a photo package, suggest dates, answer questions, and prepare an inquiry for Geo.
  `;

  return Response.json({ reply });
};
