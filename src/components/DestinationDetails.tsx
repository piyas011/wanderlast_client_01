"use client";

import { useEffect, useState } from "react";
import Image from "next/image";
import Link from "next/link";
import {
  ArrowLeft,
  ArrowUpRight,
  CalendarDays,
  Check,
  MapPin,
  Star,
  Trash2,
} from "lucide-react";
import { Destination } from "../../types/destination";
import { Button } from "./ui/button";
import EditDestinations from "./EditDestinations";

interface DestinationDetailsProps {
  id: string;
}

const API_URL = process.env.NEXT_PUBLIC_API_URL || "http://localhost:5000";

const DestinationDetails = ({ id }: DestinationDetailsProps) => {
  const [destination, setDestination] = useState<Destination | null>(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  const [selectedDate, setSelectedDate] = useState("");
  const [bookingMessage, setBookingMessage] = useState("");

  // Fetch Single Destination
  useEffect(() => {
    const controller = new AbortController();

    const fetchDestination = async () => {
      try {
        setLoading(true);
        setError("");
        setDestination(null);

        const response = await fetch(`${API_URL}/destinations/${id}`, {
          signal: controller.signal,
          cache: "no-store",
        });

        if (!response.ok) {
          if (response.status === 404) {
            throw new Error("Destination not found.");
          }

          throw new Error("Failed to load destination.");
        }

        const result = await response.json();

        // Supports both direct object and { data: object } responses
        const destinationData: Destination = result.data ?? result;

        if (!destinationData?._id) {
          throw new Error("Invalid destination data.");
        }

        setDestination(destinationData);
        setSelectedDate(destinationData.availableDate || "");
      } catch (err) {
        if (err instanceof Error && err.name !== "AbortError") {
          setError(err.message);
        }
      } finally {
        if (!controller.signal.aborted) {
          setLoading(false);
        }
      }
    };

    fetchDestination();

    return () => controller.abort();
  }, [id]);

  // Format Date
  const formatDate = (date: string) => {
    if (!date) return "Date not available";

    const [year, month, day] = date.split("-");

    return `${day}/${month}/${year}`;
  };

  // Booking Handler
  const handleBooking = () => {
    if (!selectedDate) return;

    setBookingMessage(
      `Booking API is not connected yet. Selected date: ${formatDate(selectedDate)}`,
    );
  };

  // Loading State
  if (loading) {
    return (
      <div className="mx-auto min-h-screen max-w-7xl px-5 py-12 sm:px-8">
        <div className="h-5 w-36 animate-pulse bg-gray-200" />

        <div className="mt-6 aspect-16/7 animate-pulse bg-gray-200" />

        <div className="mt-8 h-10 w-64 animate-pulse bg-gray-200" />

        <div className="mt-4 h-5 w-full max-w-lg animate-pulse bg-gray-200" />
      </div>
    );
  }

  // Error State
  if (error || !destination) {
    return (
      <div className="flex min-h-[70vh] flex-col items-center justify-center px-5 text-center">
        <h2 className="text-2xl font-semibold text-gray-900">
          Destination Not Found
        </h2>

        <p className="mt-3 text-sm text-gray-500">
          {error || "This destination is not available."}
        </p>

        <Link
          href="/destinations"
          className="mt-6 inline-flex min-h-11 items-center gap-2 bg-cyan-600 px-6 text-sm font-medium text-white transition hover:bg-cyan-700 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-cyan-600"
        >
          <ArrowLeft size={17} />
          Back to Destinations
        </Link>
      </div>
    );
  }

  return (
    <main className="min-h-screen bg-white mt-10">
      <div className="mx-auto max-w-[1440px] px-5 pb-16 pt-8 sm:px-8 sm:pt-10 lg:px-12 lg:pt-12">
        {/* Top Navigation */}
        <div className="mb-5 flex flex-wrap items-center justify-between gap-3">
          <Link
            href="/destinations"
            className="inline-flex min-h-11 items-center gap-2 text-sm text-gray-500 transition hover:text-cyan-700"
          >
            <ArrowLeft size={17} />
            Back to Destinations
          </Link>

          <div className="flex flex-wrap items-center gap-2">
            {destination.badge && (
              <span className="bg-cyan-50 px-4 py-2 text-sm font-semibold text-cyan-700">
                {destination.badge}
              </span>
            )}

            <EditDestinations
              destination={destination}
              onUpdated={(updatedDestination) => {
                setDestination(updatedDestination);
                setSelectedDate(updatedDestination.availableDate || "");
                setBookingMessage("");
              }}
            />

            <Button
              variant="outline"
              className="h-10 gap-2 border-red-200 text-red-600 hover:bg-red-50 hover:text-red-700"
            >
              <Trash2 size={16} />
              Delete
            </Button>
          </div>
        </div>

        {/* Hero Image */}
        <div className="relative aspect-[16/8] w-full overflow-hidden bg-gray-100 sm:aspect-[16/7] lg:aspect-[16/6]">
          <Image
            src={destination.imageUrl}
            alt={`${destination.name}, ${destination.country}`}
            fill
            priority
            unoptimized
            sizes="100vw"
            className="object-cover"
          />

          <div className="absolute inset-0 bg-gradient-to-t from-black/30 via-transparent to-transparent" />

          <div className="absolute bottom-5 left-5 text-white sm:bottom-8 sm:left-8">
            <p className="flex items-center gap-2 text-sm font-medium">
              <MapPin size={17} />
              {destination.country}
            </p>

            <h1 className="mt-2 text-3xl font-semibold tracking-tight sm:text-4xl lg:text-5xl">
              {destination.name}
            </h1>
          </div>
        </div>

        {/* Main Content */}
        <div className="mt-8 grid grid-cols-1 gap-10 lg:grid-cols-[1fr_350px] lg:gap-12 xl:grid-cols-[1fr_390px]">
          {/* Left Content */}
          <div className="min-w-0">
            {/* Destination Information */}
            <div className="flex flex-wrap items-center gap-x-5 gap-y-3 border-b border-gray-100 pb-6">
              <div className="flex items-center gap-1.5 text-sm">
                <Star size={17} className="fill-emerald-500 text-emerald-500" />

                <span className="font-semibold text-gray-900">
                  {destination.rating}
                </span>

                <span className="text-gray-500">
                  ({destination.reviewCount.toLocaleString("en-US")} reviews)
                </span>
              </div>

              <div className="flex items-center gap-2 text-sm text-gray-500">
                <CalendarDays size={17} />
                {destination.duration}
              </div>

              <div className="flex items-center gap-2 text-sm text-gray-500">
                <MapPin size={17} />
                {destination.location}
              </div>
            </div>

            {/* Overview */}
            <section className="mt-8">
              <h2 className="text-2xl font-semibold tracking-tight text-gray-950">
                Overview
              </h2>

              <p className="mt-4 text-sm leading-7 text-gray-600 sm:text-base sm:leading-8">
                {destination.overview}
              </p>
            </section>

            {/* Highlights */}
            <section className="mt-9">
              <h2 className="text-2xl font-semibold tracking-tight text-gray-950">
                Highlights
              </h2>

              <div className="mt-5 grid grid-cols-1 gap-x-8 gap-y-4 sm:grid-cols-2">
                {destination.highlights?.map(
                  (highlight: string, index: number) => (
                    <div
                      key={`${index}-${highlight}`}
                      className="flex items-start gap-3"
                    >
                      <span className="mt-0.5 flex size-5 shrink-0 items-center justify-center rounded-full bg-emerald-50">
                        <Check size={13} className="text-emerald-600" />
                      </span>

                      <p className="text-sm leading-6 text-gray-600">
                        {highlight}
                      </p>
                    </div>
                  ),
                )}
              </div>
            </section>

            {/* Included Facilities */}
            <section className="mt-10 border-t border-gray-100 pt-8">
              <h2 className="text-2xl font-semibold tracking-tight text-gray-950">
                Included Facilities
              </h2>

              <div className="mt-5 space-y-4">
                {destination.includedFacilities?.map(
                  (facility: string, index: number) => (
                    <div
                      key={`${index}-${facility}`}
                      className="flex items-start gap-3"
                    >
                      <Check
                        size={18}
                        className="mt-0.5 shrink-0 text-emerald-600"
                      />

                      <p className="text-sm leading-6 text-gray-600">
                        {facility}
                      </p>
                    </div>
                  ),
                )}
              </div>
            </section>
          </div>

          {/* Right Booking Card */}
          <aside className="h-fit lg:sticky lg:top-24">
            <div className="border border-gray-200 bg-white p-5 shadow-sm sm:p-7">
              {/* Price */}
              <p className="text-sm text-gray-500">Starting from</p>

              <div className="mt-1 flex flex-wrap items-baseline gap-2">
                <h2 className="text-3xl font-semibold tracking-tight text-cyan-700">
                  ${destination.price.toLocaleString("en-US")}
                </h2>

                <span className="text-sm text-gray-500">
                  / {destination.priceUnit}
                </span>
              </div>

              <div className="my-6 border-t border-gray-100" />

              {/* Available Date */}
              <div>
                <label
                  htmlFor="booking-date"
                  className="mb-2 block text-sm font-medium text-gray-800"
                >
                  Available Date
                </label>

                <div className="relative">
                  <CalendarDays
                    size={18}
                    className="pointer-events-none absolute left-3 top-1/2 -translate-y-1/2 text-gray-500"
                  />

                  <input
                    id="booking-date"
                    type="date"
                    min={destination.availableDate || undefined}
                    value={selectedDate}
                    onChange={(event) => {
                      setSelectedDate(event.target.value);
                      setBookingMessage("");
                    }}
                    className="h-12 w-full border border-gray-200 bg-white pl-10 pr-3 text-sm text-gray-700 outline-none transition focus:border-cyan-600 focus:ring-1 focus:ring-cyan-600"
                  />
                </div>

                <p className="mt-2 text-xs text-gray-500">
                  First available: {formatDate(destination.availableDate)}
                </p>
              </div>

              {/* Book Now */}
              <button
                type="button"
                onClick={handleBooking}
                disabled={!selectedDate}
                className="mt-6 flex min-h-12 w-full items-center justify-center gap-2 bg-cyan-600 px-5 text-sm font-semibold text-white transition hover:bg-cyan-700 disabled:cursor-not-allowed disabled:opacity-50"
              >
                BOOK NOW
                <ArrowUpRight size={18} />
              </button>

              {bookingMessage && (
                <p
                  role="status"
                  className="mt-3 text-xs leading-5 text-amber-700"
                >
                  {bookingMessage}
                </p>
              )}

              {/* Included Facilities in Booking Card */}
              <div className="mt-6 space-y-3 border-t border-gray-100 pt-5">
                {destination.includedFacilities?.map(
                  (item: string, index: number) => (
                    <div
                      key={`${index}-${item}`}
                      className="flex items-start gap-2.5"
                    >
                      <Check
                        size={16}
                        className="mt-0.5 shrink-0 text-emerald-600"
                      />

                      <p className="text-sm leading-5 text-gray-600">{item}</p>
                    </div>
                  ),
                )}
              </div>
            </div>
          </aside>
        </div>
      </div>
    </main>
  );
};

export default DestinationDetails;
