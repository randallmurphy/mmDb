import axios from "axios";
//working on headers;
//create the axios instance
const Axios = axios.create({
    baseURL: 'http://localhost:3000/api', //we dont have to repeat this
    timeout: 50000  // shut request off after 50s
})

export default Axios