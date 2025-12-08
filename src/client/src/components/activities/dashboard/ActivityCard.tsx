import Card from "@mui/material/Card";
import Button from "@mui/material/Button";
import Typography from "@mui/material/Typography";
import { formatDateTime } from "../../../helpers/date";
import { useNavigate } from "react-router";
import { Avatar, Box, Divider } from "@mui/material";
import AccessTimeIcon from "@mui/icons-material/AccessTime";
import PersonIcon from "@mui/icons-material/Person";
import LocationOnIcon from "@mui/icons-material/LocationOn";

type Prop = {
  activity: Activity;
};

export function ActivityCard({ activity }: Prop) {
  const navigation = useNavigate();

  return (
    <>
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
            <Box
              sx={{
                display: "flex",
                justifyContent: "space-between",
              }}
            >
              <Avatar sx={{ marginRight: 1, height: "100%", width: "50px" }}>
                <PersonIcon />
              </Avatar>
              <div>
                <Typography variant="h5" sx={{ color: "white" }}>
                  {activity.title}
                </Typography>
                <Typography sx={{ fontSize: "0.9rem", opacity: 0.9 }}>
                  Hosted by Bob
                </Typography>
              </div>
            </Box>
            <Divider
              color="white"
              sx={{ marginTop: 1, marginBottom: 1 }}
            ></Divider>
            <div>
              <Typography
                variant="body1"
                sx={{ fontSize: "0.9rem", opacity: 0.9 }}
              >
                <AccessTimeIcon
                  sx={{
                    marginRight: "3px",
                    fontSize: "1rem",
                  }}
                ></AccessTimeIcon>
                <span>{formatDateTime(activity.date)}</span>
                <LocationOnIcon
                  sx={{
                    marginLeft: 2,
                    marginRight: "3px",
                    fontSize: "1rem",
                  }}
                ></LocationOnIcon>
                <span>{activity.city}</span>
              </Typography>
            </div>
            <Divider
              color="white"
              sx={{ marginTop: 1, marginBottom: 1 }}
            ></Divider>

            <Typography
              variant="body1"
              sx={{
                fontSize: "0.9rem",
                opacity: 0.9,
                backgroundColor: "rgba(122, 121, 121, 0.5)",
                borderRadius: 2,
                padding: 1,
                paddingLeft: 2,
              }}
            >
              Attendees go here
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
              color="primary"
              sx={{ height: "40px", marginRight: 1, display: "block" }}
              onClick={() => navigation(`/details/${activity.id}`)}
            >
              View
            </Button>
          </Box>
        </Box>
      </Card>
    </>
  );
}
