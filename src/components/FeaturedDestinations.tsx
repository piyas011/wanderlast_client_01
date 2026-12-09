"use client";

import { useEffect, useRef, useState } from "react";
import Link from "next/link";
import {
  ArrowLeft,
  ArrowRight,
  ArrowUpRight,
  CalendarDays,
  MapPin,
  Star,
} from "lucide-react";
import { apiUrl } from "@/lib/api";
import { getTokenFromClient } from "@/lib/getTokenFromServer";

type Destination = {
  _id: string;
  name: string;
  country: string;
  location: string;
  imageUrl: string;
  badge?: string;
  rating: number;
  reviewCount: number;
  duration: string;
  price: number;
  priceUnit: string;
};

export default function FeaturedDestinations() {
  const [destinations, setDestinations] = useState<Destination[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");
  const [activeIndex, setActiveIndex] = useState(0);

  const carouselRef = useRef<HTMLDivElement>(null);

  // Fetch destinations from backend
  useEffect(() => {
    const controller = new AbortController();

    const fetchDestinations = async () => {
      try {
        setLoading(true);
        setError("");

        const token = await getTokenFromClient();
        const response = await fetch(apiUrl("destinations"), {
          signal: controller.signal,
          headers: { Authorization: `Bearer ${token}` },
        });

        if (!response.ok) {
          const responseBody = await response.text();
          throw new Error(
            responseBody ||
              `Failed to load destinations (${response.status} ${response.statusText})`,
          );
        }

        const result = await response.json();

        // Support arrays and common API response wrappers.
        const data: unknown = Array.isArray(result)
          ? result
          : (result.data ?? result.destinations ?? []);

        setDestinations(Array.isArray(data) ? data.slice(0, 4) : []);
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

    fetchDestinations();

    return () => controller.abort();
  }, []);

  // Track current carousel position
  const handleScroll = () => {
    const container = carouselRef.current;

    if (!container) return;

    const cards = Array.from(container.children) as HTMLElement[];

    if (!cards.length) return;

    const scrollPosition = container.scrollLeft;

    let closestIndex = 0;
    let closestDistance = Infinity;

    cards.forEach((card, index) => {
      const distance = Math.abs(card.offsetLeft - scrollPosition);

      if (distance < closestDistance) {
        closestDistance = distance;
        closestIndex = index;
      }
    });

    setActiveIndex(closestIndex);
  };

  // Carousel navigation
  const scrollCarousel = (direction: "prev" | "next") => {
    const container = carouselRef.current;

    if (!container) return;

    const card = container.querySelector<HTMLElement>(
      "[data-destination-card]",
    );

    if (!card) return;

    const gap = 24;
    const scrollAmount = card.offsetWidth + gap;

    container.scrollBy({
      left: direction === "next" ? scrollAmount : -scrollAmount,
      behavior: "smooth",
    });
  };

  const formatPrice = (price: number) => `$${price.toLocaleString("en-US")}`;

  return (
    <section className="w-full overflow-hidden bg-white py-14 sm:py-16 lg:py-20">
      <div className="mx-auto max-w-360 px-5 sm:px-8 lg:px-12">
        {/* Section Header */}
        <div className="mb-9 flex flex-col justify-between gap-5 sm:mb-11 sm:flex-row sm:items-center">
          <div>
            <h2 className="text-3xl font-semibold tracking-tight text-gray-950 sm:text-4xl lg:text-5xl">
              Featured Destinations
            </h2>

            <p className="mt-3 text-sm leading-relaxed text-gray-500 sm:text-base">
              Handpicked travel experiences for the adventure seekers
            </p>
          </div>

          <Link
            href="/destinations"
            className="inline-flex min-h-11 w-fit items-center gap-3 border border-cyan-600 px-5 py-3 text-sm font-medium text-cyan-700 transition-colors hover:bg-cyan-600 hover:text-white focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-cyan-600 focus-visible:ring-offset-2"
          >
            ALL DESTINATIONS
            <ArrowRight size={19} />
          </Link>
        </div>

        {/* Loading State */}
        {loading && (
          <div className="grid grid-cols-1 gap-6 sm:grid-cols-2">
            {[1, 2].map((item) => (
              <div key={item} className="animate-pulse">
                <div className="aspect-16/10 rounded-sm bg-gray-200" />
                <div className="mt-5 h-4 w-28 rounded bg-gray-200" />
                <div className="mt-3 h-7 w-48 rounded bg-gray-200" />
                <div className="mt-3 h-4 w-36 rounded bg-gray-200" />
              </div>
            ))}
          </div>
        )}

        {/* Error State */}
        {!loading && error && (
          <div className="rounded-lg border border-red-200 bg-red-50 p-6 text-center">
            <p className="text-sm text-red-600">{error}</p>
            <p className="mt-2 text-xs text-gray-500">
              Please check your backend connection.
            </p>
          </div>
        )}

        {/* Empty State */}
        {!loading && !error && destinations.length === 0 && (
          <div className="rounded-lg border border-gray-200 py-16 text-center">
            <p className="text-gray-600">
              No destinations available right now.
            </p>
          </div>
        )}

        {/* Destination Carousel */}
        {!loading && !error && destinations.length > 0 && (
          <>
            <div
              ref={carouselRef}
              onScroll={handleScroll}
              className="flex snap-x snap-mandatory gap-6 overflow-x-auto scroll-smooth pb-3 scrollbar-none [&::-webkit-scrollbar]:hidden"
            >
              {destinations.map((destination) => (
                <article
                  key={destination._id}
                  data-destination-card
                  className="w-[88%] flex-none snap-start sm:w-[calc(50%-12px)]"
                >
                  {/* Destination Image */}
                  <div className="group relative aspect-16/10 overflow-hidden bg-gray-100">
                    <div
                      role="img"
                      aria-label={`${destination.name} travel destination`}
                      className="absolute inset-0 bg-cover bg-center transition-transform duration-700 group-hover:scale-105"
                      style={{
                        backgroundImage: `url(${JSON.stringify(
                          destination.imageUrl,
                        )})`,
                      }}
                    />

                    {/* Image Overlay */}
                    <div className="absolute inset-0 bg-linear-to-t from-black/20 to-transparent" />

                    {/* Badge */}
                    {destination.badge && (
                      <span className="absolute left-4 top-4 bg-white/95 px-3 py-1.5 text-xs font-semibold text-gray-900">
                        {destination.badge}
                      </span>
                    )}

                    {/* Rating */}
                    <div className="absolute right-4 top-4 flex items-center gap-1.5 bg-white/95 px-3 py-2 text-sm font-semibold text-gray-900">
                      {destination.rating}
                      <Star
                        size={15}
                        className="fill-yellow-400 text-yellow-400"
                      />
                    </div>
                  </div>

                  {/* Destination Details */}
                  <div className="pt-5">
                    {/* Location and Price */}
                    <div className="flex flex-wrap items-center justify-between gap-3">
                      <div className="flex items-center gap-2 text-sm text-gray-500">
                        <MapPin size={17} />
                        <span>{destination.country}</span>
                      </div>

                      <p className="text-xl font-semibold text-gray-950 sm:text-2xl">
                        {formatPrice(destination.price)}
                        <span className="text-xs font-normal text-gray-500 sm:text-sm">
                          /Person
                        </span>
                      </p>
                    </div>

                    {/* Title */}
                    <h3 className="mt-3 text-xl font-medium tracking-tight text-gray-950 sm:text-2xl">
                      {destination.name}
                    </h3>

                    {/* Duration */}
                    <div className="mt-3 flex items-center gap-2 text-sm text-gray-500">
                      <CalendarDays size={17} />
                      <span>{destination.duration}</span>
                    </div>

                    {/* Book Now */}
                    <Link
                      href={`/destinations/${destination._id}`}
                      className="mt-6 inline-flex min-h-11 items-center gap-2 text-sm font-medium text-cyan-700 underline underline-offset-4 transition-colors hover:text-cyan-900 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-cyan-600"
                    >
                      BOOK NOW
                      <ArrowUpRight size={19} />
                    </Link>
                  </div>
                </article>
              ))}
            </div>

            {/* Carousel Footer */}
            <div className="mt-9 flex items-center gap-4 sm:mt-10">
              {/* Current Slide */}
              <span className="min-w-10.5 text-lg font-medium text-gray-950 tabular-nums">
                {activeIndex + 1}/{destinations.length}
              </span>

              {/* Progress Line */}
              <div className="relative h-px flex-1 bg-gray-200">
                <div
                  className="absolute left-0 top-0 h-px bg-cyan-600 transition-all duration-300"
                  style={{
                    width: `${
                      ((activeIndex + 1) / destinations.length) * 100
                    }%`,
                  }}
                />
              </div>

              {/* Navigation Buttons */}
              <div className="flex items-center gap-3">
                <button
                  type="button"
                  onClick={() => scrollCarousel("prev")}
                  disabled={activeIndex === 0}
                  aria-label="Previous destinations"
                  className="flex size-11 items-center justify-center rounded-full border border-gray-300 text-gray-600 transition-colors hover:border-cyan-600 hover:text-cyan-600 disabled:cursor-not-allowed disabled:opacity-40"
                >
                  <ArrowLeft size={19} />
                </button>

                <button
                  type="button"
                  onClick={() => scrollCarousel("next")}
                  disabled={activeIndex >= destinations.length - 1}
                  aria-label="Next destinations"
                  className="flex size-11 items-center justify-center rounded-full border border-gray-300 text-gray-600 transition-colors hover:border-cyan-600 hover:text-cyan-600 disabled:cursor-not-allowed disabled:opacity-40"
                >
                  <ArrowRight size={19} />
                </button>
              </div>
            </div>
          </>
        )}
      </div>
    </section>
  );
}
