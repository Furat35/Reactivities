import * as React from "react";
import List from "@mui/material/List";
import ListItem from "@mui/material/ListItem";
import Divider from "@mui/material/Divider";
import ListItemText from "@mui/material/ListItemText";
import ListItemAvatar from "@mui/material/ListItemAvatar";
import Avatar from "@mui/material/Avatar";
import Typography from "@mui/material/Typography";
import { TextField } from "@mui/material";

export default function ActivityDetailChat() {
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
        <ListItem sx={{ width: "100%" }} component="div">
          <ListItemText
            primary={
              <TextField
                fullWidth
                id="outlined-multiline-static"
                multiline
                rows={3}
                placeholder="Enter your comment (Enter to submit, SHIFT + Enter for new Line)"
              />
            }
          />
        </ListItem>
        <Divider variant="inset" component="li" />
        <ListItem alignItems="flex-start">
          <ListItemAvatar>
            <Avatar alt="Remy Sharp" src="/static/images/avatar/1.jpg" />
          </ListItemAvatar>
          <ListItemText
            primary={
              <React.Fragment>
                <Typography
                  component="h3"
                  variant="body1"
                  sx={{
                    color: "#0016a5ff",
                    display: "inline",
                    fontWeight: "bold",
                  }}
                >
                  Ali Connors
                </Typography>
                <Typography
                  component="span"
                  sx={{
                    color: "#a2a3a9ff",
                    fontSize: "0.7rem",
                    marginLeft: "15px",
                  }}
                >
                  2 hours ago
                </Typography>
              </React.Fragment>
            }
            secondary={
              <React.Fragment>
                {" — I'll be in your neighborhood doing errands this…"}
              </React.Fragment>
            }
          />
        </ListItem>
        <Divider variant="inset" component="li" />
        <ListItem alignItems="flex-start">
          <ListItemAvatar>
            <Avatar alt="Travis Howard" src="/static/images/avatar/2.jpg" />
          </ListItemAvatar>
          <ListItemText
            primary="Summer BBQ"
            secondary={
              <React.Fragment>
                <Typography
                  component="span"
                  variant="body2"
                  sx={{ color: "text.primary", display: "inline" }}
                >
                  to Scott, Alex, Jennifer
                </Typography>
                {" — Wish I could come, but I'm out of town this…"}
              </React.Fragment>
            }
          />
        </ListItem>
        <Divider variant="inset" component="li" />
        <ListItem alignItems="flex-start">
          <ListItemAvatar>
            <Avatar alt="Cindy Baker" src="/static/images/avatar/3.jpg" />
          </ListItemAvatar>
          <ListItemText
            primary="Oui Oui"
            secondary={
              <React.Fragment>
                <Typography
                  component="span"
                  variant="body2"
                  sx={{ color: "text.primary", display: "inline" }}
                >
                  Sandra Adams
                </Typography>
                {" — Do you have Paris recommendations? Have you ever…"}
              </React.Fragment>
            }
          />
        </ListItem>
      </List>
    </>
  );
}
