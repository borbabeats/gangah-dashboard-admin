import EventsUnique from "@/app/components/events/EventsUnique";

export default async function ProductView({ params }: { params: Promise<{ id: string }> }) {
  const { id } = await params;
  return <EventsUnique props={{ id }} />;
}