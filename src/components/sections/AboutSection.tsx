import Link from "next/link";
import Image from "next/image";

export default function AboutSection() {
  return (
    <section className="section-y bg-[var(--background)]">
      <div className="container-x grid lg:grid-cols-2 gap-8 lg:gap-12 items-center">
        <div className="max-w-[520px] mx-auto lg:max-w-none w-full">
          <div className="relative rounded-2xl overflow-hidden shadow-2xl aspect-[4/3] bg-[#0a1930]">
            <Image
              src="/images/team/doi-ngu-bien-dong-media.jpg"
              alt="Đội ngũ Biển Đông Media trao đổi về hiệu quả chiến dịch"
              fill
              // Ảnh này là LCP trên mobile (nằm ngay dưới hero) → không lazy-load
              loading="eager"
              sizes="(max-width: 1024px) 100vw, 520px"
              className="object-contain"
            />
          </div>
        </div>
        <div>
          <h2 className="text-[26px] md:text-3xl lg:text-4xl font-extrabold mb-2 text-[var(--primary-text)]">
            Biển Đông Media
          </h2>
          <p className="text-[var(--muted)] text-lg mb-5 font-medium">
            Truyền thông mạng xã hội và quảng cáo đa nền tảng
          </p>
          <div className="space-y-4 text-[15px] leading-relaxed text-[var(--foreground)]/80">
            <p>
              <strong className="text-[var(--foreground)]">Biển Đông Media</strong> là công ty hoạt động trong lĩnh vực truyền thông, quảng cáo. Chúng tôi cung cấp các dịch vụ liên quan đến Facebook, Facebook Ads, Google Ads, Tiktok Ads,…
            </p>
            <p>
              Từ khi thành lập đến nay, Biển Đông Media luôn hướng tới cách làm việc uy tín, chuyên nghiệp, nhanh chóng và chính xác.
            </p>
            <p>
              Với định hướng: <strong>ổn định, lâu dài, tối ưu</strong>, chúng tôi mong muốn trở thành đối tác đáng tin cậy của khách hàng.
            </p>
          </div>
          <Link href="/gioi-thieu" className="btn btn-primary mt-8">
            Xem thêm
          </Link>
        </div>
      </div>
    </section>
  );
}
