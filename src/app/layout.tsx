import "@fontsource-variable/nunito/index.css";
import "@fontsource-variable/dm-sans/index.css";
import "./globals.css";
export const metadata = {
  title: "Study Buddy · Year 7–8 maths",
  description:
    "Personalised maths practice, skill maps and weekly family reports.",
};
export default function Layout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en-AU">
      <body>{children}</body>
    </html>
  );
}
