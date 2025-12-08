import { Navbar } from "../../components/shared/Navbar";
import { ActivityList } from "../../components/activities/dashboard/ActivityList";
import { Box, Container } from "@mui/material";
import { ActivityFilterSidebar } from "../../components/activities/dashboard/ActivityFilterSidebar";
export function ActivityDashboardPage() {
  return (
    <>
      <Navbar />
      <Container>
        <Box sx={{ display: "flex", marginBottom: 2 }}>
          <Box sx={{ width: "65%", marginRight: "auto" }}>
            {<ActivityList />}
          </Box>
          {
            <Box sx={{ width: "33%", marginTop: 2, marginLeft: "auto" }}>
              <ActivityFilterSidebar></ActivityFilterSidebar>
            </Box>
          }
        </Box>
      </Container>
    </>
  );
}
