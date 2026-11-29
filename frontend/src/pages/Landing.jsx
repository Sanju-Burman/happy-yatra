import React, { useState, useEffect } from 'react';
import { ArrowRight, Sparkles, MapPin, Heart } from 'lucide-react';
import { getDestinations, getSavedDestinations } from '@/api.jsx';
import DestinationCard from '@/components/DestinationCard.jsx';
import ActionButton from '@/components/ActionButton.jsx';

const HERO_IMG_SRC =
  'https://upload.wikimedia.org/wikipedia/commons/thumb/4/47/Olkhon_Island%2C_Capes%2C_cliffs_at_sunset%2C_Lake_Baikal%2C_Russia.jpg/1280px-Olkhon_Island%2C_Capes%2C_cliffs_at_sunset%2C_Lake_Baikal%2C_Russia.jpg';
const HERO_IMG_SRCSET =
  'https://upload.wikimedia.org/wikipedia/commons/thumb/4/47/Olkhon_Island%2C_Capes%2C_cliffs_at_sunset%2C_Lake_Baikal%2C_Russia.jpg/960px-Olkhon_Island%2C_Capes%2C_cliffs_at_sunset%2C_Lake_Baikal%2C_Russia.jpg 960w, https://upload.wikimedia.org/wikipedia/commons/thumb/4/47/Olkhon_Island%2C_Capes%2C_cliffs_at_sunset%2C_Lake_Baikal%2C_Russia.jpg/1280px-Olkhon_Island%2C_Capes%2C_cliffs_at_sunset%2C_Lake_Baikal%2C_Russia.jpg 1280w, https://upload.wikimedia.org/wikipedia/commons/thumb/4/47/Olkhon_Island%2C_Capes%2C_cliffs_at_sunset%2C_Lake_Baikal%2C_Russia.jpg/1920px-Olkhon_Island%2C_Capes%2C_cliffs_at_sunset%2C_Lake_Baikal%2C_Russia.jpg 1920w';

