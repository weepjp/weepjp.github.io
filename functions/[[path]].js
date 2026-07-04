export async function onRequest(context) {
  const { request, env } = context;
  const response = await env.ASSETS.fetch(request);
  
  if (response.status === 404) {
    // 404だったら強制的にトップページへリダイレクト（302）
    return Response.redirect(new URL("/", request.url), 302);
  }
  return response;
}
