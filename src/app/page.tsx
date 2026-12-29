import { ListingCard } from "@/components/listing-card";
import { Counter } from "@/components/effect";
import { listings } from "@/lib/mock-data";
import { SellForm } from "@/components/sell-form";

export default function HomePage() {
 return (
 <main className="mx-auto max-w-5xl space-y-8 p-6">
 <h1 className="mb-6 text-3xl font-bold">CampusMart</h1>

 <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3">
 {listings.map((listing) => (
 <ListingCard key={listing.id} listing={listing} />
 ))}
 </div>

 <hr className="border-slate-200" />

 <SellForm />
 
 <Counter />

 </main>
 )
}