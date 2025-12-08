import { Box, Button, Card, Typography } from "@mui/material";
import { formatDateTime } from "../../../helpers/date";
import { useNavigate } from "react-router";

type Props = {
  activity: Activity;
};

export function ActivityDetailHeader({ activity }: Props) {
  const navigate = useNavigate();

  return (
    <Card
      sx={{
        position: "relative",
        height: 240,
        backgroundImage: `url(/images/categoryImages/${activity.category}.jpg)`,
        backgroundSize: "cover",
        backgroundPosition: "center",
        color: "white",
      }}
    >
      <Box
        sx={{
          position: "absolute",
          inset: 0,
          backgroundColor: "rgba(0,0,0,0.45)",
          zIndex: 0,
        }}
      />

      <Box
        sx={{
          position: "relative",
          zIndex: 1,
          height: "100%",
          display: "flex",
          flexDirection: "row",
          justifyContent: "space-between",
          alignContent: "end", // ⬅️ pushes content to the bottom
          p: 2,
        }}
      >
        <Box
          sx={{
            display: "flex",
            flexDirection: "column",
            justifyContent: "end",
          }}
        >
          <Typography variant="h5" sx={{ color: "white" }}>
            {activity.title}
          </Typography>

          <Typography sx={{ fontSize: "0.9rem", opacity: 0.9 }}>
            {formatDateTime(activity.date)}
          </Typography>

          <Typography sx={{ fontSize: "0.9rem", opacity: 0.9 }}>
            Hosted by Bob
          </Typography>
        </Box>

        <Box
          mt={2}
          sx={{
            display: "flex",
            direction: "row",
            justifyContent: "space-between",
            alignItems: "end",
          }}
        >
          <Button
            variant="contained"
            color="success"
            sx={{ height: "40px", marginRight: 1, display: "block" }}
            onClick={() => navigate(`/activity-edit/${activity.id}`)}
          >
            Edit
          </Button>
          <Button
            variant="contained"
            color="secondary"
            sx={{ height: "40px", marginRight: 1, display: "block" }}
            onClick={() => navigate("/")}
          >
            Cancel
          </Button>
        </Box>
      </Box>
    </Card>
  );
}