const Landing = ({ user }) => {
  const [trendingDestinations, setTrendingDestinations] = useState([]);
  const [otherDestinations, setOtherDestinations] = useState([]);
  const [savedIds, setSavedIds] = useState(new Set());
  const [loading, setLoading] = useState(true);
  const [viewLimit, setViewLimit] = useState(10);

  useEffect(() => {
    const handleResize = () => {
      const width = window.innerWidth;
      if (width < 768) setViewLimit(6);
      else if (width < 1024) setViewLimit(8);
      else setViewLimit(10);
    };

    handleResize();
    window.addEventListener('resize', handleResize);
    return () => window.removeEventListener('resize', handleResize);
  }, []);

  useEffect(() => {
    const fetchDestinations = async () => {
      try {
        const [response, savedData] = await Promise.all([
          getDestinations(1, 20),
          user ? getSavedDestinations().catch(() => ({ data: [] })) : Promise.resolve({ data: [] }),
        ]);
        const data = Array.isArray(response.data) ? response.data : [];

        const trending = data.filter((d) => d.trending === true);
        const others = data.filter((d) => d.trending !== true);

        setTrendingDestinations(trending);
        setOtherDestinations(others);

        const ids = new Set(
          (Array.isArray(savedData?.data) ? savedData.data : []).map((d) => d._id || d.id)
        );
        setSavedIds(ids);
      } catch (error) {
        console.error('Error fetching destinations:', error);
      } finally {
        setLoading(false);
      }
    };
    fetchDestinations();
  }, [user]);

  const displayedTrending = trendingDestinations.slice(0, viewLimit);
  const remainingLimit = Math.max(0, viewLimit - displayedTrending.length);
  const displayedOthers = otherDestinations.slice(0, remainingLimit);

  const features = [
    {
      icon: Sparkles,
      title: 'AI-Powered Recommendations',
      desc: 'Algorithms analyze your travel style and budget to match destinations.',
    },
    {
      icon: MapPin,
      title: 'Interactive Maps',
      desc: 'Inspect each destination with integrated Google Maps before you plan.',
    },
    {
      icon: Heart,
      title: 'Save Your Favorites',
      desc: 'Keep a shortlist of places you want to revisit and compare.',
    },
  ];

  return (
    <div data-testid="landing-page" className="relative">
      {/* Ledge Hero */}
      <section className="relative min-h-[82dvh] flex items-end overflow-hidden bg-scrim">
        <figure
          className="absolute inset-0 m-0"
          data-slot="hero"
          data-alt="Golden limestone cliffs above calm water at sunset"
        >
          <img
            src={HERO_IMG_SRC}
            srcSet={HERO_IMG_SRCSET}
            sizes="100vw"
            alt="Golden limestone cliffs glowing at sunset over a calm wide lake"
            width="4912"
            height="3264"
            fetchPriority="high"
            style={{ objectPosition: '60% 60%' }}
            className="w-full h-full object-cover"
          />
          <div
            data-keep
            aria-hidden="true"
            className="absolute inset-0 z-[2] bg-gradient-to-t from-scrim/90 via-scrim/45 to-scrim/15"
          />
        </figure>

        <div className="container relative z-10 pt-24 pb-12 md:pb-16">
          <div className="max-w-3xl">
            <h1 className="editorial-display text-scrim-ink mb-5">
              Discover Your Perfect Destination
            </h1>
            <p className="editorial-standfirst text-scrim-ink/90 text-lg md:text-xl mb-8 max-w-[46ch]">
              Personalised AI travel recommendations shaped around your pace and budget.
            </p>
            <div className="flex flex-wrap items-center gap-4">
              {user ? (
                <ActionButton
                  to="/survey"
                  data-testid="hero-start-survey-button"
                  size="lg"
                >
                  Start Your Journey
                  <ArrowRight className="w-4 h-4" strokeWidth={2} />
                </ActionButton>
              ) : (
                <>
                  <ActionButton
                    to="/signup"
                    data-testid="hero-signup-button"
                    size="lg"
                  >
                    Get Started
                    <ArrowRight className="w-4 h-4" strokeWidth={2} />
                  </ActionButton>
                  <ActionButton
                    to="/login"
                    data-testid="hero-login-button"
                    variant="heroSecondary"
                    size="lg"
                  >
                    Login
                  </ActionButton>
                </>
              )}
            </div>
          </div>
        </div>
      </section>

      {/* Editorial Statement & Ruled Feature Ledger */}
      <section className="py-24 md:py-32 bg-paper">
        <div className="container">
          <div className="editorial-opens grid gap-6 md:grid-cols-12 items-baseline mb-14">
            <h2 className="editorial-display text-ink md:col-span-6">
              Why Choose Happy Yatraa
            </h2>
            <p className="editorial-standfirst text-ink-2 text-lg md:text-xl md:col-span-6">
              Intelligent recommendations tailored just for you.
            </p>
          </div>

          <div className="grid md:grid-cols-3 border-t border-b border-rule divide-y md:divide-y-0 md:divide-x divide-rule">
            {features.map((feature, idx) => (
              <div
                key={feature.title}
                data-testid={`feature-card-${idx}`}
                className="py-8 md:px-8 first:md:pl-0 last:md:pr-0 flex flex-col gap-3"
              >
                <div className="flex items-center gap-2.5 text-ink">
                  <feature.icon className="w-5 h-5 text-signal shrink-0" strokeWidth={1.75} />
                  <h3 className="editorial-display text-2xl text-ink">
                    {feature.title}
                  </h3>
                </div>
                <p className="text-ink-2 text-base leading-relaxed">
                  {feature.desc}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Destinations Showcase */}
      {loading ? (
        <section className="pb-28 bg-paper">
          <div className="container">
            <div className="editorial-opens mb-10">
              <h2 className="editorial-display text-ink">Trending Destinations</h2>
            </div>
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-8">
              {[1, 2, 3, 4].map((item) => (
                <div key={item} className="border border-rule bg-paper-2">
                  <div className="aspect-[4/3] bg-paper-3" />
                  <div className="p-5 space-y-3">
                    <div className="h-3 w-24 bg-paper-3" />
                    <div className="h-6 w-40 bg-paper-3" />
                    <div className="h-4 w-full bg-paper-3" />
                  </div>
                </div>
              ))}
            </div>
          </div>
        </section>
      ) : displayedTrending.length === 0 && displayedOthers.length === 0 ? (
        <section className="pb-28 bg-paper">
          <div className="container">
            <div
              data-testid="empty-state"
              className="editorial-well p-12 text-center border border-dashed border-rule-2"
            >
              <p className="editorial-standfirst text-lg text-ink-2 mb-6">
                No destinations are available right now.
              </p>
              <ActionButton to={user ? '/survey' : '/signup'} variant="secondary">
                {user ? 'Update your preferences' : 'Create an account'}
              </ActionButton>
            </div>
          </div>
        </section>
      ) : (
        <>
          {displayedTrending.length > 0 && (
            <section data-testid="trending-section" className="pb-24 md:pb-32 bg-paper">
              <div className="container">
                <div className="editorial-opens grid gap-4 md:grid-cols-12 items-baseline mb-12">
                  <h2 className="editorial-display text-ink md:col-span-7">
                    Trending Destinations
                  </h2>
                  <p className="text-ink-2 text-base md:col-span-5 md:text-right">
                    Popular picks explored by travelers right now.
                  </p>
                </div>

                <div
                  data-testid="trending-grid"
                  className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-8"
                >
                  {displayedTrending.map((destination) => (
                    <DestinationCard
                      key={destination._id || destination.id}
                      destination={destination}
                      showSaveButton={!!user}
                      isSaved={savedIds.has(destination._id || destination.id)}
                    />
                  ))}
                </div>
              </div>
            </section>
          )}

          {displayedOthers.length > 0 && (
            <section data-testid="others-section" className="editorial-well py-24 md:py-28">
              <div className="container">
                <div className="grid gap-4 md:grid-cols-12 items-baseline mb-12">
                  <h2 className="editorial-display text-ink md:col-span-7">
                    Explore Our Recommendations
                  </h2>
                  <div className="md:col-span-5 md:text-right">
                    <ActionButton to={user ? '/survey' : '/signup'} variant="secondary" size="sm">
                      {user ? 'Retake survey' : 'Personalise your list'}
                    </ActionButton>
                  </div>
                </div>

                <div
                  data-testid="others-grid"
                  className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-8"
                >
                  {displayedOthers.map((destination) => (
                    <DestinationCard
                      key={destination._id || destination.id}
                      destination={destination}
                      showSaveButton={!!user}
                      isSaved={savedIds.has(destination._id || destination.id)}
                    />
                  ))}
                </div>
              </div>
            </section>
          )}
        </>
      )}
    </div>
  );
};

export default Landing;
