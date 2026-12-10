import { Metadata } from "next";
import { getPublicCollections } from "@/lib/collections";
import { CollectionsList } from "@/components/collections/CollectionsList";

export const metadata: Metadata = {
  title: "Kuratierte Listen entdecken - Nerdiction",
  description:
    "Thematisch kuratierte Listen: beste Spiele, Hidden Gems, Koop-Titel. Von der Community zusammengestellt.",
  openGraph: {
    title: "Kuratierte Listen entdecken - Nerdiction",
    description:
      "Thematisch kuratierte Listen: beste Spiele, Hidden Gems, Koop-Titel.",
    type: "website",
  },
};

type SortOption = "updated" | "created" | "itemCount" | "popular" | "popularity";

interface Props {
  searchParams: Promise<{
    q?: string;
    sort?: SortOption;
    cursor?: string;
  }>;
}

export default async function ListenPage({ searchParams }: Props) {
  const params = await searchParams;
  const { collections, nextCursor } = await getPublicCollections({
    q: params.q,
    sort: (params.sort as SortOption) || "updated",
    cursor: params.cursor,
    limit: 20,
  });

  return (
    <div className="max-w-7xl mx-auto px-4 py-8">
      <header className="mb-8">
        <h1 className="font-serif text-3xl md:text-4xl font-semibold tracking-tight">
          Kuratierte Listen entdecken
        </h1>
        <p className="mt-2 text-muted-foreground">
          Von der Community zusammengestellte Sammlungen: beste Spiele, Hidden Gems, Koop-Titel.
        </p>
      </header>

      <CollectionsList
        initialCollections={collections}
        initialCursor={nextCursor}
        searchQuery={params.q}
        sort={params.sort as SortOption}
      />
    </div>
  );
}