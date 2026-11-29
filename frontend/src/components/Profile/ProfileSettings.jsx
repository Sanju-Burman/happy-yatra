import React, { useMemo, useState } from 'react';
import { Camera, ImagePlus, Save, Settings2 } from 'lucide-react';
import { toast } from 'sonner';
import ActionButton from '@/components/ActionButton.jsx';

const inputClass =
  'mt-2 w-full min-h-[44px] border border-rule-2 bg-paper px-3.5 py-2 text-sm text-ink placeholder:text-ink-muted/70 rounded-none outline-2 outline-transparent outline-offset-[-2px] focus-visible:outline-focus focus:border-ink transition-colors duration-150';

const ProfileSettings = ({ profile, onProfileUpdate, budgetLabels = {} }) => {
  const [bio, setBio] = useState(profile?.bio || '');
  const [travelStyle, setTravelStyle] = useState(
    profile?.preferences?.travelStyle || ''
  );
  const [budget, setBudget] = useState(profile?.preferences?.budget || '');
  const [interests, setInterests] = useState(
    (profile?.preferences?.interests || []).join(', ')
  );

  const budgetOptions = useMemo(
    () => Object.entries(budgetLabels),
    [budgetLabels]
  );

  const readImage = (file, key) => {
    if (!file) return;

    const reader = new FileReader();
    reader.onload = () => {
      onProfileUpdate((currentProfile) => ({
        ...currentProfile,
        [key]: reader.result,
      }));
      toast.success(
        key === 'avatarUrl' ? 'Avatar preview updated' : 'Cover preview updated'
      );
    };
    reader.readAsDataURL(file);
  };

  const handleSubmit = (event) => {
    event.preventDefault();

    const nextInterests = interests
      .split(',')
      .map((interest) => interest.trim())
      .filter(Boolean);

    onProfileUpdate((currentProfile) => ({
      ...currentProfile,
      bio,
      preferences: {
        ...(currentProfile?.preferences || {}),
        travelStyle,
        budget,
        interests: nextInterests,
      },
    }));

    toast.success('Profile settings updated');
  };

  return (
    <section className="bg-paper-2 border-t-4 border-ink border-x border-b border-x-rule border-b-rule p-6 md:p-8">
      <div className="mb-6 flex items-start gap-3">
        <Settings2 className="h-5 w-5 text-signal mt-1 shrink-0" strokeWidth={1.75} />
        <div>
          <h2 className="editorial-display text-2xl text-ink">
            Profile Settings
          </h2>
          <p className="text-sm text-ink-2 mt-1">
            Refresh your profile details and travel preferences.
          </p>
        </div>
      </div>

      <form onSubmit={handleSubmit} className="space-y-5">
        <div>
          <label
            htmlFor="profile-bio"
            className="editorial-label text-sm text-ink"
          >
            Bio
          </label>
          <textarea
            id="profile-bio"
            value={bio}
            onChange={(event) => setBio(event.target.value)}
            rows={4}
            className={`${inputClass} resize-y min-h-[96px] py-3`}
            placeholder="Tell fellow travellers what inspires your journeys."
          />
        </div>

        <div className="grid gap-4 md:grid-cols-2">
          <div>
            <label
              htmlFor="profile-style"
              className="editorial-label text-sm text-ink"
            >
              Travel Style
            </label>
            <input
              id="profile-style"
              value={travelStyle}
              onChange={(event) => setTravelStyle(event.target.value)}
              className={inputClass}
              placeholder="Adventure, culture, wellness"
            />
          </div>

          <div>
            <label
              htmlFor="profile-budget"
              className="editorial-label text-sm text-ink"
            >
              Budget
            </label>
            <select
              id="profile-budget"
              value={budget}
              onChange={(event) => setBudget(event.target.value)}
              className={inputClass}
            >
              <option value="">Select budget</option>
              {budgetOptions.map(([value, label]) => (
                <option key={value} value={value}>
                  {label}
                </option>
              ))}
            </select>
          </div>
        </div>

        <div>
          <label
            htmlFor="profile-interests"
            className="editorial-label text-sm text-ink"
          >
            Interests
          </label>
          <input
            id="profile-interests"
            value={interests}
            onChange={(event) => setInterests(event.target.value)}
            className={inputClass}
            placeholder="Beaches, food, trekking"
          />
        </div>

        <div className="grid gap-3 sm:grid-cols-2">
          <label className="editorial-label flex cursor-pointer items-center gap-3 border border-dashed border-rule-2 bg-paper px-4 py-3 text-sm text-ink-2 hover:border-ink hover:text-ink transition-colors duration-150 focus-within:outline-2 focus-within:outline-focus">
            <Camera className="h-4 w-4 text-signal shrink-0" strokeWidth={1.75} />
            <span>Upload avatar</span>
            <input
              type="file"
              accept="image/*"
              className="sr-only"
              onChange={(event) => readImage(event.target.files?.[0], "avatarUrl") }
            />
          </label>

          <label className="editorial-label flex cursor-pointer items-center gap-3 border border-dashed border-rule-2 bg-paper px-4 py-3 text-sm text-ink-2 hover:border-ink hover:text-ink transition-colors duration-150 focus-within:outline-2 focus-within:outline-focus">
            <ImagePlus className="h-4 w-4 text-signal shrink-0" strokeWidth={1.75} />
            <span>Upload cover</span>
            <input
              type="file"
              accept="image/*"
              className="sr-only"
              onChange={(event) => readImage(event.target.files?.[0], "coverImageUrl") }
            />
          </label>
        </div>

        <div className="flex flex-col gap-3 border-t border-rule pt-5 sm:flex-row sm:items-center sm:justify-between">
          <p className="text-xs text-ink-muted editorial-label">
            Updates apply immediately to your profile view.
          </p>
          <ActionButton type="submit" size="sm">
            <Save className="h-4 w-4" strokeWidth={1.75} />
            Save Settings
          </ActionButton>
        </div>
      </form>
    </section>
  );
};

export default ProfileSettings;
