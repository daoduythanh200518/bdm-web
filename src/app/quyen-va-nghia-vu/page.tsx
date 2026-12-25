import type { Metadata } from "next";
import LegalDocument, { type LegalSection } from "@/components/sections/LegalDocument";
import { buildPageMetadata } from "@/lib/seo";

export const metadata: Metadata = buildPageMetadata({
  title: "Quyền và nghĩa vụ các bên",
  description:
    "Quyền và nghĩa vụ của Biển Đông Media và khách hàng khi sử dụng website và dịch vụ quảng cáo, truyền thông.",
  path: "/quyen-va-nghia-vu",
});

const SECTIONS: LegalSection[] = [
  {
    heading: "1. Phạm vi áp dụng",
    items: [
      "Website giới thiệu dịch vụ và tiếp nhận yêu cầu tư vấn. Website không có chức năng đặt hàng hoặc thanh toán trực tuyến.",
      "Việc gửi form tư vấn không tạo thành hợp đồng. Phạm vi công việc, giá, thời hạn, nghiệm thu, KPI và điều kiện hoàn phí (nếu có) được ghi trong hợp đồng giữa hai bên. Nếu nội dung trên website khác hợp đồng thì áp dụng hợp đồng.",
    ],
  },
  {
    heading: "2. Quyền của Biển Đông Media",
    items: [
      "Thu phí dịch vụ theo báo giá và hợp đồng đã thống nhất.",
      "Yêu cầu khách hàng cung cấp thông tin, giấy phép, tài liệu chứng minh cho sản phẩm và nội dung quảng cáo.",
      "Từ chối, tạm ngừng hoặc gỡ quảng cáo vi phạm pháp luật hoặc chính sách của nền tảng.",
    ],
  },
  {
    heading: "3. Nghĩa vụ của Biển Đông Media",
    items: [
      "Công khai thông tin về đơn vị chủ quản, dịch vụ và chính sách áp dụng trên website; cung cấp thông tin trung thực, chính xác.",
      "Thông báo rõ nội dung và điều kiện khuyến mại (nếu có) trước khi khách hàng sử dụng dịch vụ.",
      "Thực hiện dịch vụ đúng nội dung đã ký kết; duy trì website hoạt động an toàn, ổn định.",
      "Bảo vệ thông tin cá nhân và bí mật kinh doanh của khách hàng.",
      "Tiếp nhận, giải quyết phản ánh, yêu cầu, khiếu nại; phối hợp với cơ quan nhà nước có thẩm quyền khi có yêu cầu.",
    ],
  },
  {
    heading: "4. Quyền của khách hàng",
    items: [
      "Được cung cấp thông tin đầy đủ, chính xác về dịch vụ, giá và đơn vị cung cấp trước khi quyết định.",
      "Được lựa chọn dịch vụ và thoả thuận phương thức thanh toán.",
      "Được bảo vệ dữ liệu cá nhân theo Chính sách bảo mật.",
      "Được phản ánh, khiếu nại và được giải quyết theo quy trình đã công khai.",
    ],
  },
  {
    heading: "5. Nghĩa vụ của khách hàng",
    items: [
      "Cung cấp thông tin chính xác và chịu trách nhiệm về tính hợp pháp của sản phẩm, dịch vụ, hình ảnh, nội dung đề nghị quảng cáo.",
      "Cung cấp đủ giấy phép, hồ sơ quảng cáo đối với ngành, nghề có điều kiện.",
      "Thanh toán đầy đủ, đúng hạn theo thoả thuận.",
      "Tuân thủ pháp luật và chính sách của nền tảng quảng cáo; không sử dụng dịch vụ cho hoạt động lừa đảo, hàng giả, hàng cấm hoặc hành vi vi phạm khác.",
    ],
  },
  {
    heading: "6. Quyết định của nền tảng quảng cáo",
    items: [
      "Việc duyệt quảng cáo, hạn chế tài khoản và cấp tích xanh do Facebook, TikTok, Google và các nền tảng tương ứng quyết định theo chính sách của họ.",
      "Khi có sự cố từ nền tảng, chúng tôi thông báo và hỗ trợ khách hàng xử lý theo hợp đồng.",
    ],
  },
];

export default function RightsAndObligationsPage() {
  return <LegalDocument title="Quyền và nghĩa vụ các bên" updatedAt="25/12/2026" sections={SECTIONS} />;
}
