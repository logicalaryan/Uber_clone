"use client";

import { useState } from "react";

export type PaymentOption = "cash" | "online_mock_up";

export interface RideOption {
  id: "bike" | "auto" | "car";
  name: string;
  eta?: string;
  price: number;
}

const AVAILABLE_RIDES: RideOption[] = [
  { id: "bike", name: "Bike", price: 70 },
  { id: "auto", name: "Auto", price: 120 },
  { id: "car", name: "Car", eta: "4 min away", price: 190 },
];

const PAYMENT_OPTIONS: { value: PaymentOption; label: string }[] = [
  { value: "cash", label: "Cash" },
  { value: "online_mock_up", label: "Online (mock_up)" },
];

const SAVED_PLACES: { id: "home" | "work"; label: string; address: string }[] = [
  { id: "home", label: "Home", address: "KIIT Campus" },
  { id: "work", label: "Work", address: "Bhubaneswar Station" },
];

export default function RideBookingSidebar() {
  const [pickupLocation, setPickupLocation] = useState("");
  const [dropLocation, setDropLocation] = useState("");
  const [selectedVehicleId, setSelectedVehicleId] = useState<RideOption["id"]>("car");
  const [selectedPayment, setSelectedPayment] = useState<PaymentOption>("cash");

  const updatePickupLocation = (value: string) => {
    setPickupLocation(value);
  };

  const fillSavedPlace = (address: string) => {
    setPickupLocation(address);
  };

  const updateDropLocation = (value: string) => {
    setDropLocation(value);
  };

  const selectRideVehicle = (vehicleId: RideOption["id"]) => {
    setSelectedVehicleId(vehicleId);
  };

  const changePaymentOption = (payment: PaymentOption) => {
    setSelectedPayment(payment);
  };

  const submitRideBookingRequest = () => {
    if (!pickupLocation.trim() || !dropLocation.trim()) return;
    const chosenRide = AVAILABLE_RIDES.find((ride) => ride.id === selectedVehicleId);
    if (!chosenRide) return;

    console.log("Ride booking requested:", {
      pickupLocation,
      dropLocation,
      chosenRide,
      selectedPayment,
    });
  };

  return (
    <aside className="flex w-full max-w-sm flex-col gap-5 border-r border-neutral-200 bg-white p-6">
      <h1 className="text-2xl font-bold tracking-tight text-neutral-950">
        Where to?
      </h1>

      <div className="flex items-center gap-2">
        {SAVED_PLACES.map((place) => (
          <button
            key={place.id}
            type="button"
            onClick={() => fillSavedPlace(place.address)}
            className="flex items-center gap-1.5 rounded-full border border-neutral-300 bg-white px-4 py-1.5 text-sm font-medium text-neutral-900 transition-colors hover:border-neutral-950 hover:bg-neutral-50"
          >
            <span aria-hidden="true">{place.id === "home" ? "⌂" : "💼"}</span>
            {place.label}
          </button>
        ))}
      </div>

      <div className="flex flex-col gap-4">
        <label className="flex flex-col gap-1.5 text-sm font-medium text-neutral-700">
          Pickup
          <input
            type="text"
            value={pickupLocation}
            onChange={(e) => updatePickupLocation(e.target.value)}
            placeholder="Enter pickup location"
            className="w-full rounded-lg border border-neutral-300 px-3.5 py-2.5 text-sm text-neutral-900 outline-none focus:border-neutral-950"
          />
        </label>

        <label className="flex flex-col gap-1.5 text-sm font-medium text-neutral-700">
          Drop
          <input
            type="text"
            value={dropLocation}
            onChange={(e) => updateDropLocation(e.target.value)}
            placeholder="Enter drop location"
            className="w-full rounded-lg border border-neutral-300 px-3.5 py-2.5 text-sm text-neutral-900 outline-none focus:border-neutral-950"
          />
        </label>
      </div>

      <div className="flex flex-col gap-2.5">
        {AVAILABLE_RIDES.map((option) => {
          const isSelected = option.id === selectedVehicleId;
          return (
            <button
              key={option.id}
              type="button"
              onClick={() => selectRideVehicle(option.id)}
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
          value={selectedPayment}
          onChange={(e) => changePaymentOption(e.target.value as PaymentOption)}
          className="cursor-pointer bg-transparent font-semibold text-neutral-950 outline-none"
        >
          {PAYMENT_OPTIONS.map((option) => (
            <option key={option.value} value={option.value}>
              {option.label}
            </option>
          ))}
        </select>
      </label>

      <button
        type="button"
        onClick={submitRideBookingRequest}
        disabled={!pickupLocation.trim() || !dropLocation.trim()}
        className="w-full rounded-lg bg-neutral-950 px-4 py-3 text-sm font-semibold text-white transition-opacity hover:opacity-90 disabled:cursor-not-allowed disabled:opacity-40"
      >
        Request ride
      </button>
    </aside>
  );
}
