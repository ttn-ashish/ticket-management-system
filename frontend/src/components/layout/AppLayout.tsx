import { AppBar, Box, Container, Toolbar, Typography, Select, MenuItem, Button } from '@mui/material';
import { Link as RouterLink, Outlet } from 'react-router-dom';
import { useUserContext } from '../../context/UserContext';

const Navbar = () => {
  const { users, currentUser, setCurrentUser } = useUserContext();

  return (
    <AppBar position="static">
      <Toolbar>
        <Typography variant="h6" sx={{ flexGrow: 1 }}>
          <RouterLink to="/" style={{ color: 'inherit', textDecoration: 'none' }}>
            Ticket Management
          </RouterLink>
        </Typography>
        <Button color="inherit" component={RouterLink} to="/tickets">
          Tickets
        </Button>
        <Button color="inherit" component={RouterLink} to="/tickets/new">
          Create
        </Button>
        {currentUser && (
          <Box sx={{ ml: 2, display: 'flex', alignItems: 'center', gap: 1 }}>
            <Typography variant="body2">Acting as:</Typography>
            <Select
              size="small"
              value={currentUser._id}
              onChange={(e) => {
                const user = users.find((u) => u._id === e.target.value);
                if (user) setCurrentUser(user);
              }}
              sx={{ color: 'white', '.MuiOutlinedInput-notchedOutline': { borderColor: 'rgba(255,255,255,0.3)' } }}
            >
              {users.map((u) => (
                <MenuItem key={u._id} value={u._id}>
                  {u.name}
                </MenuItem>
              ))}
            </Select>
          </Box>
        )}
      </Toolbar>
    </AppBar>
  );
};

const AppLayout = () => (
  <>
    <Navbar />
    <Container maxWidth="lg" sx={{ py: 3 }}>
      <Outlet />
    </Container>
  </>
);

export default AppLayout;
