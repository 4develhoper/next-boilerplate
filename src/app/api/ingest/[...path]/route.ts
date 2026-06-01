export async function GET(request: Request) {
  const url = new URL(request.url);
  const path = url.pathname.replace("/api/ingest", "");
  const posthogUrl = `${process.env.NEXT_PUBLIC_POSTHOG_HOST ?? "https://us.i.posthog.com"}${path}${url.search}`;

  const response = await fetch(posthogUrl, {
    headers: request.headers,
  });

  return response;
}

export async function POST(request: Request) {
  const url = new URL(request.url);
  const path = url.pathname.replace("/api/ingest", "");
  const posthogUrl = `${process.env.NEXT_PUBLIC_POSTHOG_HOST ?? "https://us.i.posthog.com"}${path}${url.search}`;

  const response = await fetch(posthogUrl, {
    method: "POST",
    headers: request.headers,
    body: request.body,
  });

  return response;
}
