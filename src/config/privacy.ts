import { COMPANY } from "@/config/company";

/** Phiên bản chính sách bảo mật — đổi mỗi khi sửa nội dung để biết khách đã đồng ý bản nào */
export const PRIVACY_POLICY_VERSION = "2026-12-25-v2";
export const PRIVACY_POLICY_DATE = "25/12/2026";

/** Nội dung ô đồng ý trên form; cũng được lưu kèm email làm bằng chứng đồng ý */
export const CONTACT_CONSENT_TEXT =
  `Tôi đồng ý để ${COMPANY.legalName} (Biển Đông Media) thu thập và sử dụng họ tên, số điện thoại và nội dung tôi nhập nhằm liên hệ tư vấn dịch vụ và theo dõi nhu cầu của tôi trong tối đa 12 tháng, bao gồm việc gửi thông tin qua dịch vụ email có máy chủ ở nước ngoài. Tôi có thể rút lại sự đồng ý bất cứ lúc nào.`;
