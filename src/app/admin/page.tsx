"use client";

import { useState, type FormEvent } from "react";
import Image from "next/image";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";
import { Separator } from "@/components/ui/separator";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import {
  Plus,
  X,
  MapPin,
  Image as ImageIcon,
  Wallet,
  ListChecks,
  ShieldCheck,
} from "lucide-react";
import { useRouter } from "next/navigation";
import { getTokenFromClient } from "@/lib/getTokenFromServer";

const API_URL = process.env.NEXT_PUBLIC_API_URL || "http://localhost:5000";

const BADGES = ["Popular", "Trending", "New", "Best Seller", "Limited Offer"];
const PRICE_UNITS = ["per person", "per couple", "per group"];

/* ---------- small reusable pieces ---------- */

const Field = ({
  label,
  htmlFor,
  children,
  className = "",
}: {
  label: string;
  htmlFor: string;
  children: React.ReactNode;
  className?: string;
}) => (
  <div className={`space-y-1.5 ${className}`}>
    <Label htmlFor={htmlFor} className="text-sm font-medium text-slate-700">
      {label}
    </Label>
    {children}
  </div>
);

const SectionTitle = ({
  icon: Icon,
  children,
}: {
  icon: React.ElementType;
  children: React.ReactNode;
}) => (
  <div className="flex items-center gap-2">
    <span className="grid h-8 w-8 place-items-center rounded-md bg-cyan-50 text-cyan-700">
      <Icon size={16} />
    </span>
    <h2 className="text-base font-semibold tracking-tight text-slate-900">
      {children}
    </h2>
  </div>
);

const ListEditor = ({
  id,
  items,
  placeholder,
  addLabel,
  onChange,
}: {
  id: string;
  items: string[];
  placeholder: string;
  addLabel: string;
  onChange: (next: string[]) => void;
}) => (
  <div className="space-y-2">
    {items.map((value, i) => (
      <div key={i} className="flex items-center gap-2">
        <span className="w-5 text-right text-xs tabular-nums text-slate-400">
          {i + 1}
        </span>
        <Input
          id={`${id}-${i}`}
          value={value}
          placeholder={placeholder}
          onChange={(e) =>
            onChange(items.map((v, idx) => (idx === i ? e.target.value : v)))
          }
        />
        <Button
          type="button"
          variant="ghost"
          size="icon"
          className="h-9 w-9 shrink-0 text-slate-400 hover:bg-red-50 hover:text-red-600"
          onClick={() =>
            onChange(
              items.length > 1 ? items.filter((_, idx) => idx !== i) : [""],
            )
          }
          aria-label={`Remove item ${i + 1}`}
        >
          <X size={16} />
        </Button>
      </div>
    ))}
    <Button
      type="button"
      variant="outline"
      size="sm"
      className="gap-1.5 border-dashed border-cyan-300 text-cyan-700 hover:bg-cyan-50 hover:text-cyan-800"
      onClick={() => onChange([...items, ""])}
    >
      <Plus size={14} />
      {addLabel}
    </Button>
  </div>
);

/* ---------- page ---------- */

