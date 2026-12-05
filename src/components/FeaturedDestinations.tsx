"use client";

import { useEffect, useState } from "react";
import Image from "next/image";
import Link from "next/link";
import {
  ArrowLeft,
  ArrowRight,
  ArrowUpRight,
  CalendarDays,
  MapPin,
  Star,
} from "lucide-react";
import { Button } from "@/components/ui/button";
import {
  Carousel,
  CarouselContent,
  CarouselItem,
  type CarouselApi,
} from "@/components/ui/carousel";

type Destination = {
  slug: string;
  country: string;
  title: string;
  price: number;
  duration: string;
  rating: number;
  image: string; // public/ ফোল্ডারের ভেতরের পাথ
};

// পরে এই ডাটা ডাটাবেস (Prisma) থেকে আনবে
const destinations: Destination[] = [
  {
    slug: "bali-paradise",
    country: "Indonesia",
    title: "Bali Paradise",
    price: 2700,
    duration: "7 Days/6 Nights",
    rating: 4.5,
    image: "/images/destinations/image1.png",
  },
  {
    slug: "maldives-escape",
    country: "Maldives",
    title: "Maldives Escape",
    price: 3200,
    duration: "5 Days/4 Nights",
    rating: 4.8,
    image: "/images/destinations/image2.png",
  },
  {
    slug: "himalayan-trail",
    country: "Nepal",
    title: "Himalayan Trail",
    price: 1800,
    duration: "9 Days/8 Nights",
    rating: 4.6,
    image: "/images/destinations/image3.png",
  },
  {
    slug: "santorini-sunset",
    country: "Greece",
    title: "Santorini Sunset",
    price: 2950,
    duration: "6 Days/5 Nights",
    rating: 4.7,
    image: "/images/destinations/image4.png",
  },
  {
    slug: "kyoto-seasons",
    country: "Japan",
    title: "Kyoto Seasons",
    price: 3400,
    duration: "8 Days/7 Nights",
    rating: 4.9,
    image: "/images/destinations/image5.png",
  },
];

function DestinationCard({ item }: { item: Destination }) {
  return (
    <article>
      <Link href={`#`}>
        <div className="relative aspect-628/400 overflow-hidden bg-slate-100">
          <Image
            src={item.image}
            alt={`${item.title}, ${item.country}`}
            fill
            sizes="(min-width: 1024px) 50vw, 80vw"
            className="object-cover transition-transform duration-500 hover:scale-105"
          />
          <div className="absolute right-3 top-3 flex items-center gap-1.5 bg-cyan-50/95 px-3 py-2 text-sm font-medium text-slate-900 sm:right-5 sm:top-5">
            {item.rating}
            <Star className="size-4 fill-current" />
          </div>
        </div>

        <div className="pt-5">
          <p className="flex items-center gap-2 text-sm text-slate-500">
            <MapPin className="size-4" />
            {item.country}
          </p>

          <div className="mt-2 flex items-baseline justify-between gap-4">
            <h3 className="text-2xl font-normal text-slate-900 sm:text-3xl">
              {item.title}
            </h3>
            <p className="shrink-0 text-2xl text-slate-900 sm:text-3xl">
              ${item.price}
              <span className="text-xs text-slate-500">/Person</span>
            </p>
          </div>

          <p className="mt-3 flex items-center gap-2 text-sm text-slate-500">
            <CalendarDays className="size-4" />
            {item.duration}
          </p>
        </div>
      </Link>
      <Link
        href={`/destinations/${item.slug}`}
        className="mt-4 inline-flex items-center gap-2 text-sm font-medium uppercase text-cyan-600 underline underline-offset-4 hover:text-cyan-700"
      >
        Book now
        <ArrowUpRight className="size-4" />
      </Link>
    </article>
  );
}

