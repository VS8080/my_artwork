import { artworks } from "../../artworks";

// GET /api/artworks?category=digital
export async function GET(request: Request) {
    const category = new URL(request.url).searchParams.get("category");
    const results = category
        ? artworks.filter((art) => art.category === category)
        : artworks;
    return Response.json(results);
}