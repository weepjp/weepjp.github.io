export async function onRequest(context) {
  const { request, env } = context;
  
  try {
    const response = await env.ASSETS.fetch(request);
    const url = new URL(request.url);
    const path = url.pathname.toLowerCase();

    // 1. もし正常にファイル（本物の画像やトップのHTML）が見つかった場合
    if (response.status === 200) {
      // ただし、Cloudflareが勝手に「存在しない画像」をトップのHTMLで身代わりさせているケースを検知する
      // URLは .png なのに、中身のタイプが text/html になっていたら、それは実質404
      const contentType = response.headers.get("content-type") || "";
      if (!path.endsWith('.html') && path.includes('.') && contentType.includes("text/html")) {
        // 強制的にブラウザ標準の404エラー画面を発生させる
        return new Response("Not Found", { status: 404, statusText: "Not Found" });
      }
      return response;
    }

    // 2. 最初からステータスが 404 だった場合の保険処理
    if (response.status === 404) {
      const hasExtension = path.includes('.') && !path.endsWith('.html');
      
      if (hasExtension) {
        // .png などのデッドリンクは、文字だけの404を返してブラウザエラーを誘発させる
        return new Response("Not Found", { status: 404, statusText: "Not Found" });
      }
      
      // 拡張子なし（/aaaaa）や .html の打ち間違いならトップページへリダイレクト
      return Response.redirect(new URL("/", request.url), 302);
    }
    
    return response;
  } catch (err) {
    return Response.redirect(new URL("/", request.url), 302);
  }
}
