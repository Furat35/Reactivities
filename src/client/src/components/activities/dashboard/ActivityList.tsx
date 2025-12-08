import { Box } from "@mui/material";
import { ActivityCard } from "./ActivityCard";
import { useActivities } from "../../../helpers/custom-hooks/useActivities";

export function ActivityList() {
  const { activities } = useActivities();
  if (activities.isLoading) return <div>Loading...</div>;
  if (activities.isError) return <div>Error loading activities</div>;
  const list = activities.data ?? [];

  return (
    <>
      <Box>
        {list.length > 0 &&
          list?.map((a) => (
            <Box key={a.id} sx={{ marginTop: 2 }}>
              <ActivityCard activity={a} />
            </Box>
          ))}
      </Box>
    </>
  );
}
