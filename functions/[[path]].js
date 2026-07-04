export async function onRequest(context) {
  const { request, env } = context;

  try {
    // 1. 通常通り、指定された静的ファイルを探す
    const response = await env.ASSETS.fetch(request);

    // 2. ファイルが存在しない（404）の場合のルーティング
    if (response.status === 404) {
      const url = new URL(request.url);
      
      // パスにドット（.）が含まれている場合は、画像やCSSなどの「ファイル」のデッドリンクとみなす
      // ※末尾が「.html」の場合だけはページへのアクセスとみなして除外する
      const isAssetFile = url.pathname.includes('.') && !url.pathname.toLowerCase().endsWith('.html');

      if (isAssetFile) {
        // 画像などのファイル不足は、余計なことをせずプレーンな404エラーを返す（ブラウザ標準エラーになる）
        return new Response("Not Found", { status: 404 });
      }

      // 3. 拡張子なしのパスや .html の打ち間違いは、トップページへ 302 リダイレクト
      return Response.redirect(new URL("/", request.url), 302);
    }

    return response;
  } catch (err) {
    // 万が一のシステムエラー時も、安全のためトップページへ戻す
    return Response.redirect(new URL("/", request.url), 302);
  }
}
