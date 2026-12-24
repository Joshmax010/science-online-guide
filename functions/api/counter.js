// 全站计数：PV 每次打开首页 +1，UV 按访客 cookie 去重
// 种子值含 pages.dev 时期不蒜子的历史数（PV 119 / UV 73）与切域名后增量
export async function onRequestGet(context) {
  const kv = context.env.COUNTER;
  const cookie = context.request.headers.get('Cookie') || '';
  const isNewVisitor = !cookie.includes('sg_visitor=1');

  let pv = parseInt((await kv.get('pv')) || '0', 10) + 1;
  let uv = parseInt((await kv.get('uv')) || '0', 10) + (isNewVisitor ? 1 : 0);
  await kv.put('pv', String(pv));
  if (isNewVisitor) await kv.put('uv', String(uv));

  const headers = { 'Content-Type': 'application/json', 'Cache-Control': 'no-store' };
  if (isNewVisitor) {
    headers['Set-Cookie'] = 'sg_visitor=1; Path=/; Max-Age=31536000; SameSite=Lax';
  }
  return new Response(JSON.stringify({ pv, uv }), { headers });
}
