import React, { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import { getAiRecommendations, getSavedDestinations } from '@/api.jsx';
import { toast } from 'sonner';
import { Sparkles, MapPin } from 'lucide-react';
import DestinationCard from '@/components/DestinationCard.jsx';
import MapPlaceholder from '@/components/MapPlaceholder.jsx';
import ActionButton from '@/components/ActionButton.jsx';

const Recommendations = () => {
  const navigate = useNavigate();
  const [aiRecommendations, setAiRecommendations] = useState([]);
  const [additionalRecommendations, setAdditionalRecommendations] = useState([]);
  const [fromCache, setFromCache] = useState(false);
  const [savedIds, setSavedIds] = useState(new Set());
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  useEffect(() => {
    const fetchRecommendations = async () => {
      try {
        const [data, savedData] = await Promise.all([
          getAiRecommendations(),
          getSavedDestinations().catch(() => ({ data: [] })),
        ]);
        setAiRecommendations(data.aiRecommendations || []);
        setAdditionalRecommendations(data.additionalRecommendations || []);
        setFromCache(data.fromCache || false);
        const ids = new Set(
          (Array.isArray(savedData?.data) ? savedData.data : []).map((d) => d._id || d.id)
        );
        setSavedIds(ids);
      } catch (err) {
        console.error('Error fetching recommendations:', err);
        if (err.response?.status === 400) {
          toast.error('Please complete the survey first to get recommendations.');
          navigate('/survey', { replace: true });
          return;
        } else {
          setError('Failed to load recommendations. Please try again.');
          toast.error(err.response?.data?.message || 'Failed to load recommendations');
        }
      } finally {
        setLoading(false);
      }
    };

    fetchRecommendations();
  }, [navigate]);

  if (loading) {
    return (
      <div
        data-testid="recommendations-loading"
        className="min-h-[calc(100dvh-73px)] flex items-center justify-center bg-paper px-4"
      >
        <div className="text-center">
          <Sparkles className="w-8 h-8 text-signal mx-auto mb-4" strokeWidth={1.75} />
          <p className="editorial-label text-ink-muted text-sm">
            Generating your personalised recommendations…
          </p>
        </div>
      </div>
    );
  }

  if (error) {
    return (
      <div
        data-testid="recommendations-error"
        className="min-h-[calc(100dvh-73px)] flex items-center justify-center px-6 bg-paper"
      >
        <div className="max-w-md text-center bg-paper-2 border-t-4 border-ink p-8">
          <p className="text-ink-2 mb-6">{error}</p>
          <ActionButton to="/survey">Take Survey</ActionButton>
        </div>
      </div>
    );
  }

  const allDestinations = [...aiRecommendations, ...additionalRecommendations];

  return (
    <div data-testid="recommendations-page" className="min-h-[calc(100dvh-73px)] py-14 md:py-20 bg-paper">
      <div className="container">
        <div className="editorial-opens grid gap-6 md:grid-cols-12 items-end mb-14">
          <div className="md:col-span-8">
            <h1 className="editorial-display text-ink mb-4">
              Recommended Destinations
            </h1>
            <p className="editorial-standfirst text-ink-2 text-lg max-w-2xl">
              Based on your preferences, we’ve curated these destinations for your next trip.
            </p>
          </div>
          <div className="md:col-span-4 md:text-right">
            <ActionButton to="/survey" variant="secondary" size="sm">
              Update preferences
            </ActionButton>
          </div>
        </div>

        {/* Map Section */}
        <section className="mb-16">
          <div className="flex items-center gap-2 mb-4">
            <MapPin className="w-5 h-5 text-signal" strokeWidth={1.75} />
            <h2 className="editorial-display text-2xl text-ink">Map View</h2>
          </div>
          <MapPlaceholder destinations={allDestinations} />
        </section>

        {/* AI Recommendations */}
        <section className="mb-16">
          <div className="editorial-opens flex flex-wrap items-center gap-3 mb-8">
            <Sparkles className="w-5 h-5 text-signal" strokeWidth={1.75} />
            <h2 className="editorial-display text-3xl text-ink">AI Recommended</h2>
            {fromCache && (
              <span className="editorial-tag text-xs px-2.5 py-0.5">
                Cached result
              </span>
            )}
          </div>

          {aiRecommendations.length === 0 ? (
            <div className="editorial-well p-10 text-center border border-dashed border-rule-2">
              <p className="text-ink-2 mb-4">
                No AI recommendations matched yet. Try adjusting your survey preferences.
              </p>
              <ActionButton to="/survey" variant="secondary" size="sm">
                Retake survey
              </ActionButton>
            </div>
          ) : (
            <div
              data-testid="ai-recommendations-grid"
              className="grid md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-8"
            >
              {aiRecommendations.map((destination) => (
                <DestinationCard
                  key={destination._id || destination.id}
                  destination={destination}
                  showSaveButton={true}
                  isSaved={savedIds.has(destination._id || destination.id)}
                  isAiRecommended={true}
                />
              ))}
            </div>
          )}
        </section>
      </div>

      {/* Additional Recommendations */}
      <section className="editorial-well py-16 md:py-20">
        <div className="container">
          <h2 className="editorial-display text-3xl text-ink mb-8">
            More Destinations For You
          </h2>
          {additionalRecommendations.length === 0 ? (
            <p className="text-ink-2 py-10 text-center border border-dashed border-rule-2 bg-paper">
              No additional matching destinations found.
            </p>
          ) : (
            <div
              data-testid="additional-recommendations-grid"
              className="grid md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-8"
            >
              {additionalRecommendations.map((destination) => (
                <DestinationCard
                  key={destination._id || destination.id}
                  destination={destination}
                  showSaveButton={true}
                  isSaved={savedIds.has(destination._id || destination.id)}
                  isAiRecommended={false}
                />
              ))}
            </div>
          )}
        </div>
      </section>
    </div>
  );
};

export default Recommendations;
