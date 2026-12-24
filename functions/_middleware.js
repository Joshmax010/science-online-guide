// 把 pages.dev 默认域名重定向到正式域名 vpn.joshmax010.com
export async function onRequest(context) {
  const url = new URL(context.request.url);
  if (url.hostname === 'science-online-guide.pages.dev') {
    url.hostname = 'vpn.joshmax010.com';
    return Response.redirect(url.toString(), 301);
  }
  return context.next();
}
