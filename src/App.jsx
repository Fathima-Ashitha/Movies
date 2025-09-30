import { useEffect, useState } from "react";
import { Navbar } from "./components/Navbar";
import Movies from "./components/Movies";
import WatchList from "./components/WatchList";
import "./App.css";
import Banner from "./components/Banner";
import { BrowserRouter, Routes, Route } from "react-router-dom";

function App() {
  
      let [watchlist, setWatchlist] = useState([])

      let handleAddtoWatchlist = (movieObj) =>{
        let newWatchlist = [...watchlist, movieObj]
        localStorage.setItem('moviesApp', JSON.stringify(newWatchlist))
        setWatchlist(newWatchlist)
        console.log(newWatchlist)
      }

      let handleRemovefromWatchlist = (movieObj) =>{
        let filteredWatchlist = watchlist.filter((movie)=>{
          return movie['#RANK'] != movieObj['#RANK']
        })
        localStorage.setItem('moviesApp', JSON.stringify(filteredWatchlist))
        setWatchlist(filteredWatchlist)
        console.log(filteredWatchlist)
      }

      useEffect(()=>{
        let moviesFromLocalStorage = localStorage.getItem('moviesApp')
        if(!moviesFromLocalStorage){
          return
        }
        setWatchlist(JSON.parse(moviesFromLocalStorage))
      }, [])

  return (
    <>
      <BrowserRouter>
        <Navbar />

        <Routes>
          <Route
            path="/"
            element={
              <>
                <Banner />
                <Movies watchlist={watchlist} handleAddtoWatchlist={handleAddtoWatchlist} handleRemovefromWatchlist={handleRemovefromWatchlist} />
              </>
            } 
          />
          <Route path="/watchlist" element={<WatchList Watchlist={watchlist} setWatchList={setWatchlist} handleRemovefromWatchlist={handleRemovefromWatchlist}/>} />
        </Routes>
      </BrowserRouter>
    </>
  );
}

export default App;
