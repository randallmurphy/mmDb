import React, { useEffect, useState } from 'react'
import { BrowserRouter, Navigate, Route, Routes } from 'react-router-dom'
import SignUp from './components/SignUp/SignUp'
import Nav from "./components/Nav/Nav";
import Home from './components/Home'
//import Login from './components/Login/Login'
import Login from './components/Login/Loginv2'
import Movie from './components/Movie/Movie'
import Profile from './components/Profile/Profile'
import PrivateRoute from './components/PrivateRoute/PrivateRoute';
import axios from 'axios';
import MovieDetail from './components/Movie/MovieDetail';

const MainRouter = ({ user, handleLogout, handleLogin }) => {
  // const [movieInput, setMovieInput] = useState("");
  const [movieInput, setMovieInput] = useState('');
  const [movieList, setMovieList] = useState([]);
  const [pageNum, setPageNum] = useState(1);
  const [hasSearched, setHasSearched] = useState(false);

  const startMovieArr = [
    "Inception",
    "Avengers",
    "Star Wars",
    "John Wick",
    "Scream",
    "Dodgeball",
    "The Help",
    "Mrs. Doubtfire",
    "Minions"

  ]

  useEffect(() => {
    async function fetchMovieDetails() {
      try {
        const newMovieListArray = []
        for (let movie of startMovieArr) {
          const response = await axios.get(`http://www.omdbapi.com/?apikey=acaf0045&s=${movie}`)

          newMovieListArray.push(response.data.Search[0]);
        }
        setMovieList(newMovieListArray);

      } catch (error) {
        console.log(error)
      }
    }
    fetchMovieDetails()
  }, [])

  const handleOnSearch = async () => {
    try {
      const response = await axios.get(`http://www.omdbapi.com/?apikey=acaf0045&s=${movieInput}&page=1`);
      setMovieList(response.data.Search || []);
      setPageNum(1);
      setHasSearched(true);
    } catch (error) {
      console.error(error);
    }
  };

  const handleNext = async () => {
    try {
      const nextPage = pageNum + 1;
      const response = await axios.get(`http://www.omdbapi.com/?apikey=acaf0045&s=${movieInput}&page=${nextPage}`);
      setMovieList(response.data.Search || []);
      setPageNum(nextPage);
    } catch (error) {
      console.error(error);
    }
  };

  const handlePrev = async () => {
    if (pageNum > 1) {
      try {
        const prevPage = pageNum - 1;
        const response = await axios.get(`http://www.omdbapi.com/?apikey=acaf0045&s=${movieInput}&page=${prevPage}`);
        setMovieList(response.data.Search || []);
        setPageNum(prevPage);
      } catch (error) {
        console.error(error);
      }
    }
  };

  return (
    <BrowserRouter>
      <Nav
        user={user}
        handleLogout={handleLogout}
        movieInput={movieInput}
        setMovieInput={setMovieInput}
        handleOnSearch={handleOnSearch}
        handleNext={handleNext}
        handlePrev={handlePrev}
        hasSearched={hasSearched}
        pageNum={pageNum}
      />
      <Routes>
        <Route path='/' element={<Home />} />
        <Route path='/sign-up' element={<SignUp />} />
        <Route path='/login' element={user ? <Navigate to='/movie'/> :  <Login handleLogin={handleLogin} />} />
        <Route path='/movie' element={
          <PrivateRoute>
            <Movie movieList={movieList} />
          </PrivateRoute>
        } />
        <Route path='/profile'
          element={
            <PrivateRoute>
              <Profile user={user} />
            </PrivateRoute>
          } /> 
          <Route path='/movie-details/:id' element={<MovieDetail/>} />
      </Routes>
     
    </BrowserRouter>
  )
}

export default MainRouter
// props cannot pass upward only downward;

// private routes ability to stop somene from accessing a page they are not supposed to be at.   

