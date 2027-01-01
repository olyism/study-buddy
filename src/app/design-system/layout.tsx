import Document from "../Document";
export default function Layout({ children }: { children: React.ReactNode }) {
  return <Document>{children}</Document>;
}
