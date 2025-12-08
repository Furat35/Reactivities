import { Box, Container } from "@mui/material";
import { Navbar } from "../../components/shared/Navbar";
import { ActivityDetailHeader } from "../../components/activities/details/ActivityDetailHeader";
import ActivityDetailSidebar from "../../components/activities/details/ActivityDetailSidebar";
import ActivityDetailChat from "../../components/activities/details/ActivityDetailChat";
import { ActivityDetailInfo } from "../../components/activities/details/ActivityDetailInfo";
import { useParams } from "react-router";
import { useActivities } from "../../helpers/custom-hooks/useActivities";

export function ActivityDetailPage() {
  const activityId = useParams().id;
  const { getActivityById } = useActivities({ activityId });

  if (getActivityById.isLoading) return <div>Loading...</div>;
  else if (getActivityById.isError) return <div>Error occured</div>;
  else if (!getActivityById.data) return <div>Activity not found!</div>;

  const activity = getActivityById.data;

  return (
    <>
      <Navbar />
      <Container sx={{ marginTop: 2 }}>
        <Box sx={{ display: "flex", marginBottom: 2 }}>
          <Box sx={{ width: "55%", marginRight: "auto" }}>
            <Box>
              <ActivityDetailHeader activity={activity} />
            </Box>
            <Box
              sx={{
                marginTop: 1,
                border: "1px solid lightgray",
                padding: 1,
                borderRadius: 1,
              }}
            >
              <ActivityDetailInfo activity={activity} />
            </Box>
            <Box sx={{ marginTop: 1 }}>
              <ActivityDetailChat />
            </Box>
          </Box>
          {
            <Box sx={{ width: "43%", marginTop: 0, marginLeft: "auto" }}>
              <ActivityDetailSidebar />
            </Box>
          }
        </Box>
      </Container>
    </>
  );
}
