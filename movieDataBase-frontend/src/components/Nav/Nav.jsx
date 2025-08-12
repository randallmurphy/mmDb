
import './Nav.css'
import AppBar from '@mui/material/AppBar';
import Box from '@mui/material/Box';
import Toolbar from '@mui/material/Toolbar';
import Typography from '@mui/material/Typography';
import Button from '@mui/material/Button';
import IconButton from '@mui/material/IconButton';
import MenuIcon from '@mui/icons-material/Menu';
import { Link, NavLink } from 'react-router-dom';
import {
  TextField,
  InputAdornment
} from '@mui/material';
import SearchIcon from '@mui/icons-material/Search';

export default function Nav({
  user,
  handleLogout,
  movieInput,
  setMovieInput,
  handleOnSearch,
  handleNext,
  handlePrev,
  hasSearched,
  pageNum
}) {
  return (
    <Box sx={{ flexGrow: 1 }}>
      <AppBar
        position="static"
        sx={{
          width: '100vw',
          position: 'absolute',
          top: 0,
          left: 0,
          backgroundColor: 'black',
        }}
      >
        <Toolbar sx={{ justifyContent: 'space-between' }}>
          <Box sx={{ display: 'flex', alignItems: 'center' }}>
            <IconButton size="large" edge="start" color="inherit" sx={{ mr: 2 }}>
              <MenuIcon />
            </IconButton>
            <Typography variant="h6" component={Link} to="/" sx={{ color: 'white', textDecoration: 'none', mr: 2 }}>
              Home
            </Typography>
          
          {hasSearched && (
             
                <Button 
                  variant="outlined"
                  size="small"
                  onClick={handlePrev}
                  disabled={pageNum === 1}
                >
                  Prev
                </Button>
                
            )}
        
            <TextField
              placeholder="Search for movie..."
              variant="outlined"
              value={movieInput}
              onChange={(e) => setMovieInput(e.target.value)}
              onKeyUp={(e) => {
                if (e.key === 'Enter') handleOnSearch();
              }}
              sx={{
                backgroundColor: 'black',
                width: '250px',
                '& input': { color: 'white' },
                '& .MuiOutlinedInput-root': {
                  '& fieldset': { borderColor: '#1976d2' },
                  '&:hover fieldset': { borderColor: '#1565c0' },
                  '&.Mui-focused fieldset': { borderColor: '#1976d2' },
                },
              }}
              InputProps={{
                endAdornment: (
                  <InputAdornment position="end">
                    <IconButton onClick={handleOnSearch} edge="end">
                      <SearchIcon color="primary" />
                    </IconButton>
                  </InputAdornment>
                ),
              }}
            />

            {hasSearched && (
              
                
                <Button
                  variant="outlined"
                  size="small"
                  onClick={handleNext}
                >
                  Next
                </Button>
              
            )}
          </Box>

          {user ? (
            <Box sx={{ display: 'flex', alignItems: 'center', gap: 2 }}>
              <Button
              component={NavLink}
                to={'/profile'}
                color="inherit"
                sx={{ color: 'white', textTransform: 'none' }}
              >
                {user.username}
              </Button>
              <Button
                component={NavLink}
                to={'/login'}
                color="inherit"
                onClick={handleLogout}
                sx={{ color: 'white', textTransform: 'none' }}
              >
                Logout
              </Button>
            </Box>
          ) : (
            <Box sx={{ display: 'flex', gap: 2 }}>
              <Button component={Link} to="/sign-up" sx={{ color: 'white', textTransform: 'none' }}>
                Sign-up
              </Button>
              <Button component={Link} to="/login" sx={{ color: 'white', textTransform: 'none' }}>
                Login
              </Button>
            </Box>
          )}
        </Toolbar>
      </AppBar>
    </Box>
  );
}
