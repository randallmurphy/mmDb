import { jwtDecode } from "jwt-decode";

import React from 'react'
import { removeAxiosAuthToken } from "./attachHeaders";

//function will gatekeep our info;
const checkIfUserIsAuth = () => {
     const jwt = window.localStorage.getItem('movieJwt');
      //decode that jwt;
      const currentUser = jwt ? jwtDecode(jwt) : null;
      //validate the exp;
      if(currentUser && currentUser.exp > (Date.now() / 1000 )){
        //its valid;
            return true;
        }else{
            removeAxiosAuthToken()
            return false;
        }
}

export default checkIfUserIsAuth
