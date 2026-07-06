import React from 'react'
import Navbar from './pages/Navbar'
import Body from './pages/Body'
import axios from 'axios'
import { useState,useEffect } from 'react'
import MovieDetails from './pages/MovieDetails'
const App = () => {
  

  const [search, setSearch] = useState('')
  const [movies, setMovies] = useState([])
  const [selectedmovie, setSelectedmovie] = useState('')
  const [showdetails, setShowdetails] = useState('')

   const searchBox = async()=>{
    const res =await axios.get(`https://api.tvmaze.com/search/shows?q=${search}`)
    setMovies(res.data)
    console.log(res.data)
   }
  useEffect(() => {
    const randomMovies = async () => {
      const terms = [
        "batman",
        "avengers",
        "friends",
        "naruto",
        "superman",
        "the",
        "love",
        "hero",
      ];

      const randomIndex = Math.floor(Math.random() * terms.length);
      const randomTerm = terms[randomIndex];

      const res = await axios.get(
        `https://api.tvmaze.com/search/shows?q=${randomTerm}`
      );

      setMovies(res.data);
    };

    randomMovies();
  }, []);

 

  return (
    <div className='h-screen w-full bg-black overflow-auto '>
      <Navbar setSearch={setSearch} search ={search}  searchBox={searchBox}/>

       {selectedmovie ? (
      <MovieDetails movie={selectedmovie} />
    ) : (
      <Body
        movies={movies}
        setSelectedmovie={setSelectedmovie}
        showdetails={showdetails}

        setShowdetails={setShowdetails}
      />
    )}
      
      
    </div>
  )
}

export default App
