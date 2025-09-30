import React, {useEffect, useState} from "react";
import genreids from '../Utility/genre'

function WatchList({Watchlist, setWatchList , handleRemovefromWatchlist}) {

  const [search, setSearch] = useState('')
  const [genreList , setGenreList] = useState(['All Genres'])
  const [currGenre , setCurrGenre] = useState('All Genres')


  let handleSearch = (e)=>{
    setSearch(e.target.value)
  }



  let sortIncreasing = () =>{
    let sortedIncreasing = Watchlist.sort((movieA, movieB) =>{
      return movieA['#RANK'] - movieB['#RANK']
    })
    setWatchList([...sortedIncreasing])
  }

  let sortDecreasing = () =>{
    let sorteddecreasing = Watchlist.sort((movieA, movieB) =>{
      return movieB['#RANK'] - movieA['#RANK']
    })
    setWatchList([...sorteddecreasing])
  }




  useEffect(()=>{
    let temp = Watchlist.map((movieObj)=>{
      return genreids[movieObj['#TITLE']]
    })
    temp = new Set(temp)
    setGenreList(['All Genres', ...temp])
    console.log(temp)
  },[Watchlist])




  const handleFilter = (genre)=>{
    setCurrGenre(genre)
  }

  return (
    <>
      <div className="flex justify-center flex-wrap m-4">
        {genreList.map((genre) => {
          return (
            <div
              onClick={() => handleFilter(genre)}
              className={
                currGenre == genre
                  ? "flex justify-center items-center h-[3rem] w-[9rem] bg-blue-400 rounded-xl text-white font-bold mx-4"
                  : "flex justify-center items-center h-[3rem] w-[9rem] bg-gray-400/50 rounded-xl text-white font-bold mx-4"
              }
            >
              {genre}
            </div>
          );
        })}
      </div>

      <div className="flex justify-center my-4">
        <input
          onChange={handleSearch}
          value={search}
          type="text"
          placeholder="Search Movies"
          className="h-[3rem] w-[18rem] bg-gray-200 outline-none px-4"
        />
      </div>

      <div className="overflow-hidden rounded-lg border border-gray-200 m-8 ">
        <table className=" w-full text-gray-500 text-center">
          <thead className="border-b-2">
            <tr>
              <th>Name</th>

              <th className="flex justify-center">
                <div onClick={sortIncreasing} className="p-2">
                  <i class="fa-solid fa-arrow-up"></i>
                </div>
                <div className="p-2">Rank</div>
                <div onClick={sortDecreasing} className="p-2">
                  <i class="fa-solid fa-arrow-down"></i>
                </div>
              </th>

              <th>Year</th>
              <th>Genre</th>
            </tr>
          </thead>

          <tbody>
            {Watchlist.filter((movieObj) => {
              if (currGenre == "All Genres") {
                return true;
              } else {
                return (genreids[movieObj["#TITLE"]] == currGenre);
              }
            })
              .filter((movieObj) => {
                return movieObj["#TITLE"]
                  .toLowerCase()
                  .includes(search.toLowerCase());
              })
              .map((movieObj) => {
                return (
                  <tr className="border-b-2">
                    <td className="flex items-center px-4 py-4">
                      <img
                        className="h-[6rem] w-[10rem]"
                        src={`${movieObj["#IMG_POSTER"]}`}
                      />
                      <div className="mx-10">{movieObj["#TITLE"]}</div>
                    </td>

                    <td className=" px-2">{movieObj["#RANK"]}</td>
                    <td className=" px-2">{movieObj["#YEAR"]}</td>
                    <td className=" px-2">{genreids[movieObj["#TITLE"]]}</td>
                    <td onClick={()=>handleRemovefromWatchlist(movieObj)} className="text-red-800 px=2">Delete</td>
                  </tr>
                );
              })}
          </tbody>
        </table>
      </div>
    </>
  );
}

export default WatchList;
