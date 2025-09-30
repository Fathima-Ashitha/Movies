import React from "react";
import Movies from "./Movies";
import WatchList from "./WatchList";

function MovieCard({MovieObj, Poster , name , handleAddtoWatchlist, handleRemovefromWatchlist, WatchList}) {

  function doesContain(movieObj){
    for(let i=0 ; i<WatchList.length ; i++){
      if(WatchList[i]['#RANK'] == movieObj['#RANK']){
        return true
      }
    }
    return false
  }

  return (
    <div
      className="h-[50vh] w-[350px] bg-center bg-cover rounded-xl hover:scale-110 duration-300 hover:curser-pointer flex flex-col justify-between items-end"
      style={{ backgroundImage: `url(${Poster})` }}
    >


      {doesContain(MovieObj) ? (
        <div
          onClick={() => handleRemovefromWatchlist(MovieObj)}
          className="m-3 flex justify-center h-8 w-8 items-center rounded-lg bg-gray-900/60"
        >
          &#10060;
          </div>
      ) : (
        <div
          onClick={() => handleAddtoWatchlist(MovieObj)}
          className="m-3 flex justify-center h-8 w-8 items-center rounded-lg bg-gray-900/60"
        >
          &#128525;
        </div>
      )}


      <div className=" text-white text-xl rounded-xl w-full p-2 text-center bg-gray-900/60">
        {name}
      </div>
    </div>
  );
}

export default MovieCard;
