import { NextRequest, NextResponse } from "next/server";
import { curatedGifs, GifItem } from "@/data/gifs";

export async function GET(request: NextRequest) {
  const query = request.nextUrl.searchParams.get("q")?.trim().toLowerCase() || "";
  const category = request.nextUrl.searchParams.get("category")?.trim().toLowerCase() || "";

  let results: GifItem[] = curatedGifs.filter((gif) => {
    const matchesQuery =
      !query ||
      gif.title.toLowerCase().includes(query) ||
      gif.category.toLowerCase().includes(query);
    const matchesCategory = !category || category === "all" || gif.category === category;
    return matchesQuery && matchesCategory;
  });

  // Optional GIPHY integration if GIPHY_API_KEY is configured
  if (query && process.env.GIPHY_API_KEY) {
    try {
      const giphyRes = await fetch(
        `https://api.giphy.com/v1/gifs/search?api_key=${process.env.GIPHY_API_KEY}&q=${encodeURIComponent(
          query
        )}&limit=12&rating=g`
      );
      if (giphyRes.ok) {
        const giphyJson = await giphyRes.json();
        const remoteGifs: GifItem[] = (giphyJson.data || []).map(
          (item: { id: string; title: string; images?: { fixed_height?: { url: string } } }) => ({
            id: `giphy-${item.id}`,
            title: item.title || query,
            category: "coding",
            url: item.images?.fixed_height?.url || "",
          })
        ).filter((g: GifItem) => Boolean(g.url));
        results = [...remoteGifs, ...results];
      }
    } catch {
      // Fallback gracefully to curatedGifs
    }
  }

  return NextResponse.json({ gifs: results });
}