export default function FeaturedDestinations() {
  const [api, setApi] = useState<CarouselApi>();
  const [current, setCurrent] = useState(1);
  const [count, setCount] = useState(destinations.length);
  const [canPrev, setCanPrev] = useState(false);
  const [canNext, setCanNext] = useState(true);

  useEffect(() => {
    if (!api) return;

    const sync = () => {
      setCount(api.scrollSnapList().length);
      setCurrent(api.selectedScrollSnap() + 1);
      setCanPrev(api.canScrollPrev());
      setCanNext(api.canScrollNext());
    };

    sync();
    api.on("select", sync);
    api.on("reInit", sync);
    return () => {
      api.off("select", sync);
      api.off("reInit", sync);
    };
  }, [api]);

  return (
    <section className="overflow-x-clip bg-white py-16 md:py-24">
      <div className="mx-auto max-w-7xl px-4 md:px-8">
        {/* হেডার */}
        <div className="flex flex-col gap-6 sm:flex-row sm:items-end sm:justify-between">
          <div>
            <h2 className="text-4xl font-normal tracking-tight text-slate-900 md:text-6xl">
              Featured Destinations
            </h2>
            <p className="mt-3 text-sm text-slate-600 md:text-base lg:text-2xl">
              Handpicked travel experiences for the adventure seekers
            </p>
          </div>

          <Button
            variant="outline"
            className="h-14 w-fit rounded-none border-cyan-600 px-6 text-sm uppercase text-cyan-600 hover:bg-cyan-50 hover:text-cyan-700"
          >
            <Link
              href="/destinations"
              className="flex justify-center items-center"
            >
              All Destinations
              <ArrowRight className="ml-3 size-4" />
            </Link>
          </Button>
        </div>

        {/* shadcn Carousel: ডান দিকে স্ক্রিনের কিনারা পর্যন্ত গেছে, তাই পরের কার্ড উঁকি দেয় */}
        <Carousel
          setApi={setApi}
          opts={{ align: "start", containScroll: false }}
          className="mr-[calc(50%-50vw)] mt-10"
        >
          <CarouselContent className="-ml-6">
            {destinations.map((item) => (
              <CarouselItem
                key={item.slug}
                // প্রস্থ = কার্ডের প্রস্থ + pl-6 (24px ফাঁকা জায়গা)
                className="
                  basis-auto pl-6
                  w-[calc(80vw+1.5rem)]
                  sm:w-[calc(46vw+1.5rem)]
                  lg:w-[calc((min(100vw,80rem)-4rem+1.5rem)/2)]
                "
              >
                <DestinationCard item={item} />
              </CarouselItem>
            ))}
          </CarouselContent>
        </Carousel>

        {/* নিচের কন্ট্রোল: কাউন্টার, প্রোগ্রেস লাইন, তীর বাটন */}
        <div className="mt-10 flex items-center gap-4 sm:gap-6">
          <span className="text-2xl tabular-nums text-slate-900">
            {current}/{count}
          </span>

          <div
            className="relative h-px flex-1 bg-slate-200"
            role="progressbar"
            aria-valuemin={1}
            aria-valuemax={count}
            aria-valuenow={current}
          >
            <div
              className="absolute inset-y-0 left-0 h-0.5 -translate-y-1/4 bg-cyan-600 transition-all duration-300"
              style={{ width: `${(current / count) * 100}%` }}
            />
          </div>

          <div className="flex gap-3">
            <Button
              variant="outline"
              size="icon"
              onClick={() => api?.scrollPrev()}
              disabled={!canPrev}
              aria-label="আগের ডেস্টিনেশন"
              className="size-12 rounded-full border-slate-300 text-slate-500 hover:border-cyan-600 hover:text-cyan-600 sm:size-14"
            >
              <ArrowLeft className="size-5" />
            </Button>
            <Button
              variant="outline"
              size="icon"
              onClick={() => api?.scrollNext()}
              disabled={!canNext}
              aria-label="পরের ডেস্টিনেশন"
              className="size-12 rounded-full border-slate-300 text-slate-500 hover:border-cyan-600 hover:text-cyan-600 sm:size-14"
            >
              <ArrowRight className="size-5" />
            </Button>
          </div>
        </div>
      </div>
    </section>
  );
}
