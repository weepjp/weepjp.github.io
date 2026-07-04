export async function onRequest(context) {
  const { request, env } = context;
  
  try {
    const response = await env.ASSETS.fetch(request);
    
    if (response.status === 404) {
      const url = new URL(request.url);
      const path = url.pathname.toLowerCase();
      
      // 画像拡張子のリストを定義
      const imageExts = ['.png', '.jpg', '.jpeg', '.gif', '.webp', '.svg', '.ico'];
      const isImage = imageExts.some(ext => path.endsWith(ext));
      
      if (isImage) {
        // 画像ならリダイレクトせずに、404をそのまま返す
        // (これでブラウザ標準のエラーになるはず)
        return response;
      }
      
      // 画像以外はトップページにリダイレクト
      return Response.redirect(new URL("/", request.url), 302);
    }
    
    return response;
  } catch (err) {
    return Response.redirect(new URL("/", request.url), 302);
  }
}
