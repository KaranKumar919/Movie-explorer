import React from 'react'
import MovieDetails from './MovieDetails'
import { useState } from 'react';

const Body = (props) => {

    const [selectedMovieId, setSelectedMovieId] = useState(null);

  return (
    <div className='w-full h-screen flex flex-wrap overflow-auto'>
      {props.movies.map((e)=>{
        return (
           <div  key ={e.show.id} className='w-70 h-100 bg-amber-200  rounded-2xl m-10  '>
            <img className='object-cover w-full h-80 '
             src={e.show.image?.medium} 
              alt="Demon slayer"/>
            <h1 className='text-xl font-bold'>{e.show.name}</h1>
            <div className='flex justify-between items-center'>
            <button  className='bg-red-500 text-black border-2 w-20 h-8'>Watch </button>
            <button 
            className='bg-red-500 text-black border-2 w-20 h-8'
            onClick={()=>{
            
            if (selectedMovieId === e.show.id) {
             setSelectedMovieId(null);
             } else {
                 setSelectedMovieId(e.show.id);
              }
               }}
             > Details</button>
             {selectedMovieId === e.show.id && (
  <MovieDetails movie={e.show} />
)}
      
            
            
            </div>

        </div>
        )
      })
      }
       
      
    </div>
  )
}

export default Body
