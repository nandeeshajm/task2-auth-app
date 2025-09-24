import React from 'react';
import AppBar from '@mui/material/AppBar';
import Toolbar from '@mui/material/Toolbar';
import Typography from '@mui/material/Typography';
import Container from '@mui/material/Container';
import Box from '@mui/material/Box';
import Button from '@mui/material/Button';
import Stack from '@mui/material/Stack';



export default function LandingPage() {
  return (
    <Box sx={{ minHeight: '100vh', bgcolor: '#fff' }}>
      <AppBar position="static" color="transparent" elevation={0}>
        <Toolbar sx={{ justifyContent: 'center' }}>
          <Typography variant="h6" component="div" sx={{ fontWeight: 600 }}>
            {/* You can put a small logo or leave blank */}
          </Typography>
        </Toolbar>
      </AppBar>

      <Container maxWidth="md">
        <Box
          sx={{
            minHeight: '70vh',
            display: 'flex',
            flexDirection: 'column',
            alignItems: 'center',
            justifyContent: 'center',
            textAlign: 'center',
            px: 2,
          }}
        >
          <Typography
            variant="h3"
            component="h1"
            gutterBottom
            sx={{ fontWeight: 600, letterSpacing: '-0.5px' }}
          >
            Welcome
          </Typography>

          <Typography variant="body1" sx={{ mb: 3, color: 'text.secondary' }}>
            Please Sign Up or Sign In to continue
          </Typography>

          <Stack direction="row" spacing={2} justifyContent="center">
            <Button
              variant="outlined"
              size="medium"
              sx={{ px: 3, textTransform: 'none' }}
              onClick={() => {
                // navigate to signup route
                window.location.href = '/signup';
              }}
            >
              Sign Up
            </Button>

            <Button
              variant="contained"
              size="medium"
              sx={{ px: 3, textTransform: 'none' }}
              onClick={() => {
                // navigate to signin route
                window.location.href = '/signin';
              }}
            >
              Sign In
            </Button>
          </Stack>
        </Box>
      </Container>

     
    </Box>
  );
}
