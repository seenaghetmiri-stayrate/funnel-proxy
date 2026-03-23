exports.handler = async (event) => {
  const headers = {
    "Access-Control-Allow-Origin": "*",
    "Access-Control-Allow-Headers": "Content-Type",
    "Access-Control-Allow-Methods": "POST, OPTIONS",
    "Content-Type": "application/json"
  };

  if (event.httpMethod === "OPTIONS") {
    return { statusCode: 200, headers, body: "" };
  }

  if (event.httpMethod !== "POST") {
    return { statusCode: 405, headers, body: "Method not allowed" };
  }

  try {
    const res = await fetch(
      "https://services.leadconnectorhq.com/hooks/4L7V43DRIDjAHjI9dqOz/webhook-trigger/ef491a9b-797d-457d-b029-1105eb8f1d5f",
      {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: event.body
      }
    );

    const responseText = await res.text();
    console.log("GHL response:", res.status, responseText);

    return {
      statusCode: 200,
      headers,
      body: JSON.stringify({ success: true, status: res.status, ghl: responseText })
    };
  } catch (e) {
    console.error("Proxy error:", e.message);
    return {
      statusCode: 500,
      headers,
      body: JSON.stringify({ error: e.message })
    };
  }
};
