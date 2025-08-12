import Axios from "./Axios";

// function that attaches the jwt to the request;
export const setAxiosAuthToken = (jwt) =>{
    Axios.defaults.headers.common.Authorization = `Bearer ${jwt}`
}

export const removeAxiosAuthToken = () =>{
    Axios.defaults.headers.common.Authorization 
}