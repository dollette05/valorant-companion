import 'server-only';

interface ValorantWebsiteArticle {
  title: string;
  url: string;
  date: string; // ISO 8601 string
  category: string;
  externalLink: string | null;
  // Other properties might exist but are not needed for this task
}

interface ValorantWebsiteResponse {
  status: number;
  data: ValorantWebsiteArticle[];
}

export async function getLatestValorantPatchNotes(): Promise<{ title: string; url: string; date: string }[]> {
  const HENRIKDEV_API_KEY = process.env.HENRIKDEV_API_KEY;

  if (!HENRIKDEV_API_KEY) {
    console.error("HENRIKDEV_API_KEY is not set. Cannot fetch Valorant news.");
    return [];
  }

  try {
    const response = await fetch('https://api.henrikdev.xyz/valorant/v1/website/en-us', {
      headers: {
        Authorization: HENRIKDEV_API_KEY,
      },
      next: { revalidate: 3600 }, // Revalidate every hour
    });

    if (!response.ok) {
      console.error(`Failed to fetch Valorant news: ${response.status} ${response.statusText}`);
      return [];
    }

    const data: ValorantWebsiteResponse = await response.json();

    const patchNotes = data.data.filter(article =>
      article.title.toLowerCase().includes('patch notes') ||
      article.category.toLowerCase().includes('patch notes')
    );

    // Sort by date to ensure the latest are picked, assuming date is sortable string
    patchNotes.sort((a, b) => new Date(b.date).getTime() - new Date(a.date).getTime());

    return patchNotes.slice(0, 3).map(article => ({
      title: article.title,
      url: article.url || article.externalLink || '#', // Use externalLink if url is empty
      date: new Date(article.date).toLocaleDateString('en-US', {
        year: 'numeric',
        month: 'long',
        day: 'numeric',
      }),
    }));
  } catch (error) {
    console.error("Error fetching Valorant news:", error);
    return [];
  }
}
