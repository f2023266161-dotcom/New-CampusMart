import Link from "next/link";
import { type Listing } from "../lib/mock-data";
import { CONDITION_LABELS, formatPrice } from "../lib/utils";

export type ListingCardData = Pick<
  Listing,
  "id" | "title" | "price" | "condition" | "imageUrl" | "featured" | "category"
>;

type ListingCardProps = {
  listing: ListingCardData;
};

export function ListingCard({ listing }: ListingCardProps) {
  return (
    <article className="rounded-xl border border-slate-200 p-4 shadow-sm">
      {listing.featured && (
        <span className="rounded-full bg-amber-300 px-2 py-0.5 text-xs font-semibold">
          Featured
        </span>
      )}
    <h3 className="mt-2 font-semibold">
      <Link href={`/listings/${listing.id}`} className="hover:underline">
          {listing.title}
      </Link>
    </h3>
      <p className="text-lg font-bold text-indigo-600">
        {formatPrice(listing.price)}
      </p>
      <p className="text-sm text-slate-500">
        {listing.category.name} · {CONDITION_LABELS[listing.condition]}
      </p>
    </article>
  );
}