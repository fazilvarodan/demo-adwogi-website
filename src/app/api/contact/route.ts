type ContactPayload = {
  name: string;
  email: string;
  message: string;
  phone: string;
  url: string;
  service: string;
};

const API_URL =
  "https://52leri2rq1.execute-api.ap-south-1.amazonaws.com/default/forward_lead";

export async function POST(request: Request) {
  let payload: Partial<ContactPayload>;

  try {
    payload = await request.json();
  } catch {
    return Response.json({ error: "Invalid JSON payload." }, { status: 400 });
  }

  const name = String(payload.name || "").trim();
  const email = String(payload.email || "").trim();

  if (!name || !email) {
    return Response.json(
      { error: "Name and email are required." },
      { status: 400 },
    );
  }

  const body: ContactPayload = {
    name,
    email,
    message: String(payload.message || "").trim(),
    phone: String(payload.phone || "").trim(),
    url: String(payload.url || "").trim(),
    service: String(payload.service || "").trim(),
  };

  try {
    const response = await fetch(API_URL, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(body),
      cache: "no-store",
    });

    const responseText = await response.text();
    if (!response.ok) {
      return Response.json(
        { error: "The lead service could not accept the request." },
        { status: 502 },
      );
    }

    let data: unknown = null;
    if (responseText) {
      try {
        data = JSON.parse(responseText);
      } catch {
        data = responseText;
      }
    }

    return Response.json({ success: true, data });
  } catch {
    return Response.json(
      { error: "Unable to reach the lead service." },
      { status: 502 },
    );
  }
}
