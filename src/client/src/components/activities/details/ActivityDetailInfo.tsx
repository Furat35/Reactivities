import List from "@mui/material/List";
import ListItem from "@mui/material/ListItem";
import ListItemText from "@mui/material/ListItemText";
import ListItemAvatar from "@mui/material/ListItemAvatar";
import Avatar from "@mui/material/Avatar";
import DateRangeIcon from "@mui/icons-material/DateRange";
import LocationOnIcon from "@mui/icons-material/LocationOn";
import { Divider } from "@mui/material";
import { formatDateTime } from "../../../helpers/date";
import ErrorOutlineIcon from "@mui/icons-material/ErrorOutline";
type Props = {
  activity: Activity;
};

export function ActivityDetailInfo({ activity }: Props) {
  return (
    <List sx={{ width: "100%", maxWidth: 360, bgcolor: "background.paper" }}>
      <ListItem>
        <ListItemAvatar>
          <Avatar>
            <ErrorOutlineIcon />
          </Avatar>
        </ListItemAvatar>
        <ListItemText primary={"Activity 1 month in future"} />
      </ListItem>
      <Divider></Divider>
      <ListItem>
        <ListItemAvatar>
          <Avatar>
            <DateRangeIcon />
          </Avatar>
        </ListItemAvatar>
        <ListItemText primary={formatDateTime(activity.date)} />
      </ListItem>
      <Divider></Divider>
      <ListItem>
        <ListItemAvatar>
          <Avatar>
            <LocationOnIcon />
          </Avatar>
        </ListItemAvatar>
        <ListItemText primary={activity.city} />
      </ListItem>
    </List>
  );
}
