// app/meeting/[id]/page.tsx
import MeetingClient from "./MeetingClient";

export default async function MeetingPage({
  params,
}: {
  // params can be a Promise in newer Next versions — await it here
  params: Promise<{ id: string }>;
}) {
  const { id } = await params;
  return <MeetingClient id={id} />;
}
