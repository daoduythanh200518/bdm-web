"use client";

import dynamic from "next/dynamic";

const FAQ = dynamic(() => import("@/components/sections/FAQ"), {
  loading: () => <div className="h-96 animate-pulse bg-neutral-50" />,
});

const ContactBanner = dynamic(() => import("@/components/sections/ContactBanner"), {
  loading: () => <div className="h-96 animate-pulse bg-neutral-50" />,
});

export default function LazyClientSections() {
  return (
    <>
      <FAQ />
      <ContactBanner />
    </>
  );
}
