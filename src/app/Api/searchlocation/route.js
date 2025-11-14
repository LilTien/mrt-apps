

import axios from 'axios';

export async function GET(req) {
  const { searchParams } = new URL(req.url);
  const query = searchParams.get("query");
  const filtQuery = query.replaceAll(" ", "+")
  const url = `https://maps.googleapis.com/maps/api/place/findplacefromtext/json?input=${filtQuery}&inputtype=textquery&key=${process.env.GOOGLE_API}&fields=geometry%2Cname%2Ctype`;

  try {
    const response = await axios.get(url);
    return new Response(JSON.stringify(response.data), { status: 200 });
  } catch (error) {
    return new Response(JSON.stringify({ error: error.message }), {
      status: 500,
    });
  }
}