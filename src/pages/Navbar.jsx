import React from 'react'
import axios from 'axios'


const Navbar = (props) => {


  return (
    <div className='h-20 w-full bg-green-600 p-2 flex justify-between items-center gap-10 '> 
    
    <h1 className='text-4xl text-yellow-300'>Movie-Explorer</h1>
    <div className=''> 
    <input 
     value={props.search}
     onChange={(e)=>{
     props.setSearch(e.target.value)
    }} 
    type='text' placeholder='search movie....'
    className=' w-100 h-10  border-2 border-black bg-white' />
    <button onClick={props.searchBox} className='bg-amber-500 text-black h-10'>Search</button>
    </div>
      </div>

  )
}

export default Navbar
