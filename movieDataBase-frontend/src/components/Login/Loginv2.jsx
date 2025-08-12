import {
  Box,
  Typography,
  TextField,
  Button,
  Paper,
  InputAdornment,
  IconButton
} from '@mui/material';
import { Visibility, VisibilityOff } from '@mui/icons-material';
import { useState } from 'react';
import axios from 'axios';
import { jwtDecode } from 'jwt-decode';
import { useNavigate } from 'react-router-dom';
import Axios from '../../utils/Axios';
import { setAxiosAuthToken } from '../../utils/attachHeaders';

//take login try catch past in handleLogin;
//handle login async;
//import axios, useNavigate, jwtDecode;
//const navigate = useNavigate();
//destructure handleLogin;
//change name below to handleOnSubmit, change in onSubmit (line:70);

function Login({handleLogin}) {
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [showPassword, setShowPassword] = useState(false);
    const navigate = useNavigate();

  const togglePasswordVisibility = () => {
    setShowPassword((prev) => !prev);
  };

  const handleOnSubmit = async (e) => {
    e.preventDefault();
     try {
        const response = await Axios
          .post("http://localhost:3000/api/users/login", {
            email,
            password
          })
          const jwt = response.data.payload;
        console.log(response.data)// give us back the user object we created;

        window.localStorage.setItem('movieJwt', response.data.payload)
setAxiosAuthToken(jwt)
        setEmail('')
        setPassword('')

        const user = jwtDecode(response.data.payload);
        handleLogin(user);
        navigate('/movie')


      } catch (error) {
        console.log(error);
      }
    
    console.log('Login attempt:', { email, password });
    // Add your login logic here
  };

  return (
    <Box
      sx={{
        minHeight: '100vh',
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'center',
        backgroundColor: '#f5f5f5',
        padding: 2
      }}
    >
      <Paper
        elevation={3}
        sx={{
          padding: 4,
          width: '100%',
          maxWidth: 400,
          borderRadius: 2
        }}
      >
        <Typography variant="h4" sx={{ textAlign: 'center', mb: 3, fontWeight: 'bold' }}>
          Login
        </Typography>

        <Box component="form" onSubmit={handleOnSubmit}>
          <TextField
            fullWidth
            label="Email"
            type="email"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            margin="normal"
            variant="outlined"
            required
            sx={{ mb: 2 }}
          />

          <TextField
            fullWidth
            label="Password"
            type={showPassword ? 'text' : 'password'}
            value={password}
            onChange={(e) => setPassword(e.target.value)}
            margin="normal"
            variant="outlined"
            required
            InputProps={{
              endAdornment: (
                <InputAdornment position="end">
                  <IconButton
                    onClick={togglePasswordVisibility}
                    edge="end"
                  >
                    {showPassword ? <VisibilityOff /> : <Visibility />}
                  </IconButton>
                </InputAdornment>
              ),
            }}
            sx={{ mb: 3 }}
          />

          <Button
            type="submit"
            fullWidth
            variant="contained"
            sx={{
              py: 1.5,
              fontSize: '1rem',
              textTransform: 'none',
              borderRadius: 2
            }}
          >
            Login
          </Button>
        </Box>
      </Paper>
    </Box>
  );
}

export default Login;

// import {
//   Box,
//   Typography,
//   TextField,
//   Button,
//   Paper,
//   InputAdornment,
//   IconButton
// } from '@mui/material';
// import { Visibility, VisibilityOff } from '@mui/icons-material';
// import { useState } from 'react';
// import axios from 'axios';
// import { jwtDecode } from 'jwt-decode';
// import { useNavigate } from 'react-router-dom';

// function Login({ handleLogin }) { // Accept handleLogin as a prop
//   const [email, setEmail] = useState('');
//   const [password, setPassword] = useState('');
//   const [showPassword, setShowPassword] = useState(false);
//   const navigate = useNavigate();

//   const togglePasswordVisibility = () => {
//     setShowPassword((prev) => !prev);
//   };

//   const handleOnSubmit = async (e) => {
//     e.preventDefault();
    
//     try {
//       const response = await axios.post("http://localhost:3000/api/users/login", {
//         email,
//         password
//       });
      
//       console.log(response.data); // give us back the user object we created

//       // Store JWT token in localStorage
//       window.localStorage.setItem('movieJwt', response.data.payload);

//       // Clear form
//       setEmail('');
//       setPassword('');

//       // Decode the JWT to get user info
//       const user = jwtDecode(response.data.payload);
      
//       // Call the handleLogin function passed as prop to update app state
//       handleLogin(user);
      
//       // Navigate to movie page
//       navigate('/movie');

//     } catch (error) {
//       console.log(error);
//       // You might want to show an error message to the user here
//     }
//   };

//   return (
//     <Box
//       sx={{
//         minHeight: '100vh',
//         display: 'flex',
//         alignItems: 'center',
//         justifyContent: 'center',
//         backgroundColor: '#f5f5f5',
//         padding: 2
//       }}
//     >
//       <Paper
//         elevation={3}
//         sx={{
//           padding: 4,
//           width: '100%',
//           maxWidth: 400,
//           borderRadius: 2
//         }}
//       >
//         <Typography variant="h4" sx={{ textAlign: 'center', mb: 3, fontWeight: 'bold' }}>
//           Login
//         </Typography>

//         <Box component="form" onSubmit={handleOnSubmit}>
//           <TextField
//             fullWidth
//             label="Email"
//             type="email"
//             value={email}
//             onChange={(e) => setEmail(e.target.value)}
//             margin="normal"
//             variant="outlined"
//             required
//             sx={{ mb: 2 }}
//           />

//           <TextField
//             fullWidth
//             label="Password"
//             type={showPassword ? 'text' : 'password'}
//             value={password}
//             onChange={(e) => setPassword(e.target.value)}
//             margin="normal"
//             variant="outlined"
//             required
//             InputProps={{
//               endAdornment: (
//                 <InputAdornment position="end">
//                   <IconButton
//                     onClick={togglePasswordVisibility}
//                     edge="end"
//                   >
//                     {showPassword ? <VisibilityOff /> : <Visibility />}
//                   </IconButton>
//                 </InputAdornment>
//               ),
//             }}
//             sx={{ mb: 3 }}
//           />

//           <Button
//             type="submit"
//             fullWidth
//             variant="contained"
//             sx={{
//               py: 1.5,
//               fontSize: '1rem',
//               textTransform: 'none',
//               borderRadius: 2
//             }}
//           >
//             Login
//           </Button>
//         </Box>
//       </Paper>
//     </Box>
//   );
// }

// export default Login;