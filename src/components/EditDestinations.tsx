"use client";

import { useState, type FormEvent } from "react";
import Image from "next/image";
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogFooter,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
} from "@/components/ui/dialog";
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
  Pencil,
  Plus,
  X,
  Loader2,
  MapPin,
  Image as ImageIcon,
  Wallet,
  ListChecks,
  ShieldCheck,
} from "lucide-react";

// ====== CONFIG ======
const API_URL = process.env.NEXT_PUBLIC_API_URL || "http://localhost:5000";
// =====================

export interface Destination {
  _id: string;
  name: string;
  country: string;
  location: string;
  imageUrl: string;
  badge?: string;
  rating: number;
  reviewCount: number;
  duration: string;
  overview: string;
  highlights: string[];
  price: number;
  priceUnit: string;
  availableDate: string;
  includedFacilities: string[];
}

interface Props {
  destination: Destination;
  /** Save hole parent list refresh korar jonno (optional) */
  onUpdated?: (updated: Destination) => void;
}

type FormState = Omit<
  Destination,
  "_id" | "rating" | "reviewCount" | "price"
> & {
  rating: string;
  reviewCount: string;
  price: string;
};

const BADGES = ["Popular", "Trending", "New", "Best Seller", "Limited Offer"];
const PRICE_UNITS = ["per person", "per couple", "per group"];

const toForm = (d: Destination): FormState => ({
  name: d.name ?? "",
  country: d.country ?? "",
  location: d.location ?? "",
  imageUrl: d.imageUrl ?? "",
  badge: d.badge ?? "",
  rating: String(d.rating ?? ""),
  reviewCount: String(d.reviewCount ?? ""),
  duration: d.duration ?? "",
  overview: d.overview ?? "",
  highlights: d.highlights?.length ? [...d.highlights] : [""],
  price: String(d.price ?? ""),
  priceUnit: d.priceUnit || "per person",
  availableDate: d.availableDate ?? "",
  includedFacilities: d.includedFacilities?.length
    ? [...d.includedFacilities]
    : [""],
});

/* ---------- small reusable pieces ---------- */

const Field = ({
  label,
  htmlFor,
  error,
  children,
  className = "",
}: {
  label: string;
  htmlFor: string;
  error?: string;
  children: React.ReactNode;
  className?: string;
}) => (
  <div className={`space-y-1.5 ${className}`}>
    <Label htmlFor={htmlFor} className="text-sm font-medium text-slate-700">
      {label}
    </Label>
    {children}
    {error && <p className="text-xs text-red-600">{error}</p>}
  </div>
);

