// Taslak dönemi: site şifre ile korunur (HTTP Basic Auth).
// Kullanıcı adı önemsiz; şifrenin SHA-256 özeti aşağıda. Yayına çıkarken bu dosya silinir.
const PASSWORD_SHA256 = 'ded066b338d3d14328a5645210d7504899bfc5e92dc6c60adcd8703629a211b2';

async function sha256(text) {
  const buf = await crypto.subtle.digest('SHA-256', new TextEncoder().encode(text));
  return [...new Uint8Array(buf)].map((b) => b.toString(16).padStart(2, '0')).join('');
}

export async function onRequest({ request, next }) {
  const auth = request.headers.get('Authorization') || '';
  if (auth.startsWith('Basic ')) {
    try {
      const decoded = atob(auth.slice(6));
      const pass = decoded.slice(decoded.indexOf(':') + 1);
      if ((await sha256(pass)) === PASSWORD_SHA256) {
        const res = await next();
        const out = new Response(res.body, res);
        out.headers.set('X-Robots-Tag', 'noindex, nofollow');
        out.headers.set('Cache-Control', 'private, no-store');
        return out;
      }
    } catch {}
  }
  return new Response('Önizleme şifreli / Preview is password protected.', {
    status: 401,
    headers: {
      'WWW-Authenticate': 'Basic realm="Aziza Rajabova preview", charset="UTF-8"',
      'Content-Type': 'text/plain; charset=utf-8',
      'X-Robots-Tag': 'noindex, nofollow',
    },
  });
}
