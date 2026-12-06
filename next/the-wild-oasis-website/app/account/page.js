import Link from "next/link";
import { auth } from "../_lib/auth";
import { getBookings } from "../_lib/data-service";
import { resetDemoAction } from "../_lib/actions";

export const metadata = {
  title: "Guest area",
};

export default async function Page() {
  const session = await auth();
  const firstName = session.user.name.split(" ").at(0);
  const bookings = await getBookings(session.user.guestId);
  const nights = bookings.reduce((sum, b) => sum + (b.numNights || 0), 0);

  return (
    <div className="space-y-8">
      <h2 className="font-semibold text-2xl text-accent-400">
        Welcome, {firstName}
      </h2>

      <div className="grid grid-cols-2 gap-6 max-w-xl">
        <div className="bg-primary-900 px-6 py-5">
          <p className="text-primary-400 text-sm uppercase tracking-wider">Reservations</p>
          <p className="text-4xl font-semibold mt-1">{bookings.length}</p>
        </div>
        <div className="bg-primary-900 px-6 py-5">
          <p className="text-primary-400 text-sm uppercase tracking-wider">Nights booked</p>
          <p className="text-4xl font-semibold mt-1">{nights}</p>
        </div>
      </div>

      <p className="text-primary-300 text-lg max-w-2xl">
        {bookings.length
          ? "Manage your stays from the Reservations tab, or update your passport details in your guest profile."
          : <>No stays yet. <Link href="/cabins" className="underline text-accent-500">Pick a cabin</Link> and choose dates on the calendar.</>}
      </p>

      <form action={resetDemoAction}>
        <button className="text-sm border border-primary-700 px-4 py-2 text-primary-300 hover:bg-primary-900 transition-colors">
          Reset demo data &amp; sign out
        </button>
      </form>
    </div>
  );
}
