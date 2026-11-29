import React, { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import { getSavedDestinations, getProfile } from '@/api.jsx';
import { toast } from 'sonner';
import { Heart } from 'lucide-react';
import DestinationCard from '@/components/DestinationCard.jsx';
import ProfileHeader from '@/components/Profile/ProfileHeader.jsx';
import TravelStats from '@/components/Profile/TravelStats.jsx';
import ProfileSettings from '@/components/Profile/ProfileSettings.jsx';
import ChangePassword from '@/components/Profile/ChangePassword.jsx';
import ActionButton from '@/components/ActionButton.jsx';

const Profile = () => {
  const [profile, setProfile] = useState(null);
  const [savedDestinations, setSavedDestinations] = useState([]);
  const [loading, setLoading] = useState(true);

  const budgetLabels = {
    1: 'budget',
    2: 'moderate',
    3: 'expensive',
    4: 'luxury',
  };

  useEffect(() => {
    const fetchData = async () => {
      try {
        const [profileData, savedData] = await Promise.all([
          getProfile(),
          getSavedDestinations(),
        ]);
        setProfile(profileData || {});
        setSavedDestinations(Array.isArray(savedData?.data) ? savedData.data : []);
      } catch (error) {
        console.error('Error fetching profile:', error);
        toast.error('Failed to load profile');
      } finally {
        setLoading(false);
      }
    };

    fetchData();
  }, []);

  const refreshSavedDestinations = async () => {
    try {
      const savedData = await getSavedDestinations();
      setSavedDestinations(Array.isArray(savedData?.data) ? savedData.data : []);
    } catch (error) {
      console.error('Error refreshing saved destinations:', error);
    }
  };

  if (loading) {
    return (
      <div className="min-h-[60dvh] flex items-center justify-center bg-paper">
        <p className="editorial-label text-sm text-ink-muted">Loading profile…</p>
      </div>
    );
  }

  return (
    <div data-testid="profile-page" className="min-h-[calc(100dvh-73px)] py-12 md:py-16 bg-paper">
      <div className="container space-y-10">
        <ProfileHeader
          profile={profile}
          savedDestinationsCount={savedDestinations.length || profile?.saved_destinations_count || 0}
        />

        <TravelStats
          profile={profile}
          savedDestinationsCount={savedDestinations.length || profile?.saved_destinations_count || 0}
        />

        <div className="grid gap-10 lg:grid-cols-12 items-start">
          <div className="lg:col-span-7">
            <ProfileSettings
              profile={profile}
              onProfileUpdate={setProfile}
              budgetLabels={budgetLabels}
            />
          </div>
          <div className="lg:col-span-5">
            <ChangePassword />
          </div>
        </div>

        {/* Saved Destinations */}
        <section className="editorial-opens">
          <div className="flex items-center gap-2.5 mb-8">
            <Heart className="w-5 h-5 text-signal" strokeWidth={1.75} />
            <h2 className="editorial-display text-3xl text-ink">Saved Destinations</h2>
          </div>

          {savedDestinations.length === 0 ? (
            <div className="editorial-well border border-dashed border-rule-2 p-10 text-center">
              <Heart className="w-10 h-10 text-ink-muted mx-auto mb-4" strokeWidth={1.5} />
              <p className="text-ink-2 mb-6">
                You haven’t saved any destinations yet.
              </p>
              <ActionButton to="/recommendations" variant="secondary" size="sm">
                Explore Recommendations
              </ActionButton>
            </div>
          ) : (
            <div
              data-testid="profile-saved-destinations"
              className="grid gap-8 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4"
            >
              {savedDestinations.map((destination) => (
                <DestinationCard
                  key={destination._id || destination.id}
                  destination={destination}
                  showSaveButton={true}
                  isSaved={true}
                  onSaveChange={refreshSavedDestinations}
                />
              ))}
            </div>
          )}
        </section>
      </div>
    </div>
  );
};

export default Profile;
