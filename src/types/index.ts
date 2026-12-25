export type NavItem = {
  label: string;
  href: string;
  children?: NavItem[];
};

export type ServiceSummary = {
  slug: string;
  title: string;
  short: string;
  price: string;
  image: string;
  imageFit?: "cover" | "contain";
};

export type ServiceHighlight = {
  title: string;
  text: string;
};

export type ServiceDetailSection = {
  heading: string;
  paragraphs: string[];
};

export type ServiceDetail = {
  slug: string;
  title: string;
  subtitle: string;
  price: string;
  heroVariant: "orange" | "blue" | "purple" | "dark";
  image: string;
  imageFit?: "cover" | "contain";
  intro: string;
  highlights: ServiceHighlight[];
  benefits: string[];
  details?: ServiceDetailSection[];
};
