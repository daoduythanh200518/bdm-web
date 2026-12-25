import type { NextRequest } from "next/server";
import { COMPANY, companyRegistrationText } from "@/config/company";
import { SITE } from "@/config/site";

/**
 * CHẾ ĐỘ BẢO TRÌ: mọi đường dẫn đều trả trang thông báo này.
 * Mở lại website: xoá file src/proxy.ts rồi deploy.
 * Mã 503 + Retry-After báo cho Google biết web chỉ tạm nghỉ, không phải bị xoá.
 */
const HTML = `<!DOCTYPE html>
<html lang="vi">
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width,initial-scale=1">
<title>Website đang bảo trì | ${SITE.name}</title>
<style>
*{box-sizing:border-box;margin:0}
body{min-height:100vh;min-height:100dvh;display:flex;flex-direction:column;align-items:center;justify-content:center;gap:28px;padding:32px 20px;background:linear-gradient(160deg,#fff7ea,#f5f7fb 45%,#e6f3fd);color:#1f2937;font-family:"Be Vietnam Pro","Segoe UI",system-ui,-apple-system,Roboto,sans-serif;line-height:1.6;text-align:center}
main{width:100%;max-width:560px;padding:44px 32px;background:#fff;border:1px solid #e5e7eb;border-radius:24px;box-shadow:0 20px 50px rgba(31,41,55,.08)}
img{display:block;width:150px;height:auto;margin:0 auto 28px}
h1{font-size:clamp(24px,6vw,32px);line-height:1.3;margin-bottom:14px}
p{color:#4b5563}
.actions{display:flex;flex-wrap:wrap;gap:12px;justify-content:center;margin:28px 0 22px}
.actions a{flex:1 1 200px;padding:13px 22px;border-radius:999px;font-weight:700;text-decoration:none}
.call{background:#f6a12a;color:#1a1a1a}
.zalo{background:#0b5cd5;color:#fff}
a:focus-visible{outline:3px solid #1f2937;outline-offset:3px}
.mail a{color:#b45309;font-weight:600}
footer{max-width:640px;font-size:13px;color:#4b5563}
</style>
</head>
<body>
<main>
<img src="/images/logo/logo.png" alt="${SITE.name}" width="300" height="269">
<h1>Website đang tạm bảo trì</h1>
<p>Chúng tôi đang nâng cấp website và sẽ sớm quay trở lại. Quý khách cần hỗ trợ, vui lòng liên hệ trực tiếp:</p>
<div class="actions">
<a class="call" href="tel:${SITE.hotlineRaw}">Gọi ${SITE.hotline}</a>
<a class="zalo" href="${SITE.zaloLink}" rel="noopener">Nhắn Zalo</a>
</div>
<p class="mail">Email: <a href="mailto:${SITE.supportEmail}">${SITE.supportEmail}</a></p>
</main>
<footer>
<p><strong>${COMPANY.legalName}</strong></p>
<p>Mã số doanh nghiệp: ${companyRegistrationText()}</p>
<p>${SITE.address}</p>
</footer>
</body>
</html>`;

export function proxy(request: NextRequest) {
  const headers = { "Retry-After": "86400", "Cache-Control": "no-store" };

  // Khách còn mở sẵn form Liên hệ từ trước vẫn nhận được thông báo rõ ràng
  if (request.nextUrl.pathname.startsWith("/api/")) {
    return Response.json(
      { error: `Website đang bảo trì. Vui lòng gọi ${SITE.hotline}.` },
      { status: 503, headers }
    );
  }

  return new Response(HTML, {
    status: 503,
    headers: { ...headers, "Content-Type": "text/html; charset=utf-8" },
  });
}

export const config = {
  // Chừa logo, favicon và robots.txt (robots.txt lỗi 503 sẽ khiến Google ngừng thu thập)
  matcher: "/((?!images/logo/|favicon.ico|icon|apple-icon|robots.txt).*)",
};
