import type { Metadata } from "next";
import PageHeader from "@/components/sections/PageHeader";
import { PRIVACY_POLICY_DATE } from "@/config/privacy";
import { SITE } from "@/config/site";
import { buildPageMetadata } from "@/lib/seo";

export const metadata: Metadata = buildPageMetadata({
  title: "Chính sách bảo mật",
  description:
    "Chính sách bảo mật của Biển Đông Media: dữ liệu thu thập, mục đích sử dụng, thời gian lưu trữ và quyền của khách hàng.",
  path: "/chinh-sach-bao-mat",
});

const SECTIONS: { heading: string; items: string[] }[] = [
  {
    heading: "1. Dữ liệu và mục đích thu thập",
    items: [
      "Khi bạn gửi form tư vấn, chúng tôi thu thập họ tên, số điện thoại và nội dung nhu cầu bạn tự nhập.",
      "Dữ liệu chỉ dùng để liên hệ, tư vấn, báo giá và theo dõi nhu cầu về dịch vụ bạn quan tâm.",
      "Website không yêu cầu số giấy tờ tuỳ thân, tài khoản ngân hàng hay mật khẩu. Vui lòng không nhập các thông tin này vào form.",
    ],
  },
  {
    heading: "2. Phạm vi sử dụng",
    items: [
      "Dữ liệu chỉ được dùng cho mục đích nêu tại mục 1. Nếu cần dùng cho mục đích khác, chúng tôi sẽ xin sự đồng ý riêng của bạn.",
      "Chúng tôi không bán dữ liệu cá nhân của khách hàng.",
    ],
  },
  {
    heading: "3. Thời gian lưu trữ",
    items: [
      "Dữ liệu gửi qua form được lưu tối đa 12 tháng kể từ lần liên hệ gần nhất để tư vấn, báo giá và theo dõi nhu cầu của bạn. Chúng tôi xoá sớm hơn khi bạn không còn nhu cầu hoặc yêu cầu xoá.",
      "Nếu bạn ký hợp đồng sử dụng dịch vụ, thông tin cần cho hợp đồng được lưu theo thoả thuận trong hợp đồng và quy định của pháp luật.",
    ],
  },
  {
    heading: "4. Người có thể tiếp cận dữ liệu",
    items: [
      "Nhân sự tư vấn và chăm sóc khách hàng của Biển Đông Media.",
      "Nhà cung cấp hạ tầng xử lý dữ liệu thay chúng tôi: Vercel (vận hành website) và Resend (gửi email). Các nhà cung cấp này có thể xử lý dữ liệu trên máy chủ đặt ngoài Việt Nam.",
      "Cơ quan nhà nước có thẩm quyền khi có yêu cầu theo quy định của pháp luật.",
    ],
  },
  {
    heading: "5. Biện pháp bảo vệ",
    items: [
      "Dữ liệu gửi từ website được mã hoá trên đường truyền (HTTPS).",
      "Chỉ nhân sự cần thông tin để tư vấn mới được tiếp cận dữ liệu.",
    ],
  },
  {
    heading: "6. Quyền của bạn và cách thực hiện",
    items: [
      "Bạn có quyền xem, chỉnh sửa, xoá dữ liệu, hạn chế xử lý hoặc rút lại sự đồng ý bằng cách gửi yêu cầu tới email hoặc hotline bên dưới.",
      "Chúng tôi phản hồi yêu cầu trong 02 ngày làm việc; thực hiện xem hoặc chỉnh sửa trong 10 ngày, rút lại đồng ý hoặc hạn chế xử lý trong 15 ngày, xoá dữ liệu trong 20 ngày.",
      "Việc rút lại sự đồng ý không ảnh hưởng đến các hoạt động xử lý đã thực hiện trước đó.",
    ],
  },
  {
    heading: "7. Tiếp nhận khiếu nại",
    items: [
      "Nếu cho rằng dữ liệu bị dùng sai mục đích hoặc phạm vi, bạn hãy gửi khiếu nại kèm số điện thoại đã đăng ký tới email hoặc hotline bên dưới. Chúng tôi sẽ xác minh và thông báo kết quả cho bạn.",
      "Bạn cũng có quyền khiếu nại, tố cáo tới cơ quan nhà nước có thẩm quyền.",
    ],
  },
];

export default function PrivacyPolicyPage() {
  return (
    <>
      <PageHeader
        title="Chính sách bảo mật"
        subtitle={`Áp dụng cho website ${SITE.domain}. Cập nhật ngày ${PRIVACY_POLICY_DATE}.`}
        crumbs={[{ label: "Chính sách bảo mật" }]}
      />
      <section className="section-y bg-[var(--background)]">
        <div className="container-x max-w-4xl space-y-7 text-[14.5px] md:text-[15px] leading-relaxed">
          {SECTIONS.map((s) => (
            <div key={s.heading}>
              <h2 className="text-lg md:text-xl font-bold mb-2.5">{s.heading}</h2>
              <ul className="list-disc pl-5 space-y-1.5 text-[var(--foreground)]/85">
                {s.items.map((item) => (
                  <li key={item}>{item}</li>
                ))}
              </ul>
            </div>
          ))}
          <div className="bg-[var(--muted-bg)] rounded-2xl p-5 md:p-6 border border-[var(--border)]">
            <h2 className="text-lg md:text-xl font-bold mb-2.5">Thông tin liên hệ</h2>
            <p>{SITE.name}</p>
            <p>Địa chỉ: {SITE.address}</p>
            <p>
              Email:{" "}
              <a href={`mailto:${SITE.supportEmail}`} className="underline text-[var(--primary-text)]">
                {SITE.supportEmail}
              </a>
            </p>
            <p>
              Hotline:{" "}
              <a href={`tel:${SITE.hotlineRaw}`} className="underline text-[var(--primary-text)]">
                {SITE.hotline}
              </a>
            </p>
          </div>
        </div>
      </section>
    </>
  );
}
