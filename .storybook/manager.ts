import { addons } from "storybook/manager-api";
import { create } from "storybook/theming";

addons.setConfig({
  theme: create({
    base: "light",
    brandTitle: "Study Buddy",
    brandUrl: "/design-system",
    brandTarget: "_top",
    colorPrimary: "#17634d",
    colorSecondary: "#17634d",
    appBg: "#fffcf4",
    textColor: "#113f34",
  }),
});
