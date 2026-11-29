import React from 'react';
import { Globe2, Instagram, Linkedin, Mail, MapPin, Twitter, User } from 'lucide-react';

const ProfileHeader = ({ profile, savedDestinationsCount = 0 }) => {
  const user = profile?.user || {};
  const name = user.name || profile?.name || 'Happy Traveller';
  const email = user.email || profile?.email || '';
  const bio =
    profile?.bio ||
    'Curating memorable journeys, saved escapes, and future adventures in one place.';
  const avatarUrl =
    profile?.avatarUrl || profile?.avatar || user.avatarUrl || user.avatar;
  const coverUrl =
    profile?.coverImageUrl || profile?.coverImage || profile?.coverUrl;
  const homeBase =
    profile?.location || profile?.homeBase || 'Ready for the next destination';

  const socialLinks = [
    { label: 'Email', href: email ? `mailto:${email}` : '', icon: Mail },
    {
      label: 'Website',
      href: profile?.socialLinks?.website || profile?.website || '',
      icon: Globe2,
    },
    {
      label: 'Instagram',
      href: profile?.socialLinks?.instagram || profile?.instagram || '',
      icon: Instagram,
    },
    {
      label: 'Twitter',
      href: profile?.socialLinks?.twitter || profile?.twitter || '',
      icon: Twitter,
    },
    {
      label: 'LinkedIn',
      href: profile?.socialLinks?.linkedin || profile?.linkedin || '',
      icon: Linkedin,
    },
  ].filter((link) => link.href);

  return (
    <section className="bg-paper-2 border-t-4 border-ink border-x border-b border-x-rule border-b-rule overflow-hidden">
      <div className="relative h-44 md:h-56 overflow-hidden bg-paper-3 border-b border-rule">
        {coverUrl && (
          <img
            src={coverUrl}
            alt={`${name} cover`}
            className="h-full w-full object-cover editorial-photo-outline"
          />
        )}
        <div className="absolute right-0 top-0 bg-ink text-paper px-3.5 py-2 editorial-label text-xs num">
          {savedDestinationsCount} saved places
        </div>
      </div>

      <div className="px-6 pb-8 pt-6 md:px-8">
        <div className="-mt-16 md:-mt-20 flex flex-col gap-6 md:flex-row md:items-end md:justify-between">
          <div className="flex flex-col gap-5 sm:flex-row sm:items-end">
            <div className="relative h-28 w-28 shrink-0 overflow-hidden border-2 border-paper bg-paper-3">
              {avatarUrl ? (
                <img
                  src={avatarUrl}
                  alt={name}
                  className="h-full w-full object-cover"
                />
              ) : (
                <div className="flex h-full w-full items-center justify-center bg-paper-2">
                  <User className="h-10 w-10 text-ink-muted" strokeWidth={1.5} />
                </div>
              )}
            </div>

            <div className="min-w-0 pb-1">
              <div className="mb-1.5 flex items-center gap-1.5 editorial-label text-xs text-ink-muted">
                <MapPin className="h-3.5 w-3.5 text-signal shrink-0" strokeWidth={1.75} />
                <span className="truncate">{homeBase}</span>
              </div>
              <h1 className="editorial-display text-3xl text-ink md:text-5xl">
                {name}
              </h1>
              {email && (
                <p className="mt-1.5 text-sm text-ink-2">{email}</p>
              )}
            </div>
          </div>

          {socialLinks.length > 0 && (
            <div className="flex flex-wrap gap-2">
              {socialLinks.map(({ label, href, icon: Icon }) => (
                <a
                  key={label}
                  href={href}
                  target={href.startsWith('mailto:') ? undefined : '_blank'}
                  rel={href.startsWith('mailto:') ? undefined : 'noreferrer'}
                  aria-label={label}
                  className="inline-flex h-11 w-11 items-center justify-center border border-rule bg-paper text-ink-2 hover:border-ink hover:text-ink transition-colors duration-150 focus-visible:outline-2 focus-visible:outline-focus focus-visible:outline-offset-2"
                >
                  {React.createElement(Icon, { className: 'h-4 w-4', strokeWidth: 1.75 })}
                </a>
              ))}
            </div>
          )}
        </div>

        <div className="mt-8 pt-6 border-t border-rule grid gap-6 lg:grid-cols-12">
          <div className="lg:col-span-8">
            <p className="editorial-label text-xs text-ink-muted mb-2">Bio</p>
            <p className="text-base leading-relaxed text-ink-2 max-w-[65ch]">{bio}</p>
          </div>
          <div className="lg:col-span-4 lg:border-l lg:border-rule lg:pl-6">
            <p className="editorial-label text-xs text-ink-muted mb-2">Travel Style</p>
            <p className="editorial-display text-2xl capitalize text-ink">
              {profile?.preferences?.travelStyle || 'Explorer'}
            </p>
            <p className="mt-1 text-sm text-ink-muted">
              From your travel survey preferences.
            </p>
          </div>
        </div>
      </div>
    </section>
  );
};

export default ProfileHeader;
