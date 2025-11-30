import { useMemo, useState } from "react";

interface BookingSectionProps {
  price: number;
}

const BookingSection: React.FC<BookingSectionProps> = ({ price }) => {
  const [checkIn, setCheckIn] = useState<string>("");
  const [checkOut, setCheckOut] = useState<string>("");

  const nights = useMemo(() => {
    if (!checkIn || !checkOut) return 0;
    const start = new Date(checkIn);
    const end = new Date(checkOut);
    const diff = end.getTime() - start.getTime();
    const days = diff / (1000 * 60 * 60 * 24);
    return days > 0 ? Math.round(days) : 0;
  }, [checkIn, checkOut]);

  const total = nights * price;

  return (
    <div className="bg-white border border-gray-200 p-5 rounded-2xl shadow-sm">
      <div className="flex items-baseline justify-between">
        <h3 className="text-xl font-semibold text-gray-900">
          ${price}
          <span className="text-sm font-normal text-gray-500"> / night</span>
        </h3>
        {nights > 0 && (
          <p className="text-sm text-gray-600">{nights} night(s) selected</p>
        )}
      </div>

      <div className="mt-4 grid grid-cols-2 gap-2 text-sm">
        <div>
          <label className="block text-gray-600">Check-in</label>
          <input
            type="date"
            value={checkIn}
            onChange={(e) => setCheckIn(e.target.value)}
            className="mt-1 w-full rounded-lg border border-gray-300 px-2 py-2 focus:outline-none focus:ring-2 focus:ring-gray-900 focus:border-transparent"
          />
        </div>
        <div>
          <label className="block text-gray-600">Check-out</label>
          <input
            type="date"
            value={checkOut}
            onChange={(e) => setCheckOut(e.target.value)}
            className="mt-1 w-full rounded-lg border border-gray-300 px-2 py-2 focus:outline-none focus:ring-2 focus:ring-gray-900 focus:border-transparent"
          />
        </div>
      </div>

      <div className="mt-4 border-t border-gray-200 pt-4">
        <div className="flex justify-between text-sm text-gray-700">
          <span>
            ${price} x {nights || 0} night(s)
          </span>
          <span>${total || 0}</span>
        </div>
        <p className="mt-2 text-xs text-gray-500">
          Taxes and fees will be calculated at checkout.
        </p>
      </div>

      <button
        className="mt-4 w-full rounded-lg bg-emerald-500 py-2.5 text-sm font-semibold text-white hover:bg-emerald-600 transition"
        disabled={nights === 0}
      >
        {nights === 0 ? "Select dates to reserve" : "Reserve now"}
      </button>
    </div>
  );
};

export default BookingSection;
