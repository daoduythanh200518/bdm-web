import PageHeader from "@/components/sections/PageHeader";
import { COMPANY, companyRegistrationText } from "@/config/company";
import { SITE } from "@/config/site";

export type LegalSection = { heading: string; items: string[] };

type Props = {
  title: string;
  updatedAt: string;
  sections: LegalSection[];
};

/** Khung chung cho các trang pháp lý: nội dung theo mục + thông tin đơn vị chủ quản */
export default function LegalDocument({ title, updatedAt, sections }: Props) {
  return (
    <>
      <PageHeader
        title={title}
        subtitle={`Áp dụng cho website ${SITE.domain}. Cập nhật ngày ${updatedAt}.`}
        crumbs={[{ label: title }]}
      />
      <section className="section-y bg-[var(--background)]">
        <div className="container-x max-w-4xl space-y-7 text-[14.5px] md:text-[15px] leading-relaxed">
          {sections.map((s) => (
            <div key={s.heading}>
              <h2 className="text-lg md:text-xl font-bold mb-2.5">{s.heading}</h2>
              <ul className="list-disc pl-5 space-y-1.5 text-[var(--foreground)]/85">
                {s.items.map((item) => (
                  <li key={item}>{item}</li>
                ))}
              </ul>
            </div>
          ))}
          <div className="bg-[var(--muted-bg)] rounded-2xl p-5 md:p-6 border border-[var(--border)] space-y-1">
            <h2 className="text-lg md:text-xl font-bold mb-2.5">Đơn vị chủ quản website</h2>
            <p className="font-semibold">{COMPANY.legalName}</p>
            <p>
              Người đại diện: {COMPANY.representative} – {COMPANY.representativeTitle}
            </p>
            <p>Mã số doanh nghiệp/Mã số thuế: {companyRegistrationText()}</p>
            <p>Địa chỉ: {SITE.address}</p>
            <p>
              Điện thoại:{" "}
              <a href={`tel:${COMPANY.phoneRaw}`} className="underline text-[var(--primary-text)]">
                {COMPANY.phone}
              </a>
            </p>
            <p>
              Hotline tư vấn:{" "}
              <a href={`tel:${SITE.hotlineRaw}`} className="underline text-[var(--primary-text)]">
                {SITE.hotline}
              </a>
            </p>
            <p>
              Email:{" "}
              <a href={`mailto:${SITE.supportEmail}`} className="underline text-[var(--primary-text)]">
                {SITE.supportEmail}
              </a>
            </p>
          </div>
        </div>
      </section>
    </>
  );
}
