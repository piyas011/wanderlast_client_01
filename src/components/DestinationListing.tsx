"use client";

import { useMemo, useState } from "react";
import Image from "next/image";
import Link from "next/link";
import {
  CalendarDays,
  ChevronDown,
  MapPin,
  Star,
  ArrowUpRight,
  SlidersHorizontal,
} from "lucide-react";
import type { Destination } from "@/app/destinations/page";

type Props = {
  destinations: Destination[];
  error?: string;
};

export default function DestinationListing({ destinations, error }: Props) {
  const [country, setCountry] = useState("all");
  const [priceRange, setPriceRange] = useState("all");
  const [sortBy, setSortBy] = useState("default");

  // Get unique countries from database
  const countries = useMemo(() => {
    return [...new Set(destinations.map((item) => item.country))].sort();
  }, [destinations]);

  // Filter and sort destinations
  const filteredDestinations = useMemo(() => {
    let result = [...destinations];

    // Country filter
    if (country !== "all") {
      result = result.filter((item) => item.country === country);
    }

    // Price filter
    if (priceRange === "under-500") {
      result = result.filter((item) => item.price < 500);
    } else if (priceRange === "500-1000") {
      result = result.filter((item) => item.price >= 500 && item.price <= 1000);
    } else if (priceRange === "1000-2000") {
      result = result.filter((item) => item.price > 1000 && item.price <= 2000);
    } else if (priceRange === "above-2000") {
      result = result.filter((item) => item.price > 2000);
    }

    // Sorting
    if (sortBy === "price-low") {
      result.sort((a, b) => a.price - b.price);
    } else if (sortBy === "price-high") {
      result.sort((a, b) => b.price - a.price);
    } else if (sortBy === "rating") {
      result.sort((a, b) => b.rating - a.rating);
    } else if (sortBy === "name") {
      result.sort((a, b) => a.name.localeCompare(b.name));
    }

    return result;
  }, [destinations, country, priceRange, sortBy]);

  const formatPrice = (price: number) => `$${price.toLocaleString("en-US")}`;

  return (
    <section className="mx-auto w-full max-w-360 px-5 pb-16 pt-12 sm:px-8 sm:pt-16 lg:px-12 lg:pt-20">
      {/* Page Heading */}
      <div className="mb-9 sm:mb-10">
        <h1 className="text-3xl font-medium tracking-tight text-gray-950 sm:text-4xl lg:text-5xl">
          Explore All Destinations
        </h1>

        <p className="mt-3 max-w-2xl text-sm leading-relaxed text-gray-500 sm:text-base">
          Find your perfect travel experience from our curated collection
        </p>
      </div>

      {/* Filters */}
      <div className="mb-5 grid grid-cols-1 gap-3 sm:grid-cols-3 sm:gap-0 sm:divide-x sm:divide-gray-200 sm:border sm:border-gray-300">
        {/* Country Filter */}
        <div className="relative">
          <MapPin
            size={17}
            className="pointer-events-none absolute left-4 top-1/2 -translate-y-1/2 text-gray-500 sm:hidden"
          />

          <select
            value={country}
            onChange={(e) => setCountry(e.target.value)}
            aria-label="Filter by country"
            className="h-12 w-full appearance-none border border-gray-300 bg-white px-4 pr-10 text-sm uppercase text-gray-600 outline-none transition focus:border-cyan-600 focus:ring-1 focus:ring-cyan-600 sm:h-12.5 sm:border-0"
          >
            <option value="all">All Countries</option>
            {countries.map((item) => (
              <option key={item} value={item}>
                {item}
              </option>
            ))}
          </select>

          <ChevronDown
            size={17}
            className="pointer-events-none absolute right-4 top-1/2 -translate-y-1/2 text-gray-500"
          />
        </div>

        {/* Price Filter */}
        <div className="relative">
          <select
            value={priceRange}
            onChange={(e) => setPriceRange(e.target.value)}
            aria-label="Filter by price range"
            className="h-12 w-full appearance-none border border-gray-300 bg-white px-4 pr-10 text-sm uppercase text-gray-600 outline-none transition focus:border-cyan-600 focus:ring-1 focus:ring-cyan-600 sm:h-12.5 sm:border-0"
          >
            <option value="all">All Price Ranges</option>
            <option value="under-500">Under $500</option>
            <option value="500-1000">$500 - $1,000</option>
            <option value="1000-2000">$1,000 - $2,000</option>
            <option value="above-2000">Above $2,000</option>
          </select>

          <ChevronDown
            size={17}
            className="pointer-events-none absolute right-4 top-1/2 -translate-y-1/2 text-gray-500"
          />
        </div>

        {/* Sorting */}
        <div className="relative">
          <select
            value={sortBy}
            onChange={(e) => setSortBy(e.target.value)}
            aria-label="Sort destinations"
            className="h-12 w-full appearance-none border border-gray-300 bg-white px-4 pr-10 text-sm uppercase text-gray-600 outline-none transition focus:border-cyan-600 focus:ring-1 focus:ring-cyan-600 sm:h12.5 sm:border-0"
          >
            <option value="default">Sort By</option>
            <option value="price-low">Price: Low to High</option>
            <option value="price-high">Price: High to Low</option>
            <option value="rating">Highest Rated</option>
            <option value="name">Name: A to Z</option>
          </select>

          <ChevronDown
            size={17}
            className="pointer-events-none absolute right-4 top-1/2 -translate-y-1/2 text-gray-500"
          />
        </div>
      </div>

      {/* Result Count */}
      <div className="mb-8 flex items-center justify-between">
        <p className="text-sm text-gray-500 sm:text-base">
          Showing{" "}
          <span className="font-semibold text-gray-900">
            {filteredDestinations.length}
          </span>{" "}
          destinations
        </p>

        {(country !== "all" ||
          priceRange !== "all" ||
          sortBy !== "default") && (
          <button
            type="button"
            onClick={() => {
              setCountry("all");
              setPriceRange("all");
              setSortBy("default");
            }}
            className="min-h-10 text-sm font-medium text-cyan-700 underline underline-offset-4 hover:text-cyan-900"
          >
            Clear filters
          </button>
        )}
      </div>

      {/* Error State */}
      {error && (
        <div
          role="alert"
          className="border border-red-200 bg-red-50 px-5 py-8 text-center"
        >
          <p className="text-sm text-red-600">{error}</p>
        </div>
      )}

      {/* Empty State */}
      {!error && filteredDestinations.length === 0 && (
        <div className="flex flex-col items-center justify-center border border-gray-200 px-5 py-20 text-center">
          <SlidersHorizontal size={35} className="mb-4 text-gray-400" />

          <h2 className="text-xl font-medium text-gray-900">
            No destinations found
          </h2>

          <p className="mt-2 text-sm text-gray-500">
            Try changing your filters to find more destinations.
          </p>

          <button
            type="button"
            onClick={() => {
              setCountry("all");
              setPriceRange("all");
              setSortBy("default");
            }}
            className="mt-5 min-h-11 bg-cyan-600 px-6 text-sm font-medium text-white transition hover:bg-cyan-700"
          >
            Reset Filters
          </button>
        </div>
      )}

      {/* Destination Grid */}
      {!error && filteredDestinations.length > 0 && (
        <div className="grid grid-cols-1 gap-x-6 gap-y-9 sm:grid-cols-2 lg:grid-cols-3 lg:gap-y-10">
          {filteredDestinations.map((destination) => (
            <article key={destination._id} className="group min-w-0">
              {/* Image */}
              <div className="relative aspect-video overflow-hidden bg-gray-100">
                <Image
                  src={destination.imageUrl}
                  alt={`${destination.name}, ${destination.country}`}
                  fill
                  unoptimized
                  sizes="(max-width: 639px) 100vw, (max-width: 1023px) 50vw, 33vw"
                  className="object-cover transition-transform duration-700 group-hover:scale-105"
                />

                {/* Rating */}
                <div className="absolute right-4 top-4 flex items-center gap-1.5 bg-white/95 px-3 py-2 text-sm font-semibold text-gray-900 shadow-sm">
                  {destination.rating}
                  <Star size={15} className="fill-yellow-400 text-yellow-400" />
                </div>

                {/* Badge */}
                {destination.badge && (
                  <span className="absolute left-4 top-4 bg-white/95 px-3 py-1.5 text-xs font-semibold text-gray-900">
                    {destination.badge}
                  </span>
                )}
              </div>

              {/* Details */}
              <div className="pt-4">
                {/* Country and Price */}
                <div className="flex flex-wrap items-center justify-between gap-2">
                  <div className="flex items-center gap-2 text-sm text-gray-500">
                    <MapPin size={16} />
                    <span>{destination.country}</span>
                  </div>

                  <p className="text-xl font-semibold text-gray-950">
                    {formatPrice(destination.price)}
                    <span className="text-xs font-normal text-gray-500 sm:text-sm">
                      /Person
                    </span>
                  </p>
                </div>

                {/* Name */}
                <h2 className="mt-2 text-xl font-medium tracking-tight text-gray-950 sm:text-2xl">
                  {destination.name}
                </h2>

                {/* Duration */}
                <div className="mt-3 flex items-center gap-2 text-sm text-gray-500">
                  <CalendarDays size={17} />
                  <span>{destination.duration}</span>
                </div>

                {/* Reviews */}
                <p className="mt-2 text-xs text-gray-500">
                  {destination.reviewCount.toLocaleString("en-US")} reviews
                </p>

                {/* CTA */}
                <Link
                  href={`/destinations/${destination._id}`}
                  className="mt-4 inline-flex min-h-11 items-center gap-2 text-sm font-medium text-cyan-700 underline underline-offset-4 transition-colors hover:text-cyan-900 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-cyan-600"
                >
                  BOOK NOW
                  <ArrowUpRight size={18} />
                </Link>
              </div>
            </article>
          ))}
        </div>
      )}
    </section>
  );
}
