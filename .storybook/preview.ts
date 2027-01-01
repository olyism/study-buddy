import "@fontsource-variable/nunito/index.css";
import "@fontsource-variable/dm-sans/index.css";
import "../src/app/globals.css";
import type { Preview } from "@storybook/nextjs-vite";

const preview: Preview = {
  parameters: {
    layout: "padded",
    nextjs: { appDirectory: true },
    options: {
      storySort: { order: ["Foundations", "Components", "Patterns"] },
    },
  },
};
export default preview;
