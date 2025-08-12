import React from 'react';
import './Movie.css'
import { Link } from 'react-router-dom';


const Movie = ({ movieList }) => {
  return (
    <div>
    <div id='movieListContainer'>
    <div>
      {movieList.length > 0 ? (
        movieList.map((movie) => (
          <div key={movie.imdbID}>
            <div>
            <Link to={`/movie-details/${movie.imdbID}`} >
              <img className='moviePoster' src={movie.Poster} alt={movie.title} />
              </Link>
            </div>
            <div>
              <h3>{movie.Title}</h3>
              <br/>
              <p>{movie.Year}</p>
            </div>

          </div>
        ))
      ) : (
        <p>No movies found.</p>
      )}
      </div>
    </div>
    </div>
  );
};

export default Movie;


//  {movieList.map((movie) => (
//           <div key={movie.imdbID}>
//             <img className='moviePoster' src={movie.Poster} alt={movie.Title} />
//             <div>
//               <strong>Title:</strong> {movie.Title}<br />
//               <strong>Year:</strong> {movie.Year}
//             </div>
//           </div>
//         ))}