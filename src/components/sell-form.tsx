"use client";

import { useState, type FormEvent } from "react";
import { ListingCard, type ListingCardData } from "@/components/listing-card";
import { categories, type Condition } from "@/lib/mock-data";
import { CONDITION_LABELS } from "@/lib/utils";

const CONDITIONS = Object.keys(CONDITION_LABELS) as Condition[];

export function SellForm() {
  const [title, setTitle] = useState("");
  const [price, setPrice] = useState(0);
  const [condition, setCondition] = useState<Condition>(CONDITIONS[0]);
  const [categoryId, setCategoryId] = useState(categories[0].id);
  const [drafts, setDrafts] = useState<ListingCardData[]>([]);

  const preview: ListingCardData = {
    id: "preview",
    title: title || "Your item title",
    price,
    condition,
    imageUrl: null,
    featured: false,
    category: categories.find((c) => c.id === categoryId) ?? categories[0],
  };

  function handleSubmit(e: FormEvent<HTMLFormElement>) {
    e.preventDefault();
    setDrafts((prev) => [{ ...preview, id: `draft-${Date.now()}` }, ...prev]);
    setTitle("");
    setPrice(0);
  }

  return (
    <div className="grid gap-6 md:grid-cols-2">
      <form onSubmit={handleSubmit} className="space-y-3 rounded-xl border p-4">
        <input value={title} onChange={(e) => setTitle(e.target.value)} placeholder="Title" required className="w-full rounded border p-2" />
        <input type="number" min={0} value={price} onChange={(e) => setPrice(Number(e.target.value))} required className="w-full rounded border p-2" />
        <select value={categoryId} onChange={(e) => setCategoryId(e.target.value)} className="w-full rounded border p-2">
          {categories.map((c) => <option key={c.id} value={c.id}>{c.name}</option>)}
        </select>
        <select value={condition} onChange={(e) => setCondition(e.target.value as Condition)} className="w-full rounded border p-2">
          {CONDITIONS.map((c) => <option key={c} value={c}>{CONDITION_LABELS[c]}</option>)}
        </select>
        <button type="submit" className="w-full rounded bg-indigo-600 p-2 text-white">Save Draft</button>
      </form>

      <div className="space-y-4">
        <ListingCard listing={preview} />
        {drafts.map((draft) => <ListingCard key={draft.id} listing={draft} />)}
      </div>
    </div>
  );
}