import React, { useState } from 'react'
import './Login.css'
import axios from 'axios';
import { isEmail } from 'validator';
import { useNavigate, } from 'react-router-dom';
import { jwtDecode } from 'jwt-decode';


const Login = ({ handleLogin }) => {
  const [email, setEmail] = useState('')
  const [password, setPassword] = useState('');
  const [errors, setErrors] = useState({});
  const navigate = useNavigate();



  const handleOnSubmit = async (event) => {
    event.preventDefault();
    const newErrors = {};



    if (!email) {
      newErrors.emailError = 'email must have a value';
    } else if (!isEmail(email)) {
      newErrors.emailError = 'email is not valid';
    }
    if (!password) {
      newErrors.passwordError = 'password is not valid'
    } else if (password.length < 8) {
      newErrors.passwordError = 'password is not strong enough'
    }

    setErrors(newErrors);

    if (Object.keys(errors).length === 0) {
      //make call to backend using axios;
      // need try catch every time we call to backend;
      try {
        const response = await axios
          .post("http://localhost:3000/api/users/login", {
            email,
            password
          })
        console.log(response.data)// give us back the user object we created;

        window.localStorage.setItem('movieJwt', response.data.payload)

        setEmail('')
        setPassword('')

        const user = jwtDecode(response.data.payload);
        handleLogin(user);
        navigate('/movie')


      } catch (error) {
        console.log(error);
      }
    }

  }

  return (
    <div className="container">
      <div className="form-text">Login</div>
      <div className="form-div">
        <form className="form" onSubmit={handleOnSubmit}>
          <div className="form-group-block">
            <div className="block-container">
              <label htmlFor="email">Email</label>
              <input
                type="text"
                id="email"
                placeholder='Email'
                name="email"
                onChange={e => setEmail(e.target.value)}
              />
              <div className="errorMessage">
                {errors.emailError}
              </div>
            </div>
          </div>
          <div className="form-group-block">
            <div className="block-container">
              <label htmlFor="password">Password</label>
              <input
                type="password"
                id="password"
                name="password"
                onChange={e => setPassword(e.target.value)}
              />
              <div className="errorMessage">
                {errors.passwordError}
              </div>
            </div>
          </div>
          <div className="button-container">
            <button type="submit">Submit</button>
          </div>
        </form>
      </div>
    </div>
  )
}

export default Login


//homework hook up error messages for login page using axios async await log the jwt to the console after signing in;

