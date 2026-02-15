import { NextResponse } from 'next/server';

export async function GET(request: Request) {
  const { searchParams } = new URL(request.url);
  const title = searchParams.get('title');

  if (!title) {
    return NextResponse.json({ error: 'Missing title query parameter' }, { status: 400 });
  }

  const wikiApiUrl = `https://valorant-lore.fandom.com/api.php?action=query&prop=extracts&exintro=1&explaintext=1&redirects=1&titles=${encodeURIComponent(title)}&format=json&origin=*`;

  try {
    const response = await fetch(wikiApiUrl, {
      next: { revalidate: 86400 }, // Cache for 24 hours
    });

    if (!response.ok) {
      console.error(`Failed to fetch lore from wiki: ${response.status} ${response.statusText}`);
      return NextResponse.json({ error: 'Failed to fetch lore from external source' }, { status: 502 });
    }

    const data = await response.json();
    const pages = data.query?.pages;

    let extract: string | null = null;
    if (pages) {
      const pageId = Object.keys(pages)[0];
      if (pageId && pages[pageId].extract) {
        extract = pages[pageId].extract;
      }
    }

    let trimmedExtract: string | null = null;
    if (extract) {
      if (extract.length > 600) {
        trimmedExtract = extract.substring(0, 600).trim() + '...';
      } else {
        trimmedExtract = extract;
      }
    }

    const source = `https://valorant-lore.fandom.com/wiki/${encodeURIComponent(title)}`;

    return NextResponse.json({ extract: trimmedExtract, source });
  } catch (error) {
    console.error('Error fetching agent lore:', error);
    return NextResponse.json({ error: 'Internal server error' }, { status: 502 });
  }
}
