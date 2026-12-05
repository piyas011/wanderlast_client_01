import DestinationListing from "@/components/DestinationListing";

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

const DestinationPage = async () => {
  let destinations: Destination[] = [];
  let error = "";

  try {
    const res = await fetch("http://localhost:5000/destinations", {
      cache: "no-store",
    });

    if (!res.ok) {
      throw new Error("Failed to fetch destinations");
    }

    const data = await res.json();

    destinations = Array.isArray(data) ? data : data.data || [];
  } catch {
    error = "Unable to load destinations. Please try again later.";
  }

  return (
    <main className="min-h-screen bg-white">
      <DestinationListing destinations={destinations} error={error} />
    </main>
  );
};

export default DestinationPage;
