export const SITE = {
  name: "Buildacros",
  tagline: "We Build Systems That Build Companies.",
  description:
    "A Tech-First Venture Studio powered by a Structured Execution Platform.",
  url: process.env.NEXT_PUBLIC_APP_URL || "http://localhost:3000",
} as const;

export const NAV_LINKS = [
  { label: "Home", href: "/" },
  { label: "Build With Capital", href: "/build-with-capital" },
  { label: "Build With Equity", href: "/build-with-equity" },
] as const;

export const PREPAY_DISCOUNT = 0.1; // 10%
