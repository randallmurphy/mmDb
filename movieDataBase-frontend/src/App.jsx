// building a Create account page;
// react-router make multiple page applications, a way of holding on to multiple pages; cycle through pages depending on where people click;
//build a responsive database app;
//private routes or gatekeep things for people who are logged in and given certian access only if logged in;
//save jwt to browser as cache;

// import React from 'react'
// import Nav from './components/Nav/Nav'
// import Login from './components/Login/Login'
// import SignUp from './components/SignUp/SignUp'
import { useEffect, useState } from 'react'
import MainRouter from './MainRouter'
import { jwtDecode } from 'jwt-decode';
import { removeAxiosAuthToken, setAxiosAuthToken } from './utils/attachHeaders';

const App = () => {

  const [user, setUser] = useState(null);
  
  useEffect(() => { // runs every time our app refreshes
      // install jwt-decode;
      //look for a jwt
      const jwt = window.localStorage.getItem('movieJwt');
      //decode that jwt;
      const currentUser = jwt ? jwtDecode(jwt) : null;
      //validate the exp;
      if(currentUser && currentUser.exp > (Date.now() / 1000 )){
        //its valid;
        setAxiosAuthToken(jwt)
        setUser({
          id: currentUser.id,
          username: currentUser.username,
          email: currentUser.email
        })
      }

      //save to state as user;
      



  }, [])// run once leave array empty;
  
  const handleLogin = (user) => {
    setUser(user)
  }
  const handleLogout = () => {
    setUser(null);
    window.localStorage.removeItem('movieJwt');
    removeAxiosAuthToken()
  }

  return (
    <MainRouter user={ user } handleLogout={handleLogout} handleLogin={handleLogin}/> 
  )
}

export default App
