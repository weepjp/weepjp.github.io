// 404
export async function onRequest(context) {
  const { request, env } = context;
  try {
    const response = await env.ASSETS.fetch(request);
    if (response.status === 404) {
      const url = new URL(request.url);
      url.pathname = "/404.html";
      const errorResponse = await env.ASSETS.fetch(url.toString());
      return new Response(errorResponse.body, {
        status: 404,
        headers: errorResponse.headers
      });
    }
    return response;
  } catch (err) {
    return env.ASSETS.fetch(new URL("/404.html", request.url).toString());
  }
}
