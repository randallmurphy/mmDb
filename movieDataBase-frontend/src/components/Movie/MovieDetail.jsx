import axios from 'axios';
import React, { useEffect, useState } from 'react';
import { useNavigate } from 'react-router-dom'; // ← ADD THIS

const MovieDetail = () => {
  const [movie, setMovie] = useState(null);
  const [error, setError] = useState('');
  const navigate = useNavigate(); // ← CREATE NAVIGATION FUNCTION

  useEffect(() => {
    async function fetchMovieDetails() {
      try {
        const path = window.location.pathname.split('/');
        const movieId = path[path.length - 1];
        const response = await axios.get(`http://www.omdbapi.com/?apikey=acaf0045&i=${movieId}`);

        if (response.data.Response === 'True') {
          setMovie(response.data);
        } else {
          setError(response.data.Error || 'Movie not found');
        }
      } catch (err) {
        console.error(err);
        setError('Failed to fetch movie details');
      }
    }

    fetchMovieDetails();
  }, []);

  if (error) return <div style={{ padding: '2rem', color: 'red' }}>{error}</div>;
  if (!movie) return <div style={{ padding: '2rem' }}>Loading movie details...</div>;

  return (
    <div style={{ display: 'flex', flexDirection: 'column', padding: '2rem', gap: '2rem' }}>
      {/* Back Button */}
      <button
        onClick={() => navigate('/movie')}
        style={{
          alignSelf: 'flex-start',
          padding: '0.5rem 1rem',
          backgroundColor: '#222',
          color: '#fff',
          border: 'none',
          borderRadius: '5px',
          cursor: 'pointer',
          boxShadow: '0 2px 6px rgba(0,0,0,0.2)'
        }}
      >
        ← Back to Movies
      </button>

      <div style={{ display: 'flex', gap: '2rem', alignItems: 'flex-start' }}>
        {movie.Poster && movie.Poster !== 'N/A' && (
          <img
            src={movie.Poster}
            alt={movie.Title || 'Movie Poster'}
            style={{ width: '300px', borderRadius: '8px', boxShadow: '0 4px 12px rgba(0,0,0,0.2)' }}
          />
        )}

        <div style={{ fontSize: '1rem', lineHeight: '1.6' }}>
          <h2>{movie.Title || 'Untitled Movie'}</h2>
          <p><strong>Actors:</strong> {movie.Actors || 'N/A'}</p>
          <p><strong>Awards:</strong> {movie.Awards || 'N/A'}</p>
          <p><strong>Country:</strong> {movie.Country || 'N/A'}</p>
          <p><strong>Plot:</strong> {movie.Plot || 'N/A'}</p>
          <p><strong>Rated:</strong> {movie.Rated || 'N/A'}</p>
          <p><strong>IMDb ID:</strong> {movie.imdbID || 'N/A'}</p>
          <p><strong>Genre:</strong> {movie.Genre || 'N/A'}</p>
          <p><strong>Runtime:</strong> {movie.Runtime || 'N/A'}</p>
          <p><strong>Released:</strong> {movie.Released || 'N/A'}</p>
          <p><strong>Director:</strong> {movie.Director || 'N/A'}</p>
        </div>
      </div>
    </div>
  );
};

export default MovieDetail;
