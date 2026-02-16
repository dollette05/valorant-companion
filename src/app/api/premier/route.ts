import { NextRequest, NextResponse } from 'next/server';
import * as cheerio from 'cheerio';

interface MatchData {
  title: string;
  teams: string;
  time: string;
  href: string;
  score?: string; // Only for results
}

interface PremierData {
  updatedAt: string;
  upcoming: MatchData[];
  results: MatchData[];
}

const VLR_BASE_URL = 'https://www.vlr.gg';
const PREMIER_MATCHES_URL = `${VLR_BASE_URL}/matches`; // This might need adjustment

// In-memory cache
let premierCache: PremierData | null = null;
let lastCacheUpdateTime: number = 0;
const CACHE_MAX_AGE_MS = 5 * 60 * 1000; // 5 minutes

export async function GET(req: NextRequest) {
  // Check cache
  if (premierCache && (Date.now() - lastCacheUpdateTime < CACHE_MAX_AGE_MS)) {
    console.log('Serving Premier data from cache');
    return NextResponse.json(premierCache);
  }

  try {
    const response = await fetch(PREMIER_MATCHES_URL, {
      headers: {
        'User-Agent': 'ValorantCompanionApp/1.0 (https://your-app-url.com)', // Replace with actual app URL
      },
      // Consider a timeout for the fetch request
      signal: AbortSignal.timeout(10000) // 10 second timeout
    });

    if (!response.ok) {
      throw new Error(`Failed to fetch VLR.gg data: ${response.statusText}`);
    }

    const html = await response.text();
    const $ = cheerio.load(html);

    const upcoming: MatchData[] = [];
    const results: MatchData[] = [];

    // Select all match items. The search results suggest 'a.match-item' as the container.
    // However, VLR.gg's /matches page often uses 'a.match-item' as the wrapper, which we can extract the href from.
    // The inner content is often in divs.
    $('a.match-item').each((i, el) => {
      const matchLink = VLR_BASE_URL + $(el).attr('href');
      const eventName = $(el).find('.match-item-event-name').text().trim(); // Example
      const matchTime = $(el).find('.match-item-time').text().trim(); // Example

      // If eventName is not found or doesn't contain Premier, look for alternatives
      let isPremier = false;
      const eventElement = $(el).find('.match-item-event'); // Another common selector
      if (eventElement.length > 0) {
        if (eventElement.text().includes('Premier')) {
          isPremier = true;
        }
      } else {
        // Fallback: Check if the whole match-item text contains "Premier" if event specific tags are missing
        if ($(el).text().includes('Premier')) {
          isPremier = true;
        }
      }


      if (!isPremier) {
        return; // Skip if not a Premier match
      }

      const team1Name = $(el).find('.match-item-vs-team-name.mod-1').text().trim(); // Team 1
      const team2Name = $(el).find('.match-item-vs-team-name.mod-2').text().trim(); // Team 2
      const teamsString = `${team1Name} vs ${team2Name}`;

      const score1 = $(el).find('.match-item-vs-score.mod-1').text().trim(); // Score 1
      const score2 = $(el).find('.match-item-vs-score.mod-2').text().trim(); // Score 2
      const scoreString = score1 && score2 ? `${score1} : ${score2}` : '';

      const matchStatus = $(el).find('.ml-item-eta').text().trim(); // Status like "Completed", "Upcoming"

      // A simple title, can be improved
      const title = `${teamsString} - ${eventName || 'Premier Match'}`;

      const matchData: MatchData = {
        title: title,
        teams: teamsString,
        time: matchTime || matchStatus, // Use status if time isn't readily available
        href: matchLink || '#',
      };

      if (matchStatus.toLowerCase() === 'completed' && scoreString) {
        results.push({ ...matchData, score: scoreString });
      } else if (matchStatus.toLowerCase() === 'upcoming') {
        upcoming.push(matchData);
      } else {
        // Handle live matches or other statuses, for now, we'll put them in upcoming
        upcoming.push(matchData);
      }
    });
    // End example scraping

    const newPremierData: PremierData = {
      updatedAt: new Date().toISOString(),
      upcoming,
      results,
    };

    premierCache = newPremierData;
    lastCacheUpdateTime = Date.now();

    return NextResponse.json(newPremierData);

  } catch (error: any) {
    console.error('Error fetching/scraping VLR.gg Premier data:', error);
    // Fallback data: return cached data if available, or an empty response
    if (premierCache) {
      console.log('Returning stale cache due to error.');
      return NextResponse.json(premierCache);
    }
    return NextResponse.json(
      {
        updatedAt: new Date().toISOString(),
        upcoming: [],
        results: [],
        error: 'Failed to fetch Premier data',
      },
      { status: 500 }
    );
  }
}