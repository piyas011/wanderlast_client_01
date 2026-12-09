import Image from "next/image";
import { Suspense } from "react";
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Star, MapPin, CalendarDays } from "lucide-react";
import { auth } from "@/lib/auth";
import { headers } from "next/headers";
import Link from "next/link";
import DeleteBookingDestination from "@/components/DeleteBookingDestination";
import { apiUrl } from "@/lib/api";

interface Destination {
  _id: string;
  name: string;
  country: string;
  location: string;
  imageUrl: string;
  badge: string;
  rating: number;
  duration: string;
  price: number;
  priceUnit: string;
  availableDate: string;
}

interface Booking {
  _id: string;
  destination: Destination;
}

const MyBookingsContent = async () => {
  const requestHeaders = await headers();
  const [session, tokenData] = await Promise.all([
    auth.api.getSession({ headers: requestHeaders }),
    auth.api.getToken({ headers: requestHeaders }),
  ]);
  const userId = session?.user.id;

  const res = await fetch(apiUrl(`bookings/${userId}`), {
    cache: "no-store",
    headers: { Authorization: `Bearer ${tokenData.token}` },
  });

  if (!res.ok) {
    throw new Error("Failed to fetch bookings");
  }

  const userBookingData: Booking[] = await res.json();

  return (
    <div className="container mx-auto px-4 py-10 mt-10">
      <div className="mb-8">
        <h1 className="text-3xl font-bold">My Bookings</h1>
        <p className="mt-2 text-sm text-gray-500">
          Manage your booked travel destinations.
        </p>
      </div>

      {userBookingData.length === 0 ? (
        <div className="rounded-xl border p-10 text-center">
          <h2 className="text-xl font-semibold">No bookings found!</h2>
          <p className="mt-2 text-gray-500">
            You haven&apos;t booked any destinations yet.
          </p>
        </div>
      ) : (
        <div className="grid gap-5 md:grid-cols-2 lg:grid-cols-3">
          {userBookingData.map((booking) => {
            const destination = booking.destination;

            return (
              <Card key={booking._id} className="overflow-hidden">
                <div className="relative h-52 w-full">
                  <Image
                    src={destination.imageUrl}
                    alt={destination.name}
                    fill
                    className="object-cover"
                    unoptimized
                  />

                  <Badge className="absolute left-3 top-3">
                    {destination.badge}
                  </Badge>
                </div>

                <CardContent className="space-y-4 p-5">
                  <div>
                    <h2 className="text-xl font-bold">{destination.name}</h2>

                    <p className="mt-1 flex items-center gap-1 text-sm text-gray-500">
                      <MapPin size={15} />
                      {destination.location}, {destination.country}
                    </p>
                  </div>

                  <div className="flex items-center justify-between text-sm">
                    <span className="flex items-center gap-1">
                      <Star
                        size={16}
                        className="fill-yellow-400 text-yellow-400"
                      />
                      {destination.rating}
                    </span>

                    <span className="text-gray-500">
                      {destination.duration}
                    </span>
                  </div>

                  <div className="flex items-center gap-2 text-sm text-gray-500">
                    <CalendarDays size={16} />
                    Available: {destination.availableDate}
                  </div>

                  <div className="flex items-center justify-between border-t pt-4">
                    <div>
                      <p className="text-2xl font-bold text-cyan-600">
                        ${destination.price}
                      </p>
                      <p className="text-xs text-gray-500">
                        {destination.priceUnit}
                      </p>
                    </div>
                    <div>
                      <Link
                        className="mr-2  "
                        href={`/destinations/${destination._id}`}
                      >
                        <Button variant="ghost" size="sm">
                          View Details
                        </Button>
                      </Link>
                      <DeleteBookingDestination id={destination._id} />
                    </div>
                  </div>
                </CardContent>
              </Card>
            );
          })}
        </div>
      )}
    </div>
  );
};

const MyBookingsLoading = () => (
  <div className="container mx-auto mt-10 px-4 py-10" role="status">
    <div className="mb-8">
      <h1 className="text-3xl font-bold">My Bookings</h1>
      <p className="mt-2 text-sm text-gray-500">Loading your bookings...</p>
    </div>
    <div className="grid gap-5 md:grid-cols-2 lg:grid-cols-3">
      {[1, 2, 3].map((item) => (
        <div key={item} className="animate-pulse overflow-hidden rounded-xl border">
          <div className="h-52 bg-gray-200" />
          <div className="space-y-4 p-5">
            <div className="h-6 w-2/3 rounded bg-gray-200" />
            <div className="h-4 w-1/2 rounded bg-gray-200" />
            <div className="h-4 w-3/4 rounded bg-gray-200" />
            <div className="h-10 rounded bg-gray-200" />
          </div>
        </div>
      ))}
    </div>
  </div>
);

const MyBookingPage = () => (
  <Suspense fallback={<MyBookingsLoading />}>
    <MyBookingsContent />
  </Suspense>
);

export default MyBookingPage;
