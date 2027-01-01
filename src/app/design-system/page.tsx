export const metadata = {
  title: "Design system · Study Buddy",
  robots: { index: false, follow: false },
};
export default function DesignSystem() {
  return (
    <iframe
      title="Study Buddy Storybook"
      src="/design-system-assets/index.html?path=/story/foundations-study-buddy--overview"
      style={{ display: "block", width: "100%", height: "100dvh", border: 0 }}
    />
  );
}
