import React from 'react';
import { Flag, Heart, MessageSquareText, Plane } from 'lucide-react';

const TravelStats = ({ profile, savedDestinationsCount = 0 }) => {
  const countriesVisited = Array.isArray(profile?.countriesVisited)
    ? profile.countriesVisited.length
    : profile?.countries_visited ||
      profile?.countriesVisited ||
      profile?.preferences?.activities?.length ||
      0;

  const stats = [
    {
      label: 'Total Trips',
      value: profile?.totalTrips || profile?.total_trips || savedDestinationsCount,
      icon: Plane,
    },
    {
      label: 'Countries Visited',
      value: countriesVisited,
      icon: Flag,
    },
    {
      label: 'Reviews',
      value: profile?.reviewsCount || profile?.reviews_count || profile?.reviews?.length || 0,
      icon: MessageSquareText,
    },
    {
      label: 'Saved Places',
      value: profile?.saved_destinations_count || savedDestinationsCount,
      icon: Heart,
    },
  ];

  return (
    <section
      aria-label="Travel statistics"
      className="border-t border-b border-rule bg-paper grid sm:grid-cols-2 xl:grid-cols-4 divide-y sm:divide-y-0 sm:divide-x divide-rule"
    >
      {stats.map(({ label, value, icon: Icon }) => (
        <div key={label} className="py-6 sm:px-6 first:sm:pl-0 last:sm:pr-0">
          <div className="flex items-center gap-2 text-ink-muted editorial-label text-xs mb-2">
            {React.createElement(Icon, { className: 'h-3.5 w-3.5 text-signal', strokeWidth: 1.75 })}
            <span>{label}</span>
          </div>
          <p className="editorial-display num text-4xl text-ink">{value || 0}</p>
        </div>
      ))}
    </section>
  );
};

export default TravelStats;
