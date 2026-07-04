export async function onRequest(context) {
  const { request, env } = context;

  try {
    // 1. まずは通常の静的ファイルを探す
    const response = await env.ASSETS.fetch(request);
    
    // 2. 404 エラーだった場合
    if (response.status === 404) {
      const errorUrl = new URL(request.url);
      errorUrl.pathname = "/404.html";
      
      const errorRequest = new Request(errorUrl.toString(), request);
      const errorResponse = await env.ASSETS.fetch(errorRequest);
      
      // ステータスコード 404 を明示してブラウザに返す
      return new Response(errorResponse.body, {
        status: 404,
        headers: errorResponse.headers
      });
    }

    return response;
  } catch (err) {
    // 万が一の例外エラー時も 404.html を返す
    const errorUrl = new URL(request.url);
    errorUrl.pathname = "/404.html";
    return env.ASSETS.fetch(new Request(errorUrl.toString(), request));
  }
}
