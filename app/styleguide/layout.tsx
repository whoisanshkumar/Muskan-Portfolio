import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Styleguide",
  description:
    "Design-system primitives and tokens for the Muskan Yadav portfolio.",
  robots: { index: false, follow: false },
};

export default function StyleguideLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return children;
}
