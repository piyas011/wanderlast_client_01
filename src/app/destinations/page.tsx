import { Suspense } from "react";
import { headers } from "next/headers";
import { auth } from "@/lib/auth";
import DestinationListing from "@/components/DestinationListing";
import { apiUrl } from "@/lib/api";

export type Destination = {
  _id: string;
  name: string;
  country: string;
  location: string;
  imageUrl: string;
  badge?: string;
  rating: number;
  reviewCount: number;
  duration: string;
  overview?: string;
  price: number;
  priceUnit: string;
};

const DestinationsData = async () => {
  let destinations: Destination[] = [];
  let error = "";

  try {
    const { token } = await auth.api.getToken({ headers: await headers() });
    const res = await fetch(apiUrl("destinations"), {
      cache: "no-store",
      headers: { Authorization: `Bearer ${token}` },
    });

    if (!res.ok) {
      const responseBody = await res.text();
      throw new Error(
        responseBody || `Failed to fetch destinations (${res.status} ${res.statusText})`,
      );
    }

    const data = await res.json();

    const result = Array.isArray(data)
      ? data
      : data.data ?? data.destinations ?? [];
    destinations = Array.isArray(result) ? result : [];
  } catch (err) {
    error = err instanceof Error ? err.message : "Unable to load destinations.";
  }

  return <DestinationListing destinations={destinations} error={error} />;
};

const DestinationPage = () => {
  return (
    <main className="min-h-screen bg-white">
      <Suspense
        fallback={
          <p className="mx-auto max-w-360 px-5 py-12 text-sm text-gray-500 sm:px-8 lg:px-12">
            Loading destinations...
          </p>
        }
      >
        <DestinationsData />
      </Suspense>
    </main>
  );
};

export default DestinationPage;
