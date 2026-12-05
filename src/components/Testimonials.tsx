"use client";

import { useEffect, useState } from "react";
import Image from "next/image";
import { ArrowLeft, ArrowRight } from "lucide-react";
import { Button } from "@/components/ui/button";
import {
  Carousel,
  CarouselContent,
  CarouselItem,
  type CarouselApi,
} from "@/components/ui/carousel";

type Testimonial = {
  quote: string;
  name: string;
  location: string;
  image: string; // public/ ফোল্ডারের ভেতরের পাথ
};

// ছবির ফাইলের নাম তোমার ফোল্ডার অনুযায়ী বদলে নাও
const testimonials: Testimonial[] = [
  {
    quote:
      "The Bali Trip Was Absolutely Magical! Every Detail Was Perfectly Planned. The Resorts Were Luxurious And The Cultural Experiences Were Unforgettable.",
    name: "Michael Chen",
    location: "Singapore",
    image: "/images/testimonials/Image2.png",
  },
  {
    quote:
      "Swiss Alps Adventure Exceeded All Expectations. The Mountain Views Were Breathtaking And Our Guide Was Incredibly Knowledgeable. Highly Recommend!",
    name: "Sarah Johnson",
    location: "New York, USA",
    image: "/images/testimonials/Image1.png",
  },
  {
    quote:
      "From Booking To Landing Everything Was Smooth. The Maldives Escape Gave Us Exactly The Quiet Week We Were Hoping For.",
    name: "Aisha Rahman",
    location: "Dhaka, Bangladesh",
    image: "/images/testimonials/Image2.png",
  },
  {
    quote:
      "Kyoto In Autumn Was A Dream. The Local Guides Took Us To Places We Would Never Have Found On Our Own.",
    name: "David Miller",
    location: "London, UK",
    image: "/images/testimonials/Image1.png",
  },
];

function TestimonialCard({ item }: { item: Testimonial }) {
  return (
    <figure className="flex h-full flex-col-reverse gap-6 border border-slate-200 bg-white p-5 sm:flex-row sm:justify-between sm:gap-8 sm:p-6">
      <div className="flex flex-1 flex-col justify-between gap-8 sm:max-w-[55%]">
        <blockquote className="text-xl font-light leading-snug text-slate-900 md:text-2xl">
          &ldquo;{item.quote}&rdquo;
        </blockquote>
        <figcaption>
          <p className="text-lg font-light text-cyan-600">
            <span aria-hidden>— </span>
            {item.name}
          </p>
          <p className="mt-0.5 pl-6 text-xs text-slate-500">{item.location}</p>
        </figcaption>
      </div>

      <div className="relative aspect-4/3 w-full shrink-0 overflow-hidden bg-slate-100 sm:aspect-218/264 sm:w-[38%] sm:max-w-54.5">
        <Image
          src={item.image}
          alt={`Portrait of ${item.name}`}
          fill
          sizes="(min-width: 640px) 220px, 100vw"
          className="object-cover"
        />
      </div>
    </figure>
  );
}

export default function Testimonials() {
  const [api, setApi] = useState<CarouselApi>();
  const [canPrev, setCanPrev] = useState(false);
  const [canNext, setCanNext] = useState(true);

  useEffect(() => {
    if (!api) return;

    const sync = () => {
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
    <section className="bg-white py-16 md:py-24">
      <div className="mx-auto max-w-7xl px-4 md:px-8">
        {/* হেডার + তীর বাটন */}
        <div className="flex items-end justify-between gap-6">
          <div>
            <h2 className="text-4xl font-light tracking-tight text-slate-900 md:text-6xl">
              What Travelers Say
            </h2>
            <p className="mt-3 text-sm text-slate-500 md:text-base">
              Real experiences from our happy travelers
            </p>
          </div>

          <div className="hidden gap-3 sm:flex">
            <Button
              variant="outline"
              size="icon"
              onClick={() => api?.scrollPrev()}
              disabled={!canPrev}
              aria-label="Previous testimonials"
              className="size-12 rounded-full border-slate-300 text-slate-500 hover:border-cyan-600 hover:text-cyan-600 md:size-14"
            >
              <ArrowLeft className="size-5" />
            </Button>
            <Button
              variant="outline"
              size="icon"
              onClick={() => api?.scrollNext()}
              disabled={!canNext}
              aria-label="Next testimonials"
              className="size-12 rounded-full border-slate-300 text-slate-500 hover:border-cyan-600 hover:text-cyan-600 md:size-14"
            >
              <ArrowRight className="size-5" />
            </Button>
          </div>
        </div>

        {/* কার্ড স্লাইডার: মোবাইলে ১টা, ট্যাবলেট থেকে ২টা */}
        <Carousel setApi={setApi} opts={{ align: "start" }} className="mt-10">
          <CarouselContent className="-ml-6">
            {testimonials.map((item) => (
              <CarouselItem
                key={item.name}
                className="basis-full pl-6 lg:basis-1/2"
              >
                <TestimonialCard item={item} />
              </CarouselItem>
            ))}
          </CarouselContent>
        </Carousel>

        {/* মোবাইলে তীর বাটন নিচে */}
        <div className="mt-6 flex justify-end gap-3 sm:hidden">
          <Button
            variant="outline"
            size="icon"
            onClick={() => api?.scrollPrev()}
            disabled={!canPrev}
            aria-label="Previous testimonials"
            className="size-12 rounded-full border-slate-300 text-slate-500"
          >
            <ArrowLeft className="size-5" />
          </Button>
          <Button
            variant="outline"
            size="icon"
            onClick={() => api?.scrollNext()}
            disabled={!canNext}
            aria-label="Next testimonials"
            className="size-12 rounded-full border-slate-300 text-slate-500"
          >
            <ArrowRight className="size-5" />
          </Button>
        </div>
      </div>
    </section>
  );
}
