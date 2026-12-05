import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { Button } from "@/components/ui/button";
import Search from "@/components/Search";

const HeroSection = () => {
  return (
    <section className="relative flex min-h-150 items-center justify-center overflow-hidden">
      {/* ব্যাকগ্রাউন্ড ছবি: public/hero.jpg */}
      <div
        className="absolute inset-0 bg-cover bg-center"
        style={{ backgroundImage: "url('/images/Banner.png')" }}
        aria-hidden
      />
      <div className="absolute inset-0 bg-black/40" aria-hidden />

      {/* মাঝের লেখা */}
      <div className="relative z-10 mx-auto max-w-3xl px-4 pb-32 pt-24 text-center text-white">
        <h1 className="text-5xl font-light leading-tight tracking-tight md:text-7xl">
          Discover Your
          <br />
          Next Adventure
        </h1>
        <p className="mx-auto mt-6 max-w-md text-sm text-white/90">
          Explore breathtaking destinations and create unforgettable memories
          with our curated travel experiences.
        </p>

        <div className="mt-8 flex flex-wrap items-center justify-center gap-3">
          <Button
            size="lg"
            className="rounded-none bg-cyan-600 px-6 text-xs hover:bg-cyan-700"
          >
            <Link
              href="/destinations"
              className="flex justify-center items-center"
            >
              Explore Now
              <ArrowRight className="ml-1 size-4" />
            </Link>
          </Button>
          <Button
            size="lg"
            variant="secondary"
            className="rounded-none bg-white/25 px-6 text-xs text-white backdrop-blur-sm hover:bg-white/35"
          >
            <Link href="/destinations">View Destination</Link>
          </Button>
        </div>
      </div>

      {/* নিচের সার্চ বার */}
      <Search />
    </section>
  );
};

export default HeroSection;
