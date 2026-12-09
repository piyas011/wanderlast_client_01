import { ArrowUpRight, CalendarDays, Check } from "lucide-react";
import { Button } from "./ui/button";
import { authClient } from "@/lib/auth-client";
import { useRouter } from "next/navigation";
import { apiUrl } from "@/lib/api";

type BookingDestination = {
  price: number;
  priceUnit: string;
  availableDate?: string;
  includedFacilities?: string[];
};

const BookingCard = ({
  destination,
  selectedDate,
  bookingMessage,
  //   onSelectedDateChange,
  setSelectedDate,
  setBookingMessage,
  //   onBook,
  formatDate,
}: {
  destination: BookingDestination;
  selectedDate: string;
  bookingMessage: string;
  //   onSelectedDateChange: (date: string) => void;
  setSelectedDate: (date: string) => void;
  setBookingMessage: (message: string) => void;
  //     onBook: () => void;
  formatDate: (date: string | undefined) => string;
}) => {
  const router = useRouter();
  const { data: session } = authClient.useSession();
  const userData = session?.user;

  const handleBooking = async () => {
    const bookingData = {
      userId: userData?.id,
      userName: userData?.name,
      userEmail: userData?.email,
      destination: destination,
    };

    const res = await fetch(apiUrl("booking"), {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
      },
      body: JSON.stringify(bookingData),
    });

    const result = await res.json();
    if (result.acknowledged) {
      alert("Booking successful!");
      router.push("/my-bookings");
    }
  };

  return (
    <aside className="h-fit lg:sticky lg:top-24">
      <div className="border border-gray-200 bg-white p-5 shadow-sm sm:p-7">
        {/* Price */}
        <p className="text-sm text-gray-500">Starting from</p>

        <div className="mt-1 flex flex-wrap items-baseline gap-2">
          <h2 className="text-3xl font-semibold tracking-tight text-cyan-700">
            ${destination.price.toLocaleString("en-US")}
          </h2>

          <span className="text-sm text-gray-500">
            / {destination.priceUnit}
          </span>
        </div>

        <div className="my-6 border-t border-gray-100" />

        {/* Available Date */}
        <div>
          <label
            htmlFor="booking-date"
            className="mb-2 block text-sm font-medium text-gray-800"
          >
            Available Date
          </label>

          <div className="relative">
            <CalendarDays
              size={18}
              className="pointer-events-none absolute left-3 top-1/2 -translate-y-1/2 text-gray-500"
            />

            <input
              id="booking-date"
              type="date"
              min={destination.availableDate || undefined}
              value={selectedDate}
              onChange={(event) => {
                setSelectedDate(event.target.value);
                setBookingMessage("");
              }}
              className="h-12 w-full border border-gray-200 bg-white pl-10 pr-3 text-sm text-gray-700 outline-none transition focus:border-cyan-600 focus:ring-1 focus:ring-cyan-600"
            />
          </div>

          <p className="mt-2 text-xs text-gray-500">
            First available: {formatDate(destination.availableDate)}
          </p>
        </div>

        {/* Book Now */}
        <Button
          type="button"
          onClick={handleBooking}
          disabled={!selectedDate}
          className="mt-6 flex min-h-12 w-full items-center justify-center gap-2 bg-cyan-600 px-5 text-sm font-semibold text-white transition hover:bg-cyan-700 disabled:cursor-not-allowed disabled:opacity-50 cursor-pointer"
        >
          BOOK NOW
          <ArrowUpRight size={18} />
        </Button>

        {bookingMessage && (
          <p role="status" className="mt-3 text-xs leading-5 text-amber-700">
            {bookingMessage}
          </p>
        )}

        {/* Included Facilities in Booking Card */}
        <div className="mt-6 space-y-3 border-t border-gray-100 pt-5">
          {destination.includedFacilities?.map(
            (item: string, index: number) => (
              <div
                key={`${index}-${item}`}
                className="flex items-start gap-2.5"
              >
                <Check size={16} className="mt-0.5 shrink-0 text-emerald-600" />

                <p className="text-sm leading-5 text-gray-600">{item}</p>
              </div>
            ),
          )}
        </div>
      </div>
    </aside>
  );
};

export default BookingCard;
