export async function onRequest(context) {
  const { request, env } = context;
  
  try {
    // まずは通常の静的ファイルを探す
    const response = await env.ASSETS.fetch(request);
    
    // 404（存在しないURL）だった場合
    if (response.status === 404) {
      const url = new URL(request.url);
      const path = url.pathname.toLowerCase();
      
      // 拡張子（ドット）が含まれているかチェック
      // ただし、末尾が「.html」の場合はページアクセスとみなす
      const hasExtension = path.includes('.') && !path.endsWith('.html');
      
      if (hasExtension) {
        // .html 以外の拡張子（.png, .css, .js, .json など）はそのまま404エラーを返す
        return response;
      }
      
      // 拡張子なし（/aaaaa）や「.html」へのアクセスならトップページへリダイレクト
      return Response.redirect(new URL("/", request.url), 302);
    }
    
    return response;
  } catch (err) {
    // 例外エラー時は安全のためトップへ
    return Response.redirect(new URL("/", request.url), 302);
  }
}
