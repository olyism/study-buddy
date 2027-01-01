import type { Meta, StoryObj } from "@storybook/nextjs-vite";
import { PlanCard, plans } from "./PlanCard";
import styles from "../../app/_landing/home.module.css";

const meta = {
  title: "Patterns/Plan card",
  component: PlanCard,
  tags: ["autodocs"],
  argTypes: { plan: { control: "radio", options: Object.keys(plans) } },
  decorators: [
    (Story) => (
      <div className={styles.home} style={{ padding: 24, minHeight: 0 }}>
        <div style={{ maxWidth: 360 }}>
          <Story />
        </div>
      </div>
    ),
  ],
} satisfies Meta<typeof PlanCard>;
export default meta;
type Story = StoryObj<typeof meta>;
export const Free: Story = { args: { plan: "Free" } };
export const Together: Story = { args: { plan: "Together" } };
export const TeacherPremium: Story = { args: { plan: "Teacher Premium" } };
export const SimplifiedChinese: Story = {
  args: { plan: "Together", locale: "zh-Hans" },
};
export const TraditionalChinese: Story = {
  args: { plan: "Teacher Premium", locale: "zh-Hant" },
};
