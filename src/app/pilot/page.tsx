import Entry from "./Entry";
import Pilot from "./Pilot";
export default async function Page({
  searchParams,
}: {
  searchParams: Promise<{ role?: string }>;
}) {
  const { role } = await searchParams;
  return role === "learner" || role === "parent" ? (
    <Pilot role={role} />
  ) : (
    <Entry />
  );
}
