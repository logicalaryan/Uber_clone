import HomeNavbar from "@/components/home/HomeNavbar";
import RideRequestHero from "@/components/home/RideRequestHero";
import PromoBanner from "@/components/home/PromoBanner";

export default function HomePage() {
  return (
    <main className="min-h-screen bg-white">
      <HomeNavbar />
      <RideRequestHero />
      <PromoBanner />
    </main>
  );
}
