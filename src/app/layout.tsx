import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Product Review Engagement",
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html lang="pt-BR">
      <body>{children}</body>
    </html>
  );
}
