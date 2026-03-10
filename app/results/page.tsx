'use client';

import { useEffect, useState } from 'react';
import { useRouter } from 'next/navigation';
import { StartupIdea, GenerateResponse } from '@/types';
import Link from 'next/link';

export default function ResultsPage() {
  const [results, setResults] = useState<GenerateResponse | null>(null);
  const router = useRouter();

  useEffect(() => {
    const data = sessionStorage.getItem('ideaminer-results');
    if (!data) {
      router.push('/');
      return;
    }
    setResults(JSON.parse(data));
  }, [router]);

  if (!results) {
    return (
      <div className="min-h-screen bg-gradient-to-br from-blue-50 via-white to-purple-50 flex items-center justify-center">
        <div className="text-center">
          <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-blue-600 mx-auto mb-4"></div>
          <p className="text-gray-600">Loading results...</p>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-50 via-white to-purple-50">
      <div className="container mx-auto px-4 py-16">
        <div className="max-w-6xl mx-auto">
          {/* Header */}
          <div className="text-center mb-12">
            <Link 
              href="/"
              className="inline-block text-blue-600 hover:text-blue-700 mb-4"
            >
              ← Back to Home
            </Link>
            <h1 className="text-4xl font-bold text-gray-900 mb-2">
              💡 Your Startup Ideas
            </h1>
            <p className="text-xl text-gray-600">
              For the <span className="font-semibold text-blue-600">{results.niche}</span> market
            </p>
          </div>

          {/* Ideas Grid */}
          <div className="grid md:grid-cols-3 gap-6 mb-12">
            {results.ideas.map((idea: StartupIdea, index: number) => (
              <div
                key={idea.id}
                className="bg-white rounded-xl shadow-lg p-6 hover:shadow-xl transition-shadow"
              >
                <div className="mb-4">
                  <div className="text-sm text-blue-600 font-semibold mb-2">
                    Idea #{index + 1}
                  </div>
                  <h2 className="text-2xl font-bold text-gray-900 mb-2">
                    {idea.name}
                  </h2>
                  <p className="text-gray-600 italic mb-4">
                    {idea.tagline}
                  </p>
                  <p className="text-gray-700 text-sm mb-4">
                    {idea.description}
                  </p>
                </div>

                <div className="mb-4">
                  <h3 className="font-semibold text-gray-900 mb-2 text-sm">
                    Key Features:
                  </h3>
                  <ul className="space-y-1">
                    {idea.features.slice(0, 3).map((feature, i) => (
                      <li key={i} className="text-sm text-gray-600 flex items-start">
                        <span className="text-green-500 mr-2">✓</span>
                        <span>{feature}</span>
                      </li>
                    ))}
                  </ul>
                </div>

                <Link
                  href={`/preview/${idea.id}`}
                  onClick={() => {
                    sessionStorage.setItem(`idea-${idea.id}`, JSON.stringify(idea));
                  }}
                  className="block w-full bg-gradient-to-r from-blue-600 to-purple-600 text-white text-center font-semibold py-3 px-4 rounded-lg hover:from-blue-700 hover:to-purple-700 transition-all duration-200"
                >
                  View Landing Page →
                </Link>
              </div>
            ))}
          </div>

          {/* Pain Points Section */}
          <div className="bg-white rounded-xl shadow-lg p-8 mb-8">
            <h2 className="text-2xl font-bold text-gray-900 mb-4">
              📊 Market Pain Points Identified
            </h2>
            <div className="grid md:grid-cols-2 gap-4">
              {results.ideas[0]?.painPoints.map((pain, index) => (
                <div key={index} className="flex items-start p-4 bg-gray-50 rounded-lg">
                  <span className="text-red-500 mr-3 text-xl">⚠️</span>
                  <p className="text-gray-700">{pain}</p>
                </div>
              ))}
            </div>
          </div>

          {/* CTA */}
          <div className="text-center bg-gradient-to-r from-blue-600 to-purple-600 rounded-xl shadow-lg p-8 text-white">
            <h2 className="text-2xl font-bold mb-2">
              Ready to Build Your Startup?
            </h2>
            <p className="mb-6">
              Choose an idea above and join the waitlist to get early access
            </p>
            <Link
              href="/"
              className="inline-block bg-white text-blue-600 font-semibold py-3 px-8 rounded-lg hover:bg-gray-100 transition-colors"
            >
              Generate More Ideas
            </Link>
          </div>
        </div>
      </div>
    </div>
  );
}
