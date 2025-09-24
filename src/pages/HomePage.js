import { useContext } from "react";
import { AuthContext } from "../context/AuthContext";
import { useNavigate } from "react-router-dom";


import { Card, CardContent, Typography, Button, Box } from "@mui/material";

export default function HomePage() {
  const { user, logout } = useContext(AuthContext);
  const navigate = useNavigate();

  const handleLogout = () => {
    logout();
    navigate("/signin");
  };  

  return (
    <Box
      display="flex"
      justifyContent="center"
      alignItems="center"
      minHeight="100vh"
      bgcolor="#f5f5f5"
    >
      <Card sx={{ minWidth: 300, padding: 3, textAlign: "center", boxShadow: 3 }}>
        <CardContent>
          <Typography variant="h4" gutterBottom>
            Home Page 
          </Typography>
           <Typography variant="body1" color="text.secondary" gutterBottom>
            user: {user?.name}
          </Typography>
          <Typography variant="body1" color="text.secondary" gutterBottom>
            Phone: {user?.phone}
          </Typography>
          
          <Button
            variant="contained"
            color="primary"
            onClick={handleLogout}
            sx={{ mt: 2 }}
          >
            Sign Out
          </Button>
        </CardContent>
      </Card>
    </Box>
  );
}
