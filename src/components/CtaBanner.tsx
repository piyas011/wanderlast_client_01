import Image from "next/image";
import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { Button } from "@/components/ui/button";

export default function CtaBanner() {
  return (
    <section className="relative isolate flex min-h-80 items-center justify-center overflow-hidden px-4 py-20 text-center text-white md:min-h-95">
      {/* ব্যাকগ্রাউন্ড ছবি: public/images/cta-bg.jpg */}
      <Image
        src="/images/CTA.png"
        alt=""
        fill
        sizes="100vw"
        className="-z-20 object-cover"
      />
      <div className="absolute inset-0 -z-10 bg-slate-950/55" aria-hidden />

      <div className="mx-auto max-w-2xl">
        <h2 className="text-3xl font-light tracking-tight sm:text-4xl md:text-5xl">
          Ready To Start Your Journey?
        </h2>
        <p className="mt-4 text-sm text-white/85 md:text-base">
          Join thousands of travelers who have discovered the world with us
        </p>

        <Button
          size="lg"
          className="mt-8 h-12 rounded-none bg-white px-6 text-xs font-medium uppercase text-slate-900 hover:bg-white/90"
        >
          <Link
            href="/destinations"
            className="flex justify-center items-center"
          >
            Book your trip today
            <ArrowRight className="ml-2 size-4" />
          </Link>
        </Button>
      </div>
    </section>
  );
}
