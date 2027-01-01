import "@fontsource-variable/nunito/index.css";
import "@fontsource-variable/dm-sans/index.css";
import "./globals.css";
export default function Document({
  children,
  locale = "en-AU",
}: {
  locale?: string;
  children: React.ReactNode;
}) {
  return (
    <html lang={locale}>
      <body>{children}</body>
    </html>
  );
}
