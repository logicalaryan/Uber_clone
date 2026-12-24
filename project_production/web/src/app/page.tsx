import RiderSidebar from "@/components/RiderSidebar";

export default function HomePage() {
  return (
    <div className="flex min-h-[calc(100vh-4rem)] w-full">
      <RiderSidebar />
      <div className="flex flex-1 items-center justify-center bg-neutral-100 text-sm text-neutral-500">
        Map area (coming next)
      </div>
    </div>
  );
}
