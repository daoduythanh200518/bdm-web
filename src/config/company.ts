/** Thông tin pháp lý của đơn vị chủ quản website (công khai theo Điều 4 Nghị định 248/2026/NĐ-CP) */
export const COMPANY = {
  legalName: "Công ty TNHH Truyền thông Biển Đông",
  representative: "Đỗ Hồng Hải",
  representativeTitle: "Giám đốc",
  /** Mã số doanh nghiệp đồng thời là mã số thuế */
  registrationNumber: "0110769398",
  /** Điền theo Giấy chứng nhận đăng ký doanh nghiệp; để trống thì website không hiển thị */
  registrationIssuedDate: "01/07/2024",
  registrationIssuedBy: "Sở Kế hoạch và Đầu tư thành phố Hà Nội",
  phone: "0828 713 333",
  phoneRaw: "0828713333",
};

/** "Mã số doanh nghiệp/MST: … , cấp ngày … tại …" — chỉ ghép phần đã có dữ liệu */
export function companyRegistrationText(): string {
  const { registrationNumber, registrationIssuedDate, registrationIssuedBy } = COMPANY;
  return [
    registrationNumber,
    registrationIssuedDate && `cấp ngày ${registrationIssuedDate}`,
    registrationIssuedBy && `nơi cấp: ${registrationIssuedBy}`,
  ]
    .filter(Boolean)
    .join(", ");
}
