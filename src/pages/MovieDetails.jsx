import React from 'react'

const MovieDetails = ({movie}) => {


  return (
    <div className='bg-amber-700 text-white '>
       <h1>{movie.name}</h1>

      <p>Language: {movie.language}</p>

      <p>Genres: {movie.genres.join(", ")}</p>
      <p><strong>Rating:</strong> {movie.rating?.average || "N/A"}</p>

      
      
    </div>
  )
}

export default MovieDetails
