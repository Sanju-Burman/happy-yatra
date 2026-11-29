import React, { useEffect, useState, useMemo } from 'react';
import { MapPin } from 'lucide-react';
import { GoogleMap, useJsApiLoader, Marker } from '@react-google-maps/api';
import { getConfig } from '@/api.jsx';

const containerStyle = {
  width: '100%',
  height: '100%',
};

const defaultCenter = {
  lat: 20.5937,
  lng: 78.9629,
};

const ActiveMap = ({ apiKey, destinations }) => {
  const { isLoaded } = useJsApiLoader({
    id: 'google-map-script',
    googleMapsApiKey: apiKey,
  });

  const center = useMemo(() => {
    if (destinations && destinations.length > 0) {
      if (destinations[0].latitude && destinations[0].longitude) {
        return { lat: destinations[0].latitude, lng: destinations[0].longitude };
      }
    }
    return defaultCenter;
  }, [destinations]);

  if (!isLoaded) {
    return (
      <div className="w-full h-96 bg-paper-2 flex items-center justify-center border border-rule">
        <p className="editorial-label text-sm text-ink-muted">Loading map…</p>
      </div>
    );
  }

  return (
    <div data-testid="google-map" className="w-full h-96 overflow-hidden border border-rule">
      <GoogleMap
        mapContainerStyle={containerStyle}
        center={center}
        zoom={5}
        options={{ disableDefaultUI: true, zoomControl: true }}
      >
        {destinations.map((dest, idx) => {
          if (dest.latitude && dest.longitude) {
            return (
              <Marker
                key={dest._id || idx}
                position={{ lat: dest.latitude, lng: dest.longitude }}
                title={dest.name}
              />
            );
          }
          return null;
        })}
      </GoogleMap>
    </div>
  );
};

const MapPlaceholder = ({ destinations = [] }) => {
  const [apiKey, setApiKey] = useState('');

  useEffect(() => {
    const fetchConfig = async () => {
      try {
        const config = await getConfig();
        if (config && config.google_maps_api_key) {
          setApiKey(config.google_maps_api_key);
        }
      } catch (error) {
        console.error('Error fetching config:', error);
      }
    };
    fetchConfig();
  }, []);

  const hasValidApiKey =
    apiKey && apiKey !== 'placeholder-google-maps-api-key' && apiKey.trim() !== '';

  if (!hasValidApiKey) {
    return (
      <div
        data-testid="map-placeholder"
        className="w-full min-h-[22rem] bg-paper-2 flex items-center justify-center border border-dashed border-rule-2 p-8"
      >
        <div className="text-center max-w-lg">
          <MapPin className="w-8 h-8 text-ink-muted mx-auto mb-3" strokeWidth={1.5} />
          <h3 className="editorial-display text-2xl text-ink mb-2">Interactive map</h3>
          <p className="text-ink-2 text-sm">
            Google Maps integration requires an API key in the environment configuration.
          </p>
          {destinations.length > 0 && (
            <div className="mt-6">
              <p className="editorial-label text-xs text-ink-muted mb-3">
                Pinned destinations
              </p>
              <div className="flex flex-wrap gap-2 justify-center">
                {destinations.map((dest, idx) => (
                  <span
                    key={dest._id || idx}
                    className="editorial-label bg-paper px-3 py-1.5 text-xs text-ink border border-rule"
                  >
                    {dest.name}
                  </span>
                ))}
              </div>
            </div>
          )}
        </div>
      </div>
    );
  }

  return <ActiveMap apiKey={apiKey} destinations={destinations} />;
};

export default MapPlaceholder;