const AddDestinationsPage = () => {
  const router = useRouter();
  const [badge, setBadge] = useState("");
  const [priceUnit, setPriceUnit] = useState("per person");
  const [imageUrl, setImageUrl] = useState("");
  const [imgBroken, setImgBroken] = useState(false);
  const [highlights, setHighlights] = useState<string[]>([""]);
  const [includedFacilities, setIncludedFacilities] = useState<string[]>([""]);

  const handleSubmit = async (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    const fd = new FormData(e.currentTarget);

    const destination = {
      name: String(fd.get("name") ?? "").trim(),
      country: String(fd.get("country") ?? "").trim(),
      location: String(fd.get("location") ?? "").trim(),
      imageUrl: imageUrl.trim(),
      badge,
      rating: Number(fd.get("rating")),
      reviewCount: Number(fd.get("reviewCount")),
      duration: String(fd.get("duration") ?? "").trim(),
      overview: String(fd.get("overview") ?? "").trim(),
      highlights: highlights.map((s) => s.trim()).filter(Boolean),
      price: Number(fd.get("price")),
      priceUnit,
      availableDate: String(fd.get("availableDate") ?? ""),
      includedFacilities: includedFacilities
        .map((s) => s.trim())
        .filter(Boolean),
    };

    try {
      const token = await getTokenFromClient();
      const res = await fetch(`${API_URL}/destinations`, {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
          Authorization: `Bearer ${token}`,
        },
        body: JSON.stringify(destination),
      });

      if (!res.ok) {
        const responseBody = await res.text();
        throw new Error(
          responseBody ||
            `Failed to add destination (${res.status} ${res.statusText})`,
        );
      }

      const data = await res.json();

      if (!data.acknowledged) {
        throw new Error("Destination could not be saved");
      }
    } catch (error) {
      console.error("Error adding destination:", error);
      alert("Failed to add destination. Please try again.");
      return;
    }

    router.push("/destinations");
  };

  return (
    <main className="mt-10 min-h-screen bg-slate-50/60 px-4 py-10 sm:px-6 sm:py-12">
      <div className="mx-auto max-w-4xl ">
        <header className="mb-6 sm:mb-8 ">
          <h1 className="text-2xl font-semibold tracking-tight text-slate-900 sm:text-3xl ">
            Add New Destination
          </h1>
          <p className="mt-1.5 text-sm text-slate-500 sm:text-base">
            Notun destination er shob details niche din.
          </p>
        </header>

        <form
          onSubmit={handleSubmit}
          className="space-y-8 rounded-xl border bg-white p-5 shadow-sm sm:p-8"
        >
          {/* Basic */}
          <section className="space-y-4">
            <SectionTitle icon={MapPin}>Basic information</SectionTitle>
            <div className="grid gap-4 sm:grid-cols-2">
              <Field
                label="Destination name"
                htmlFor="name"
                className="sm:col-span-2"
              >
                <Input
                  id="name"
                  name="name"
                  required
                  placeholder="e.g. Bali Paradise"
                />
              </Field>
              <Field label="Country" htmlFor="country">
                <Input
                  id="country"
                  name="country"
                  required
                  placeholder="Indonesia"
                />
              </Field>
              <Field label="Location" htmlFor="location">
                <Input
                  id="location"
                  name="location"
                  required
                  placeholder="Bali"
                />
              </Field>
              <Field
                label="Overview"
                htmlFor="overview"
                className="sm:col-span-2"
              >
                <Textarea
                  id="overview"
                  name="overview"
                  required
                  rows={4}
                  className="resize-none"
                  placeholder="Destination somporke short description likhun..."
                />
              </Field>
            </div>
          </section>

          <Separator />

          {/* Image & badge */}
          <section className="space-y-4">
            <SectionTitle icon={ImageIcon}>Image & badge</SectionTitle>
            <div className="grid gap-4 sm:grid-cols-[1fr_240px]">
              <div className="space-y-4">
                <Field label="Image URL" htmlFor="imageUrl">
                  <Input
                    id="imageUrl"
                    type="url"
                    required
                    value={imageUrl}
                    placeholder="https://..."
                    onChange={(e) => {
                      setImageUrl(e.target.value);
                      setImgBroken(false);
                    }}
                  />
                </Field>
                <Field label="Badge" htmlFor="badge">
                  <Select
                    value={badge || "none"}
                    onValueChange={(v) => setBadge(!v || v === "none" ? "" : v)}
                  >
                    <SelectTrigger id="badge">
                      <SelectValue placeholder="Select badge" />
                    </SelectTrigger>
                    <SelectContent>
                      <SelectItem value="none">No badge</SelectItem>
                      {BADGES.map((b) => (
                        <SelectItem key={b} value={b}>
                          {b}
                        </SelectItem>
                      ))}
                    </SelectContent>
                  </Select>
                </Field>
              </div>

              <div className="relative aspect-[4/3] overflow-hidden rounded-lg border bg-slate-100 sm:aspect-auto">
                {imageUrl && !imgBroken ? (
                  <Image
                    src={imageUrl}
                    alt="Preview"
                    onError={() => setImgBroken(true)}
                    className="h-full w-full object-cover"
                    fill
                    unoptimized
                  />
                ) : (
                  <div className="grid h-full min-h-[120px] place-items-center text-xs text-slate-400">
                    <span className="flex flex-col items-center gap-1">
                      <ImageIcon size={20} />
                      {imgBroken ? "Image load hoyni" : "Preview"}
                    </span>
                  </div>
                )}
                {badge && !imgBroken && (
                  <span className="absolute left-2 top-2 rounded bg-cyan-600 px-2 py-0.5 text-[11px] font-medium text-white">
                    {badge}
                  </span>
                )}
              </div>
            </div>
          </section>

          <Separator />

          {/* Pricing */}
          <section className="space-y-4">
            <SectionTitle icon={Wallet}>
              Pricing, rating & schedule
            </SectionTitle>
            <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
              <Field label="Price (USD)" htmlFor="price">
                <div className="relative">
                  <span className="pointer-events-none absolute left-3 top-1/2 -translate-y-1/2 text-sm text-slate-500">
                    $
                  </span>
                  <Input
                    id="price"
                    name="price"
                    type="number"
                    min={1}
                    required
                    placeholder="1299"
                    className="pl-7"
                  />
                </div>
              </Field>
              <Field label="Price unit" htmlFor="priceUnit">
                <Select
                  value={priceUnit}
                  onValueChange={(value) => setPriceUnit(value ?? "")}
                >
                  <SelectTrigger id="priceUnit">
                    <SelectValue />
                  </SelectTrigger>
                  <SelectContent>
                    {PRICE_UNITS.map((u) => (
                      <SelectItem key={u} value={u}>
                        {u}
                      </SelectItem>
                    ))}
                  </SelectContent>
                </Select>
              </Field>
              <Field label="Duration" htmlFor="duration">
                <Input
                  id="duration"
                  name="duration"
                  required
                  placeholder="7 Days / 6 Nights"
                />
              </Field>
              <Field label="Rating (0-5)" htmlFor="rating">
                <Input
                  id="rating"
                  name="rating"
                  type="number"
                  step="0.1"
                  min={0}
                  max={5}
                  defaultValue={0}
                  required
                />
              </Field>
              <Field label="Review count" htmlFor="reviewCount">
                <Input
                  id="reviewCount"
                  name="reviewCount"
                  type="number"
                  min={0}
                  defaultValue={0}
                  required
                />
              </Field>
              <Field label="Available from" htmlFor="availableDate">
                <Input
                  id="availableDate"
                  name="availableDate"
                  type="date"
                  required
                />
              </Field>
            </div>
          </section>

          <Separator />

          {/* Highlights */}
          <section className="space-y-3">
            <SectionTitle icon={ListChecks}>Highlights</SectionTitle>
            <ListEditor
              id="highlight"
              items={highlights}
              placeholder="e.g. Sunset trip to Mount Batur"
              addLabel="Add highlight"
              onChange={setHighlights}
            />
          </section>

          <Separator />

          {/* Facilities */}
          <section className="space-y-3">
            <SectionTitle icon={ShieldCheck}>Included facilities</SectionTitle>
            <ListEditor
              id="facility"
              items={includedFacilities}
              placeholder="e.g. Travel insurance included"
              addLabel="Add facility"
              onChange={setIncludedFacilities}
            />
          </section>

          <div className="flex justify-end border-t pt-5">
            <Button
              type="submit"
              className="h-11 w-full bg-cyan-600 px-8 text-white hover:bg-cyan-700 sm:w-auto"
            >
              Add destination
            </Button>
          </div>
        </form>
      </div>
    </main>
  );
};

export default AddDestinationsPage;
