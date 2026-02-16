'use client';

import { useState, useEffect } from 'react';
import Link from 'next/link';
import { Button } from '@/components/ui/button'; // Assuming Button component

interface MatchData {
  title: string;
  teams: string;
  time: string;
  href: string;
  score?: string;
}

interface PremierData {
  updatedAt: string;
  upcoming: MatchData[];
  results: MatchData[];
  error?: string; // For API route errors
}

export default function PremierMode() {
  const [premierData, setPremierData] = useState<PremierData | null>(null);
  const [isLoading, setIsLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    const fetchPremierData = async () => {
      try {
        const response = await fetch('/api/premier');
        if (!response.ok) {
          const errorData = await response.json();
          throw new Error(errorData.error || 'Failed to fetch Premier data');
        }
        const data: PremierData = await response.json();
        setPremierData(data);
      } catch (err: any) {
        setError(err.message);
      } finally {
        setIsLoading(false);
      }
    };

    fetchPremierData();
  }, []);

  if (isLoading) {
    return (
      <section className="my-16 bg-gray-800 rounded-lg shadow-lg p-8 text-white text-center">
        <h2 className="text-4xl font-bold mb-8">Premier Mode</h2>
        <p>Loading Premier data...</p>
      </section>
    );
  }

  if (error) {
    return (
      <section className="my-16 bg-gray-800 rounded-lg shadow-lg p-8 text-white text-center">
        <h2 className="text-4xl font-bold mb-8">Premier Mode</h2>
        <p className="text-red-500">Error: {error}</p>
        <p>Please try again later or check your network connection.</p>
      </section>
    );
  }

  return (
    <section className="my-16 bg-gray-800 rounded-lg shadow-lg p-8 text-white">
      <h2 className="text-4xl font-bold text-center mb-8">Premier Mode</h2>
      
      {premierData?.upcoming && premierData.upcoming.length > 0 && (
        <div className="mb-10">
          <h3 className="text-2xl font-semibold mb-4 text-red-500">Upcoming Matches</h3>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {premierData.upcoming.map((match, index) => (
              <div key={index} className="bg-gray-900 rounded-lg p-4 flex flex-col justify-between border border-gray-700">
                <div>
                  <p className="text-lg font-bold mb-1">{match.title}</p>
                  <p className="text-gray-300 mb-2">{match.teams}</p>
                  <p className="text-gray-400 text-sm">Time: {match.time}</p>
                </div>
                <Link href={match.href} target="_blank" rel="noopener noreferrer">
                  <Button variant="outline" className="mt-4 w-full bg-red-700 hover:bg-red-800 text-white border-red-700">
                    View Details
                  </Button>
                </Link>
              </div>
            ))}
          </div>
        </div>
      )}

      {premierData?.results && premierData.results.length > 0 && (
        <div>
          <h3 className="text-2xl font-semibold mb-4 text-red-500">Latest Results</h3>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {premierData.results.map((match, index) => (
              <div key={index} className="bg-gray-900 rounded-lg p-4 flex flex-col justify-between border border-gray-700">
                <div>
                  <p className="text-lg font-bold mb-1">{match.title}</p>
                  <p className="text-gray-300">{match.teams}</p>
                  <p className="text-red-400 font-bold text-xl my-2">Score: {match.score}</p>
                  <p className="text-gray-400 text-sm">Time: {match.time}</p>
                </div>
                <Link href={match.href} target="_blank" rel="noopener noreferrer">
                  <Button variant="outline" className="mt-4 w-full bg-red-700 hover:bg-red-800 text-white border-red-700">
                    View Match
                  </Button>
                </Link>
              </div>
            ))}
          </div>
        </div>
      )}

      {(!premierData?.upcoming || premierData.upcoming.length === 0) &&
       (!premierData?.results || premierData.results.length === 0) && (
        <p className="text-center text-gray-400 text-lg">No Premier match data available.</p>
      )}

      <p className="text-right text-gray-500 text-sm mt-8">Last Updated: {premierData?.updatedAt ? new Date(premierData.updatedAt).toLocaleString() : 'N/A'}</p>
    </section>
  );
}