import React, {useEffect} from 'react'
import { useState } from 'react';
import MovieCard from './MovieCard'
import axios from 'axios';
import Pagination from './Pagination';

function Movies({watchlist, handleAddtoWatchlist, handleRemovefromWatchlist}) {

  const [movies, setMovies] = useState([])
  const [page, setPage] = useState(1)

  const handleprev = ()=>{
    if(page===1){
      setPage(page)
    }
    else{
      setPage(page-1)
    }
  }
  const handlenext = () =>{
    setPage(page+1)
  }

  useEffect(()=>{
    axios.get(`https://imdb.iamidiotareyoutoo.com/search?q=Spiderman&page=${page}`)
    .then(function(res){
      console.log(res.data.description)
      setMovies(res.data.description )
    })
  },[page])

  return (

    <div className='p-5'>
      <div className='text-2xl m-5 font-bold text-center'>
        Trending Movies
      </div>

      <div className='flex flex-row flex-wrap justify-around gap-8'>
        
        {movies.map((movieObj)=>{
          return <MovieCard key={movieObj['#RANK']} MovieObj={movieObj} Poster={movieObj['#IMG_POSTER']} name={movieObj['#TITLE']} handleAddtoWatchlist={handleAddtoWatchlist} handleRemovefromWatchlist={handleRemovefromWatchlist} WatchList={watchlist}/>
        })}

      </div>
      <Pagination page={page} handlenext={handlenext} handleprev={handleprev}/>
    </div>
  )
}

export default Movies