const SectionTitle = ({
  icon: Icon,
  children,
}: {
  icon: React.ElementType;
  children: React.ReactNode;
}) => (
  <div className="flex items-center gap-2 pt-1">
    <span className="grid h-7 w-7 place-items-center rounded-md bg-cyan-50 text-cyan-700">
      <Icon size={15} />
    </span>
    <h4 className="text-sm font-semibold tracking-tight text-slate-900">
      {children}
    </h4>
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

/* ---------- main component ---------- */

const EditDestinations = ({ destination, onUpdated }: Props) => {
  const [open, setOpen] = useState(false);
  const [form, setForm] = useState<FormState>(() => toForm(destination));
  const [errors, setErrors] = useState<
    Partial<Record<keyof FormState, string>>
  >({});
  const [saving, setSaving] = useState(false);
  const [serverError, setServerError] = useState("");
  const [imgBroken, setImgBroken] = useState(false);

  const set = <K extends keyof FormState>(key: K, value: FormState[K]) =>
    setForm((f) => ({ ...f, [key]: value }));

  const handleOpenChange = (next: boolean) => {
    if (next) {
      // Dialog khulle current data diye form reset
      setForm(toForm(destination));
      setErrors({});
      setServerError("");
      setImgBroken(false);
    }
    setOpen(next);
  };

  const validate = () => {
    const e: Partial<Record<keyof FormState, string>> = {};
    if (!form.name.trim()) e.name = "Name dite hobe";
    if (!form.country.trim()) e.country = "Country dite hobe";
    if (!form.location.trim()) e.location = "Location dite hobe";
    if (!/^https?:\/\/.+/i.test(form.imageUrl.trim()))
      e.imageUrl = "Valid image URL din (https://...)";
    const rating = Number(form.rating);
    if (form.rating === "" || Number.isNaN(rating) || rating < 0 || rating > 5)
      e.rating = "0 theke 5 er moddhe";
    const rc = Number(form.reviewCount);
    if (form.reviewCount === "" || !Number.isInteger(rc) || rc < 0)
      e.reviewCount = "Valid number din";
    if (!form.duration.trim()) e.duration = "Duration dite hobe";
    if (form.overview.trim().length < 10)
      e.overview = "Kom pokkhe 10 ta okkhor likhun";
    const price = Number(form.price);
    if (form.price === "" || Number.isNaN(price) || price <= 0)
      e.price = "Valid price din";
    if (!form.availableDate) e.availableDate = "Date select korun";
    setErrors(e);
    return Object.keys(e).length === 0;
  };

  const handleSubmit = async (ev: FormEvent) => {
    ev.preventDefault();
    setServerError("");
    if (!validate()) return;

    const payload = {
      name: form.name.trim(),
      country: form.country.trim(),
      location: form.location.trim(),
      imageUrl: form.imageUrl.trim(),
      badge: form.badge,
      rating: Number(form.rating),
      reviewCount: Number(form.reviewCount),
      duration: form.duration.trim(),
      overview: form.overview.trim(),
      highlights: form.highlights.map((s) => s.trim()).filter(Boolean),
      price: Number(form.price),
      priceUnit: form.priceUnit,
      availableDate: form.availableDate,
      includedFacilities: form.includedFacilities
        .map((s) => s.trim())
        .filter(Boolean),
    };

    try {
      setSaving(true);
      const res = await fetch(`${API_URL}/destinations/${destination._id}`, {
        method: "PATCH", // backend e PUT hole ekhane "PUT" korun
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(payload),
        cache: "no-store",
      });
      if (!res.ok) throw new Error((await res.text()) || "Update failed");

      let updatedDestination = { ...destination, ...payload };
      const responseText = await res.text();
      if (responseText) {
        try {
          const result = JSON.parse(responseText);
          const responseData = result.data ?? result.destination ?? result;
          if (responseData?._id) {
            updatedDestination = responseData;
          }
        } catch {
          // Some backends return no JSON; the submitted payload is the source of truth.
        }
      }

      setForm(toForm(updatedDestination));
      onUpdated?.(updatedDestination);
      setOpen(false);
    } catch (err) {
      setServerError(
        err instanceof Error
          ? err.message
          : "Kichu ekta bhul hoyeche, abar chesta korun.",
      );
    } finally {
      setSaving(false);
    }
  };

  const inputErr = (k: keyof FormState) =>
    errors[k] ? "border-red-400 focus-visible:ring-red-300" : "";

  return (
    <Dialog open={open} onOpenChange={handleOpenChange}>
      <DialogTrigger
        render={
          <Button
            variant="outline"
            className="h-10 gap-2 border-cyan-200 text-cyan-700 hover:bg-cyan-50 hover:text-cyan-800"
          />
        }
      >
        <Pencil size={16} />
        Edit
      </DialogTrigger>

      <DialogContent className="flex max-h-[92vh] w-[calc(100%-1.5rem)] flex-col gap-0 overflow-hidden p-0 sm:max-w-3xl">
        <DialogHeader className="space-y-1 border-b bg-gradient-to-r from-cyan-50 to-white px-5 py-4 text-left sm:px-6">
          <DialogTitle className="text-lg font-semibold tracking-tight sm:text-xl">
            Edit Destination
          </DialogTitle>
          <DialogDescription>
            <span className="font-medium text-slate-700">
              {destination.name}
            </span>{" "}
            er details update korun. Save korle database e change hoye jabe.
          </DialogDescription>
        </DialogHeader>

        <form
          onSubmit={handleSubmit}
          noValidate
          className="flex min-h-0 flex-1 flex-col"
        >
          <div className="flex-1 space-y-6 overflow-y-auto px-5 py-5 sm:px-6">
            {/* Basic */}
            <section className="space-y-4">
              <SectionTitle icon={MapPin}>Basic information</SectionTitle>
              <div className="grid gap-4 sm:grid-cols-2">
                <Field
                  label="Destination name"
                  htmlFor="name"
                  error={errors.name}
                  className="sm:col-span-2"
                >
                  <Input
                    id="name"
                    value={form.name}
                    onChange={(e) => set("name", e.target.value)}
                    className={inputErr("name")}
                  />
                </Field>
                <Field label="Country" htmlFor="country" error={errors.country}>
                  <Input
                    id="country"
                    value={form.country}
                    onChange={(e) => set("country", e.target.value)}
                    className={inputErr("country")}
                  />
                </Field>
                <Field
                  label="Location"
                  htmlFor="location"
                  error={errors.location}
                >
                  <Input
                    id="location"
                    value={form.location}
                    onChange={(e) => set("location", e.target.value)}
                    className={inputErr("location")}
                  />
                </Field>
                <Field
                  label="Overview"
                  htmlFor="overview"
                  error={errors.overview}
                  className="sm:col-span-2"
                >
                  <Textarea
                    id="overview"
                    rows={3}
                    value={form.overview}
                    onChange={(e) => set("overview", e.target.value)}
                    className={`resize-none ${inputErr("overview")}`}
                  />
                </Field>
              </div>
            </section>

            <Separator />

            {/* Image & badge */}
            <section className="space-y-4">
              <SectionTitle icon={ImageIcon}>Image & badge</SectionTitle>
              <div className="grid gap-4 sm:grid-cols-[1fr_200px]">
                <div className="space-y-4">
                  <Field
                    label="Image URL"
                    htmlFor="imageUrl"
                    error={errors.imageUrl}
                  >
                    <Input
                      id="imageUrl"
                      value={form.imageUrl}
                      onChange={(e) => {
                        set("imageUrl", e.target.value);
                        setImgBroken(false);
                      }}
                      placeholder="https://..."
                      className={inputErr("imageUrl")}
                    />
                  </Field>
                  <Field label="Badge" htmlFor="badge">
                    <Select
                      value={form.badge || "none"}
                      onValueChange={(v) =>
                        set("badge", v === "none" || v === null ? "" : v)
                      }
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
                  {form.imageUrl && !imgBroken ? (
                    <Image
                      src={form.imageUrl}
                      alt="Preview"
                      onError={() => setImgBroken(true)}
                      fill
                      unoptimized
                      sizes="(max-width: 640px) 100vw, 33vw"
                      className="object-cover"
                    />
                  ) : (
                    <div className="grid h-full min-h-[110px] place-items-center text-xs text-slate-400">
                      <span className="flex flex-col items-center gap-1">
                        <ImageIcon size={20} />
                        {imgBroken ? "Image load hoyni" : "Preview"}
                      </span>
                    </div>
                  )}
                  {form.badge && !imgBroken && (
                    <span className="absolute left-2 top-2 rounded bg-cyan-600 px-2 py-0.5 text-[11px] font-medium text-white">
                      {form.badge}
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
                <Field label="Price (USD)" htmlFor="price" error={errors.price}>
                  <div className="relative">
                    <span className="pointer-events-none absolute left-3 top-1/2 -translate-y-1/2 text-sm text-slate-500">
                      $
                    </span>
                    <Input
                      id="price"
                      type="number"
                      min={0}
                      value={form.price}
                      onChange={(e) => set("price", e.target.value)}
                      className={`pl-7 ${inputErr("price")}`}
                    />
                  </div>
                </Field>
                <Field label="Price unit" htmlFor="priceUnit">
                  <Select
                    value={form.priceUnit}
                    onValueChange={(v) => set("priceUnit", v ?? "")}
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
                <Field
                  label="Duration"
                  htmlFor="duration"
                  error={errors.duration}
                >
                  <Input
                    id="duration"
                    value={form.duration}
                    onChange={(e) => set("duration", e.target.value)}
                    placeholder="7 Days / 6 Nights"
                    className={inputErr("duration")}
                  />
                </Field>
                <Field
                  label="Rating (0-5)"
                  htmlFor="rating"
                  error={errors.rating}
                >
                  <Input
                    id="rating"
                    type="number"
                    step="0.1"
                    min={0}
                    max={5}
                    value={form.rating}
                    onChange={(e) => set("rating", e.target.value)}
                    className={inputErr("rating")}
                  />
                </Field>
                <Field
                  label="Review count"
                  htmlFor="reviewCount"
                  error={errors.reviewCount}
                >
                  <Input
                    id="reviewCount"
                    type="number"
                    min={0}
                    value={form.reviewCount}
                    onChange={(e) => set("reviewCount", e.target.value)}
                    className={inputErr("reviewCount")}
                  />
                </Field>
                <Field
                  label="Available from"
                  htmlFor="availableDate"
                  error={errors.availableDate}
                >
                  <Input
                    id="availableDate"
                    type="date"
                    value={form.availableDate}
                    onChange={(e) => set("availableDate", e.target.value)}
                    className={inputErr("availableDate")}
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
                items={form.highlights}
                placeholder="e.g. Sunset trip to Mount Batur"
                addLabel="Add highlight"
                onChange={(next) => set("highlights", next)}
              />
            </section>

            <Separator />

            {/* Facilities */}
            <section className="space-y-3">
              <SectionTitle icon={ShieldCheck}>
                Included facilities
              </SectionTitle>
              <ListEditor
                id="facility"
                items={form.includedFacilities}
                placeholder="e.g. Travel insurance included"
                addLabel="Add facility"
                onChange={(next) => set("includedFacilities", next)}
              />
            </section>

            {serverError && (
              <p
                role="alert"
                className="rounded-md border border-red-200 bg-red-50 px-3 py-2 text-sm text-red-700"
              >
                {serverError}
              </p>
            )}
          </div>

          <DialogFooter className="gap-2 border-t mb-3 bg-slate-50/70 px-5 py-3 sm:px-6">
            <Button
              type="button"
              variant="outline"
              onClick={() => setOpen(false)}
              disabled={saving}
            >
              Cancel
            </Button>
            <Button
              type="submit"
              disabled={saving}
              className="min-w-32 gap-2 bg-cyan-600 text-white hover:bg-cyan-700"
            >
              {saving && <Loader2 size={16} className="animate-spin" />}
              {saving ? "Saving..." : "Save changes"}
            </Button>
          </DialogFooter>
        </form>
      </DialogContent>
    </Dialog>
  );
};

export default EditDestinations;
