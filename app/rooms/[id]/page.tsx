import SiteHeader from "@/components/SiteHeader";
import RoomDetailContent from "@/components/RoomDetailContent";

export const instant = false;

export default async function RoomPage({
  params,
}: {
  params: Promise<{ id: string }>;
}) {
  const { id } = await params;

  return (
    <div className="min-h-screen bg-white">
      <SiteHeader
        variant="compact"
        searchCriteria={{ destination: "", guests: 1 }}
      />

      <RoomDetailContent listingId={id} />
    </div>
  );
}