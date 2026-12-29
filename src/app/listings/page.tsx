import { ListingCard } from "@/components/listing-card";
import { listings } from "@/lib/mock-data";

export default function ListingsPage() {
  return (
    <section className="space-y-6">
      <h1 className="text-2xl font-bold">Browse Listings</h1>

      <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3">
        {listings.map((listing) => (
          <ListingCard key={listing.id} listing={listing} />
        ))}
      </div>
    </section>
  );
}