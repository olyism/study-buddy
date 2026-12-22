import "@fontsource-variable/nunito/index.css";
import "@fontsource-variable/dm-sans/index.css";
import "./globals.css";
export const metadata = {
  title: "Percentages in practice · Study Buddy",
  description: "Explore discounts and original prices in a quick maths lesson.",
};
export default function Layout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en-AU">
      <body>{children}</body>
    </html>
  );
}
