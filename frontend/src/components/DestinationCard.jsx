import React, { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import { Heart, MapPin, Sparkles } from 'lucide-react';
import { saveDestination, unsaveDestination } from '@/api.jsx';
import { toast } from 'sonner';

const DestinationCard = ({
  destination,
  showSaveButton,
  isSaved: isSavedProp = false,
  onSaveChange,
  isAiRecommended = false,
  isPriority = false,
}) => {
  const navigate = useNavigate();
  const [isSaved, setIsSaved] = useState(isSavedProp);
  const [savingState, setSavingState] = useState(false);

  useEffect(() => {
    setIsSaved(isSavedProp);
  }, [isSavedProp]);

  const handleSaveToggle = async (e) => {
    e.stopPropagation();
    setSavingState(true);

    try {
      if (isSaved) {
        await unsaveDestination(destination._id);
        setIsSaved(false);
        toast.success('Removed from saved destinations');
      } else {
        await saveDestination(destination._id);
        setIsSaved(true);
        toast.success('Added to saved destinations');
      }
      if (onSaveChange) {
        onSaveChange();
      }
    } catch {
      toast.error('Failed to update saved status');
    } finally {
      setSavingState(false);
    }
  };

  const handleCardClick = () => {
    navigate(`/destination/${destination._id}`);
  };

  const handleKeyDown = (e) => {
    if (e.key === 'Enter' || e.key === ' ') {
      e.preventDefault();
      handleCardClick();
    }
  };

  const styleLabel = destination.styles?.[0] || destination.category || 'Travel';
  const costLabel = destination.averageCost || destination.budget_level || 'N/A';

  return (
    <article
      data-testid={`destination-card-${destination._id}`}
      onClick={handleCardClick}
      onKeyDown={handleKeyDown}
      tabIndex={0}
      role="link"
      className="group flex flex-col bg-paper border border-rule hover:border-ink transition-colors duration-200 cursor-pointer rounded-none focus-visible:outline-2 focus-visible:outline-focus focus-visible:outline-offset-2"
    >
      <div className="relative aspect-[4/3] overflow-hidden bg-paper-2">
        <img
          src={destination.imageUrl}
          alt={destination.name}
          className="w-full h-full object-cover editorial-photo-outline"
          loading={isPriority ? 'eager' : 'lazy'}
          decoding="async"
        />

        {(destination.trending || isAiRecommended) && (
          <div className="absolute top-0 left-0 z-10 flex flex-col items-start">
            {isAiRecommended ? (
              <span className="editorial-tag text-xs inline-flex items-center gap-1.5 px-2.5 py-1">
                <Sparkles className="w-3.5 h-3.5" strokeWidth={1.75} />
                Matched pick
              </span>
            ) : (
              <span className="editorial-label bg-ink text-paper text-xs px-2.5 py-1">
                Trending
              </span>
            )}
          </div>
        )}

        {showSaveButton && (
          <button
            type="button"
            onClick={handleSaveToggle}
            disabled={savingState}
            data-testid={`save-button-${destination._id}`}
            aria-label={isSaved ? `Remove ${destination.name} from saved` : `Save ${destination.name}`}
            className="absolute top-0 right-0 z-10 flex h-11 w-11 items-center justify-center bg-paper text-ink border-b border-l border-rule hover:bg-paper-2 active:translate-y-px transition-colors duration-150 disabled:opacity-55 disabled:cursor-not-allowed focus-visible:outline-2 focus-visible:outline-focus focus-visible:outline-offset-[-2px]"
          >
            <Heart
              className={`w-4 h-4 ${isSaved ? 'fill-signal text-signal' : 'text-ink-2'}`}
              strokeWidth={1.75}
            />
          </button>
        )}
      </div>

      <div className="flex flex-1 flex-col justify-between p-5 gap-4">
        <div>
          <div className="flex items-center gap-1.5 text-ink-muted editorial-label text-xs mb-2">
            <MapPin className="w-3.5 h-3.5 shrink-0" strokeWidth={1.75} />
            <span className="truncate">{destination.location}</span>
          </div>

          <h3 className="editorial-display text-2xl text-ink mb-2">
            {destination.name}
          </h3>

          <p className="text-sm text-ink-2 line-clamp-2 leading-relaxed">
            {destination.description ||
              `Explore ${destination.name} in ${destination.location}.`}
          </p>
        </div>

        <div className="pt-3 border-t border-rule flex items-center justify-between gap-3 editorial-label text-xs text-ink-2">
          <span className="capitalize">{styleLabel}</span>
          <span className="num font-medium text-ink">
            {typeof costLabel === 'number' || /^\d+$/.test(String(costLabel)) ? `$${costLabel}` : costLabel}
          </span>
        </div>
      </div>
    </article>
  );
};

export default DestinationCard;
