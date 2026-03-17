import React, { useState, useEffect } from 'react';

// Free public TMDB API key (read-only, safe to use in frontend)
const TMDB_KEY = '8265bd1679663a7ea12ac168da84d2e8';
const TMDB_IMG = 'https://image.tmdb.org/t/p/w500';

// Known TMDB IDs for popular Bollywood movies
const BOLLYWOOD_IDS = {
  nowShowing: [
    { tmdbId: 864692, title: 'Pathaan',            genre: 'Action / Thriller', rating: '5.8', duration: '2h 26m' },
    { tmdbId: 872906, title: 'Jawan',              genre: 'Action / Drama',    rating: '6.5', duration: '2h 49m' },
    { tmdbId: 781732, title: 'Animal',             genre: 'Action / Crime',    rating: '6.1', duration: '3h 21m' },
    { tmdbId: 915935, title: 'Dunki',              genre: 'Drama / Comedy',    rating: '6.0', duration: '2h 41m' },
    { tmdbId: 795514, title: 'Rocky Aur Rani',     genre: 'Romance / Drama',   rating: '7.2', duration: '2h 48m' },
    { tmdbId: 848538, title: 'Tiger 3',            genre: 'Action / Spy',      rating: '5.5', duration: '2h 24m' },
  ],
  comingSoon: [
    { tmdbId: 1029575, title: 'Stree 2',           genre: 'Horror / Comedy',   rating: '8.5', duration: '2h 15m' },
    { tmdbId: 843527,  title: 'Kalki 2898 AD',     genre: 'Sci-Fi / Action',   rating: '7.8', duration: '3h 1m'  },
    { tmdbId: 1087822, title: 'Pushpa 2',          genre: 'Action / Drama',    rating: '8.0', duration: '3h 20m' },
    { tmdbId: 1100782, title: 'Singham Again',     genre: 'Action',            rating: '6.8', duration: '2h 37m' },
    { tmdbId: 726209,  title: 'Brahmastra',        genre: 'Fantasy / Action',  rating: '5.6', duration: '2h 47m' },
    { tmdbId: 580489,  title: 'KGF Chapter 2',     genre: 'Action / Drama',    rating: '8.4', duration: '2h 48m' },
  ],
};

const FALLBACK_BG = [
  'linear-gradient(135deg,#4c1d95,#1e3a8a)',
  'linear-gradient(135deg,#7c3aed,#ec4899)',
  'linear-gradient(135deg,#7f1d1d,#92400e)',
  'linear-gradient(135deg,#065f46,#1e3a8a)',
  'linear-gradient(135deg,#831843,#4c1d95)',
  'linear-gradient(135deg,#92400e,#7c3aed)',
];

function MovieCard({ movie, onClick }) {
  const [imgError, setImgError] = useState(false);

  return (
    <div className="movie-card" onClick={() => onClick(movie)}>
      <div className="movie-poster-wrap">
        {movie.poster && !imgError ? (
          <img
            src={movie.poster}
            alt={movie.title}
            className="movie-poster-img"
            onError={() => setImgError(true)}
          />
        ) : (
          <div className="movie-poster-fallback" style={{ background: movie.bg }}>
            🎬
          </div>
        )}
        <div className="movie-poster-overlay">
          <span className="movie-rating-badge">⭐ {movie.rating}</span>
        </div>
      </div>
      <div className="movie-name">{movie.title}</div>
      <div className="movie-genre">{movie.genre}</div>
      <div className="movie-duration">🕐 {movie.duration}</div>
    </div>
  );
}

function useMovies() {
  const [nowShowing, setNowShowing] = useState([]);
  const [comingSoon, setComingSoon] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    async function fetchPoster(item, index) {
      try {
        const res = await fetch(
          `https://api.themoviedb.org/3/movie/${item.tmdbId}?api_key=${TMDB_KEY}&language=en-US`
        );
        const data = await res.json();
        return {
          ...item,
          id: item.tmdbId,
          poster: data.poster_path ? `${TMDB_IMG}${data.poster_path}` : null,
          bg: FALLBACK_BG[index % FALLBACK_BG.length],
        };
      } catch {
        return { ...item, id: item.tmdbId, poster: null, bg: FALLBACK_BG[index % FALLBACK_BG.length] };
      }
    }

    async function loadAll() {
      const [ns, cs] = await Promise.all([
        Promise.all(BOLLYWOOD_IDS.nowShowing.map((m, i) => fetchPoster(m, i))),
        Promise.all(BOLLYWOOD_IDS.comingSoon.map((m, i) => fetchPoster(m, i))),
      ]);
      setNowShowing(ns);
      setComingSoon(cs);
      setLoading(false);
    }

    loadAll();
  }, []);

  return { nowShowing, comingSoon, loading };
}

export default function Home({ onSelectMovie }) {
  const { nowShowing, comingSoon, loading } = useMovies();
  const [heroImgError, setHeroImgError] = useState(false);
  const hero = nowShowing[0];

  if (loading) {
    return (
      <div className="page" style={{ display: 'flex', alignItems: 'center', justifyContent: 'center', minHeight: '60vh' }}>
        <div style={{ textAlign: 'center', color: 'var(--text-muted)' }}>
          <div style={{ fontSize: 48, marginBottom: 16 }}>🎬</div>
          <div>Loading movies...</div>
        </div>
      </div>
    );
  }

  return (
    <div className="page">
      {/* Hero */}
      {hero && (
        <div className="hero-banner" onClick={() => onSelectMovie(hero)}>
          {hero.poster && !heroImgError ? (
            <img
              src={hero.poster}
              alt={hero.title}
              className="hero-poster-img"
              onError={() => setHeroImgError(true)}
            />
          ) : (
            <div style={{
              position: 'absolute', inset: 0,
              background: hero.bg,
              display: 'flex', alignItems: 'center', justifyContent: 'center',
              fontSize: 160, opacity: 0.3,
            }}>🎬</div>
          )}
          <div className="hero-overlay" />
          <div className="hero-content">
            <div className="hero-tag">🔥 Trending • Now Showing</div>
            <div className="hero-title">{hero.title}</div>
            <div className="hero-meta">{hero.duration} &nbsp;•&nbsp; {hero.genre} &nbsp;•&nbsp; ⭐ {hero.rating}</div>
            <div className="hero-actions">
              <button className="btn-gradient" onClick={e => { e.stopPropagation(); onSelectMovie(hero); }}>
                🎟 Book Tickets
              </button>
              <button className="btn-outline">▶ Watch Trailer</button>
            </div>
          </div>
        </div>
      )}

      {/* Now Showing */}
      <div className="section-header">
        <span className="section-title">Now Showing</span>
        <button className="see-all">See all →</button>
      </div>
      <div className="movies-grid">
        {nowShowing.map(m => <MovieCard key={m.id} movie={m} onClick={onSelectMovie} />)}
      </div>

      {/* Coming Soon */}
      <div className="section-header">
        <span className="section-title">Coming Soon</span>
        <button className="see-all">See all →</button>
      </div>
      <div className="movies-grid">
        {comingSoon.map(m => <MovieCard key={m.id} movie={m} onClick={onSelectMovie} />)}
      </div>
    </div>
  );
}
