import { createContext, useContext, useState, useEffect, type ReactNode } from 'react';

interface LocationContextType {
    country: string;
    setCountry: (country: string) => void;
    isLoading: boolean;
}

const LocationContext = createContext<LocationContextType | undefined>(undefined);

export function LocationProvider({ children }: { children: ReactNode }) {
    const [country, setCountryState] = useState<string>('Global');
    const [isLoading, setIsLoading] = useState(true);

    // Wrapper to save manual selection
    const setCountry = (c: string) => {
        setCountryState(c);
        localStorage.setItem('user_country_preference', c);
    };

    useEffect(() => {
        const initLocation = async () => {
            // 1. Check for manual override
            const saved = localStorage.getItem('user_country_preference');
            if (saved) {
                setCountryState(saved);
                setIsLoading(false);
                return;
            }

            // 2. Ask for permission / Auto-detect
            if ("geolocation" in navigator) {
                try {
                    // This will prompt the user
                    navigator.geolocation.getCurrentPosition(
                        async (position) => {
                            try {
                                // 3. Reverse Geocode (Using OSM Nominatim - Free client-side demo)
                                const { latitude, longitude } = position.coords;

                                const response = await fetch(`https://nominatim.openstreetmap.org/reverse?format=json&lat=${latitude}&lon=${longitude}`);
                                const data = await response.json();

                                const detectedCountry = data.address?.country;

                                // Map detected country to our supported list or default to Global
                                if (detectedCountry === 'Nepal') setCountryState('Nepal');
                                else if (detectedCountry === 'China' || detectedCountry === 'Hong Kong') setCountryState('Hong Kong');
                                else if (detectedCountry === 'United States') setCountryState('USA');
                                else if (detectedCountry === 'United Kingdom') setCountryState('UK');
                                else if (detectedCountry === 'India') setCountryState('India');
                                else setCountryState('Global'); // Fallback

                            } catch (err) {
                                console.error("Geo lookup failed", err);
                                // If the API fails but we have permission, we could default to Global or just keep it loading for a retry.
                                // For robustness, we will default to 'Global' or 'Nepal' as per previous demo context, but 'Global' is safest.
                                setCountryState('Global');
                            } finally {
                                setIsLoading(false);
                            }
                        },
                        (error) => {
                            console.log("Location permission denied or unavailable", error);
                            // User denied -> Default to Global
                            setCountryState('Global');
                            setIsLoading(false);
                        }
                    );
                } catch (e) {
                    setCountryState('Global');
                    setIsLoading(false);
                }
            } else {
                // Geolocation not supported
                setCountryState('Global');
                setIsLoading(false);
            }
        };

        // Delay slightly to ensure UI is ready or just run it
        initLocation();
    }, []);

    return (
        <LocationContext.Provider value={{ country, setCountry, isLoading }}>
            {children}
        </LocationContext.Provider>
    );
}

export function useLocationContext() {
    const context = useContext(LocationContext);
    if (context === undefined) {
        throw new Error('useLocationContext must be used within a LocationProvider');
    }
    return context;
}
