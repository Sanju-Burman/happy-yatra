import React, { useState, useEffect } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import { getDestination, saveDestination, unsaveDestination, getSavedDestinations } from '@/api.jsx';
import { toast } from 'sonner';
import { MapPin, Heart, ArrowLeft, Tag, Sparkles } from 'lucide-react';
import MapPlaceholder from '@/components/MapPlaceholder.jsx';

const DestinationDetail = () => {
  const { id } = useParams();
  const navigate = useNavigate();
  const [destination, setDestination] = useState(null);
  const [loading, setLoading] = useState(true);
  const [isSaved, setIsSaved] = useState(false);
  const [savingState, setSavingState] = useState(false);

  useEffect(() => {
    const fetchMainData = async () => {
      try {
        const destData = await getDestination(id);
        if (destData.success) {
          setDestination(destData.data);
        } else {
          setDestination(destData);
        }
      } catch (error) {
        console.error('Error fetching destination:', error);
        toast.error('Failed to load destination details');
      } finally {
        setLoading(false);
      }
    };

    const fetchSavedStatus = async () => {
      try {
        const savedData = await getSavedDestinations();
        if (savedData && savedData.data) {
          setIsSaved(
            Array.isArray(savedData.data) &&
              savedData.data.some((d) => (d._id?.toString() || d.id?.toString()) === id.toString())
          );
        }
      } catch (error) {
        console.debug('Error fetching saved status:', error);
      }
    };

    fetchMainData();
    fetchSavedStatus();
  }, [id]);

  const handleSaveToggle = async () => {
    setSavingState(true);
    try {
      if (isSaved) {
        await unsaveDestination(id);
        setIsSaved(false);
        toast.success('Removed from saved destinations');
      } else {
        await saveDestination(id);
        setIsSaved(true);
        toast.success('Added to saved destinations');
      }
    } catch {
      toast.error('Failed to update saved status');
    } finally {
      setSavingState(false);
    }
  };

  if (loading) {
    return (
      <div className="min-h-[60dvh] flex items-center justify-center bg-paper">
        <p className="editorial-label text-sm text-ink-muted">Loading destination…</p>
      </div>
    );
  }

  if (!destination) {
    return (
      <div className="min-h-[60dvh] flex items-center justify-center bg-paper">
        <p className="editorial-label text-sm text-ink-muted">Destination not found</p>
      </div>
    );
  }

  return (
    <div data-testid="destination-detail-page" className="min-h-[calc(100dvh-73px)] bg-paper">
      {/* Cover Image Plate */}
      <div className="relative h-[56dvh] min-h-[380px] overflow-hidden bg-scrim">
        <img
          src={destination.imageUrl}
          alt={destination.name}
          className="w-full h-full object-cover editorial-photo-outline"
        />
        <div
          aria-hidden="true"
          className="absolute inset-0 bg-gradient-to-t from-scrim/90 via-scrim/35 to-scrim/15"
        />

        {/* Back Button */}
        <button
          type="button"
          onClick={() => navigate(-1)}
          data-testid="destination-back-button"
          aria-label="Go back"
          className="absolute top-6 left-6 h-11 w-11 flex items-center justify-center bg-paper text-ink border border-rule hover:bg-paper-2 active:translate-y-px transition-colors duration-150 focus-visible:outline-2 focus-visible:outline-focus focus-visible:outline-offset-2"
        >
          <ArrowLeft className="w-5 h-5" strokeWidth={1.75} />
        </button>

        {/* Save Button */}
        <button
          type="button"
          onClick={handleSaveToggle}
          disabled={savingState}
          data-testid="destination-save-button"
          aria-label={isSaved ? 'Remove from saved destinations' : 'Save destination'}
          className="absolute top-6 right-6 h-11 w-11 flex items-center justify-center bg-paper text-ink border border-rule hover:bg-paper-2 active:translate-y-px transition-colors duration-150 disabled:opacity-55 disabled:cursor-not-allowed focus-visible:outline-2 focus-visible:outline-focus focus-visible:outline-offset-2"
        >
          <Heart
            className={`w-5 h-5 ${isSaved ? 'fill-signal text-signal' : 'text-ink-2'}`}
            strokeWidth={1.75}
          />
        </button>

        {/* Title Overlay */}
        <div className="absolute bottom-0 left-0 right-0 pb-10 pt-16">
          <div className="container">
            <div className="flex items-center gap-2 mb-3 text-scrim-ink/90 editorial-label text-sm">
              <MapPin className="w-4 h-4 shrink-0" strokeWidth={1.75} />
              <span>{destination.location}</span>
            </div>
            <h1 className="editorial-display text-scrim-ink">
              {destination.name}
            </h1>
          </div>
        </div>
      </div>

      {/* Content */}
      <div className="container py-14 md:py-20">
        <div className="grid lg:grid-cols-12 gap-12 items-start">
          {/* Main Content */}
          <div className="lg:col-span-8 space-y-12">
            <section className="editorial-opens">
              <h2 className="editorial-display text-3xl text-ink mb-4">About</h2>
              <p className="text-ink-2 text-lg leading-relaxed max-w-[65ch]">
                {destination.description ||
                  `Discover the beauty and culture of ${destination.name}. Located in ${destination.location}, this destination balances discovery and quiet downtime.`}
              </p>
            </section>

            <section className="editorial-opens">
              <h3 className="editorial-display text-2xl text-ink mb-4">Location</h3>
              <MapPlaceholder destinations={[destination]} />
            </section>
          </div>

          {/* Editorial Spec Sheet Sidebar */}
          <aside className="lg:col-span-4">
            <div className="bg-paper-2 border-t-4 border-ink border-x border-b border-x-rule border-b-rule p-7 sticky top-24">
              <h3 className="editorial-display text-2xl text-ink mb-6">Details</h3>

              <dl className="divide-y divide-rule">
                <div className="py-4 first:pt-0">
                  <dt className="editorial-label text-xs text-ink-muted mb-1">Average Cost</dt>
                  <dd className="editorial-display num text-2xl text-ink">
                    ${destination.averageCost}
                  </dd>
                </div>

                <div className="py-4">
                  <dt className="editorial-label text-xs text-ink-muted flex items-center gap-1.5 mb-2">
                    <Tag className="w-3.5 h-3.5 text-signal" strokeWidth={1.75} />
                    Category
                  </dt>
                  <dd className="editorial-label inline-block bg-paper border border-rule px-3 py-1.5 text-sm text-ink">
                    {destination.styles?.[0] || 'Travel'}
                  </dd>
                </div>

                <div className="py-4 last:pb-0">
                  <dt className="editorial-label text-xs text-ink-muted flex items-center gap-1.5 mb-3">
                    <Sparkles className="w-3.5 h-3.5 text-signal" strokeWidth={1.75} />
                    Best For
                  </dt>
                  <dd className="flex flex-wrap gap-2">
                    {(destination.tags || []).map((tag, idx) => (
                      <span
                        key={idx}
                        className="editorial-label bg-paper border border-rule px-3 py-1 text-xs text-ink-2 capitalize"
                      >
                        {tag}
                      </span>
                    ))}
                  </dd>
                </div>
              </dl>
            </div>
          </aside>
        </div>
      </div>
    </div>
  );
};

export default DestinationDetail;
