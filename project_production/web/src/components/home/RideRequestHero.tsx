"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";

export default function RideRequestHero() {
  const router = useRouter();
  const [pickupLocation, setPickupLocation] = useState("");
  const [dropoffLocation, setDropoffLocation] = useState("");

  const goToLoginWithLocations = () => {
    router.push("/login");
  };

  return (
    <section className="mx-auto grid max-w-6xl grid-cols-1 items-center gap-10 px-6 py-12 md:grid-cols-2">
      <div className="flex max-w-md flex-col gap-5">
        <h1 className="text-4xl font-bold tracking-tight text-black md:text-5xl">
          Request a ride
        </h1>

        <div className="flex flex-col gap-3">
          <input
            type="text"
            value={pickupLocation}
            onChange={(e) => setPickupLocation(e.target.value)}
            placeholder="Pickup location"
            className="w-full rounded-lg bg-neutral-100 px-4 py-3 text-sm text-black outline-none ring-1 ring-transparent focus:ring-black"
          />
          <input
            type="text"
            value={dropoffLocation}
            onChange={(e) => setDropoffLocation(e.target.value)}
            placeholder="Dropoff location"
            className="w-full rounded-lg bg-neutral-100 px-4 py-3 text-sm text-black outline-none ring-1 ring-transparent focus:ring-black"
          />
        </div>

        <button
          type="button"
          onClick={goToLoginWithLocations}
          className="w-fit rounded-lg bg-black px-6 py-3 text-sm font-medium text-white hover:bg-neutral-800"
        >
          See prices
        </button>
      </div>

      <div className="overflow-hidden rounded-xl bg-neutral-100">
        <img
          src="/images/home-hero.jpg"
          alt="Rider waiting for a car"
          className="h-full w-full object-cover"
        />
      </div>
    </section>
  );
}
