import { Headset, Map, ShieldCheck, type LucideIcon } from "lucide-react";

type Feature = {
  title: string;
  description: string;
  icon: LucideIcon;
};

const features: Feature[] = [
  {
    title: "Safe & Secure",
    description:
      "Your safety is our priority with comprehensive travel insurance and 24/7 support.",
    icon: ShieldCheck,
  },
  {
    title: "Expert Guides",
    description:
      "Local experts who bring destinations to life with authentic cultural insights.",
    icon: Map,
  },
  {
    title: "24/7 Support",
    description:
      "Round-the-clock customer service to assist you wherever your journey takes you.",
    icon: Headset,
  },
];

export default function WhyChooseUs() {
  return (
    <section className="bg-cyan-50 py-16 md:py-24">
      <div className="mx-auto max-w-7xl px-4 md:px-8">
        {/* হেডার */}
        <div className="text-center">
          <h2 className="text-4xl font-light tracking-tight text-slate-900 md:text-6xl">
            Why Choose Wanderlust
          </h2>
          <p className="mt-3 text-sm text-slate-500 md:text-base">
            Your trusted partner for exceptional travel experiences
          </p>
        </div>

        {/* কার্ড গ্রিড: মোবাইলে ১টা, ট্যাবলেটে ২টা, ডেস্কটপে ৩টা */}
        <ul className="mt-10 grid gap-5 sm:grid-cols-2 lg:mt-14 lg:grid-cols-3 lg:gap-6">
          {features.map((feature, i) => (
            <li
              key={feature.title}
              className={`bg-white p-8 shadow-[0_2px_0_0_rgba(15,23,42,0.06)] lg:p-11 ${
                // ২ কলামে তৃতীয় কার্ড পুরো প্রস্থ নেয়, যাতে ফাঁকা না থাকে
                i === features.length - 1 && features.length % 2 === 1
                  ? "sm:col-span-2 lg:col-span-1"
                  : ""
              }`}
            >
              <feature.icon
                aria-hidden
                strokeWidth={2}
                className="size-10 text-cyan-600 md:size-12"
              />
              <h3 className="mt-8 text-2xl font-light text-slate-900 md:text-3xl">
                {feature.title}
              </h3>
              <p className="mt-3 max-w-sm text-sm leading-relaxed text-slate-500 md:text-base">
                {feature.description}
              </p>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
