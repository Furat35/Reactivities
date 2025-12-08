import {
  Avatar,
  Box,
  List,
  ListItem,
  ListItemAvatar,
  ListItemText,
  Typography,
} from "@mui/material";

function ActivityDetailSidebar() {
  return (
    <>
      <Typography
        variant="h6"
        component="div"
        sx={{
          backgroundColor: "#3a50ddd7",
          borderRadius: "5px 5px 0 0",
          padding: 1,
        }}
      >
        <ListItemText
          primary="Chat about this event"
          sx={{ textAlign: "center", color: "white" }}
        />
      </Typography>
      <List
        sx={{
          width: "100%",
          bgcolor: "background.paper",
          border: "1px solid lightgray",
          borderTop: "none",
          borderBottomLeftRadius: 1,
          borderRadius: "0 0 5px 5px",
          padding: 0,
        }}
      >
        <ListItem>
          <Box
            sx={{
              display: "flex",
              flexDirection: "row",
              alignItems: "center",
            }}
          >
            <ListItemAvatar>
              <Avatar alt="Remy Sharp" src="/static/images/avatar/1.jpg" />
            </ListItemAvatar>
            <ListItemText
              primary={
                <>
                  <Typography
                    component="span"
                    variant="body1"
                    justifyContent="space-between"
                    sx={{
                      color: "#0016a5ff",
                      display: "inline",
                      fontWeight: "bold",
                    }}
                  >
                    Ali Connors
                  </Typography>
                </>
              }
            />
          </Box>
          <ListItemText
            sx={{ textAlign: "end" }}
            primary={
              <>
                <Typography
                  component="span"
                  sx={{
                    backgroundColor: "#f3902dff",
                    padding: "4px 8px",
                    color: "white",
                    fontSize: "0.7rem",
                    marginLeft: "15px",
                    borderRadius: 1,
                  }}
                >
                  Host
                </Typography>
              </>
            }
          />
        </ListItem>
      </List>
    </>
  );
}

export default ActivityDetailSidebar;
