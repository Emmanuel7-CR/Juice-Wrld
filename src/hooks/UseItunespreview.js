import { useState, useCallback } from 'react';

/**
 * useItunesPreview
 * Fetches a 30-second audio preview URL from the iTunes Search API.
 * No API key required — iTunes previews are publicly accessible.
 *
 * Returns:
 *   fetchPreview(searchTerm) → Promise<string|null>  preview URL or null
 *   loading                 → boolean
 *   error                   → string|null
 */
function useItunesPreview() {
  const [loading, setLoading] = useState(false);
  const [error,   setError]   = useState(null);

  const fetchPreview = useCallback(async (searchTerm) => {
    if (!searchTerm) return null;
    setLoading(true);
    setError(null);

    try {
      const encoded = encodeURIComponent(searchTerm);
      const url     = `https://itunes.apple.com/search?term=${encoded}&entity=song&limit=5&country=us`;
      const res     = await fetch(url);

      if (!res.ok) throw new Error(`iTunes API error: ${res.status}`);

      const data    = await res.json();
      const results = data?.results ?? [];

      if (results.length === 0) {
        setError('No preview found');
        return null;
      }

      /* Prefer an exact artist match; fall back to first result */
      const match =
        results.find((r) =>
          r.artistName?.toLowerCase().includes('juice wrld') &&
          r.previewUrl
        ) ?? results.find((r) => r.previewUrl);

      if (!match?.previewUrl) {
        setError('No previewable track found');
        return null;
      }

      return match.previewUrl;
    } catch (err) {
      setError(err.message);
      return null;
    } finally {
      setLoading(false);
    }
  }, []);

  return { fetchPreview, loading, error };
}

export default useItunesPreview;