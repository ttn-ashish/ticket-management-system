import { Typography, Grid, Card, CardContent, Button } from '@mui/material';
import { Link as RouterLink } from 'react-router-dom';

const DashboardPage = () => (
  <>
    <Typography variant="h4" gutterBottom>
      Dashboard
    </Typography>
    <Typography color="text.secondary" sx={{ mb: 3 }}>
      Manage support tickets — create, assign, track status, and collaborate via comments.
    </Typography>
    <Grid container spacing={2}>
      <Grid size={{ xs: 12, sm: 6 }}>
        <Card>
          <CardContent>
            <Typography variant="h6" gutterBottom>
              View Tickets
            </Typography>
            <Typography variant="body2" color="text.secondary" sx={{ mb: 2 }}>
              Browse, search, and filter all support tickets.
            </Typography>
            <Button variant="contained" component={RouterLink} to="/tickets">
              Go to Tickets
            </Button>
          </CardContent>
        </Card>
      </Grid>
      <Grid size={{ xs: 12, sm: 6 }}>
        <Card>
          <CardContent>
            <Typography variant="h6" gutterBottom>
              Create Ticket
            </Typography>
            <Typography variant="body2" color="text.secondary" sx={{ mb: 2 }}>
              Report a new support issue.
            </Typography>
            <Button variant="contained" component={RouterLink} to="/tickets/new">
              Create Ticket
            </Button>
          </CardContent>
        </Card>
      </Grid>
    </Grid>
  </>
);

export default DashboardPage;
