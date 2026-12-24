"use client";

import { useState } from "react";

export interface RideOption {
  id: "bike" | "auto" | "car";
  name: string;
  eta?: string;
  price: number;
}

const RIDE_OPTIONS: RideOption[] = [
  { id: "bike", name: "Bike", price: 70 },
  { id: "auto", name: "Auto", price: 120 },
  { id: "car", name: "Car", eta: "4 min away", price: 190 },
];

export default function RiderSidebar() {
  const [pickup, setPickup] = useState("KIIT Campus");
  const [drop, setDrop] = useState("Bhubaneswar Station");
  const [selectedRide, setSelectedRide] = useState<RideOption["id"]>("car");
  const [paymentMethod, setPaymentMethod] = useState<"cash" | "online_mock_up">("cash");

  const handleRequestRide = () => {
    const ride = RIDE_OPTIONS.find((item) => item.id === selectedRide);
    if (!ride) return;
    console.log("Ride requested:", { pickup, drop, ride, paymentMethod });
  };

  return (
    <aside className="flex w-full max-w-sm flex-col gap-5 border-r border-neutral-200 bg-white p-6">
      <h1 className="text-2xl font-bold tracking-tight text-neutral-950">
        Where to?
      </h1>

      <div className="flex flex-col gap-4">
        <label className="flex flex-col gap-1.5 text-sm font-medium text-neutral-700">
          Pickup
          <input
            type="text"
            value={pickup}
            onChange={(e) => setPickup(e.target.value)}
            placeholder="Enter pickup location"
            className="w-full rounded-lg border border-neutral-300 px-3.5 py-2.5 text-sm text-neutral-900 outline-none focus:border-neutral-950"
          />
        </label>

        <label className="flex flex-col gap-1.5 text-sm font-medium text-neutral-700">
          Drop
          <input
            type="text"
            value={drop}
            onChange={(e) => setDrop(e.target.value)}
            placeholder="Enter drop location"
            className="w-full rounded-lg border border-neutral-300 px-3.5 py-2.5 text-sm text-neutral-900 outline-none focus:border-neutral-950"
          />
        </label>
      </div>

      <div className="flex flex-col gap-2.5">
        {RIDE_OPTIONS.map((option) => {
          const isSelected = option.id === selectedRide;
          return (
            <button
              key={option.id}
              type="button"
              onClick={() => setSelectedRide(option.id)}
              className={`flex w-full items-center justify-between rounded-lg border px-4 py-3 text-sm transition-colors ${
                isSelected
                  ? "border-2 border-neutral-950 bg-neutral-50 font-semibold"
                  : "border-neutral-300 bg-white hover:border-neutral-500"
              }`}
            >
              <span className="text-neutral-900">
                {option.name}
                {option.eta ? ` · ${option.eta}` : ""}
              </span>
              <span className="font-semibold text-neutral-950">
                ₹{option.price}
              </span>
            </button>
          );
        })}
      </div>

      <label className="flex w-full items-center justify-between rounded-lg border border-neutral-300 bg-white px-4 py-3 text-sm">
        <span className="text-neutral-700">Payment options</span>
        <select
          value={paymentMethod}
          onChange={(e) =>
            setPaymentMethod(e.target.value as "cash" | "online_mock_up")
          }
          className="cursor-pointer bg-transparent font-semibold text-neutral-950 outline-none"
        >
          <option value="cash">Cash</option>
          <option value="online_mock_up">Online (mock_up)</option>
        </select>
      </label>

      <button
        type="button"
        onClick={handleRequestRide}
        className="w-full rounded-lg bg-neutral-950 px-4 py-3 text-sm font-semibold text-white transition-opacity hover:opacity-90"
      >
        Request ride
      </button>
    </aside>
  );
}
