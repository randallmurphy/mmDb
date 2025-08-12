import React from 'react'
import checkIfUserIsAuth from '../../utils/checkIfUserIsAuth'
import { Navigate } from 'react-router-dom';

const PrivateRoute = ({children}) => {
    //console.log(children)
  if(checkIfUserIsAuth()){
    //render the page if true;
    return children;
  }else{
    //send to another page;
     return <Navigate to="/login" replace />; // redirect to login if not auth
  }
}

export default PrivateRoute


//we have access to the children of components;