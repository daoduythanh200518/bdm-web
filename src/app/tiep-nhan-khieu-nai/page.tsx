import type { Metadata } from "next";
import LegalDocument, { type LegalSection } from "@/components/sections/LegalDocument";
import { buildPageMetadata } from "@/lib/seo";

export const metadata: Metadata = buildPageMetadata({
  title: "Tiếp nhận phản ánh, khiếu nại",
  description:
    "Cách gửi phản ánh, yêu cầu, khiếu nại tới Biển Đông Media, các bước xử lý và thời hạn giải quyết.",
  path: "/tiep-nhan-khieu-nai",
});

const SECTIONS: LegalSection[] = [
  {
    heading: "1. Kênh tiếp nhận",
    items: [
      "Email: hotro@biendongmedia.net.",
      "Điện thoại: 0828 713 333 hoặc hotline 0327 345 555.",
      "Trực tiếp hoặc qua bưu điện tại địa chỉ công ty ở cuối trang.",
    ],
  },
  {
    heading: "2. Thông tin cần cung cấp",
    items: [
      "Họ tên, số điện thoại hoặc email để chúng tôi phản hồi.",
      "Dịch vụ liên quan, nội dung sự việc, yêu cầu của bạn và tài liệu kèm theo (nếu có).",
    ],
  },
  {
    heading: "3. Các bước xử lý",
    items: [
      "Bước 1: Bạn gửi phản ánh, khiếu nại qua một trong các kênh trên.",
      "Bước 2: Chúng tôi xác nhận đã tiếp nhận và đề nghị bổ sung thông tin nếu cần.",
      "Bước 3: Chúng tôi xác minh, trao đổi với bạn và đề xuất phương án giải quyết.",
      "Bước 4: Chúng tôi thực hiện phương án đã thống nhất và thông báo kết quả.",
    ],
  },
  {
    heading: "4. Thời hạn",
    items: [
      "Phản hồi ban đầu: trong 02 ngày làm việc kể từ khi nhận được phản ánh.",
      "Thông tin dịch vụ, báo giá: dự kiến giải quyết trong 03 ngày làm việc.",
      "Chất lượng dịch vụ, tài khoản quảng cáo, bài PR: dự kiến trong 07 ngày làm việc.",
      "Thanh toán, hoàn phí: dự kiến trong 10 ngày làm việc.",
      "Dữ liệu cá nhân: theo thời hạn nêu tại Chính sách bảo mật.",
      "Vụ việc phức tạp hoặc phụ thuộc vào nền tảng, bên thứ ba có thể cần thêm thời gian; chúng tôi sẽ thông báo lý do và thời hạn dự kiến mới.",
    ],
  },
  {
    heading: "5. Biện pháp hỗ trợ",
    items: [
      "Có nhân sự theo dõi vụ việc và cập nhật tiến độ qua điện thoại hoặc email.",
      "Đối chiếu hợp đồng, số liệu quảng cáo, chứng từ và gửi yêu cầu hỗ trợ tới nền tảng khi cần.",
    ],
  },
  {
    heading: "6. Khi hai bên chưa thống nhất",
    items: [
      "Hai bên ưu tiên thương lượng, hoà giải. Nếu không đạt thoả thuận, bạn có quyền đề nghị cơ quan nhà nước có thẩm quyền giải quyết hoặc khởi kiện theo quy định của pháp luật.",
    ],
  },
];

export default function ComplaintsPage() {
  return <LegalDocument title="Tiếp nhận phản ánh, khiếu nại" updatedAt="25/12/2026" sections={SECTIONS} />;
}
