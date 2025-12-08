import Card from "@mui/material/Card";
import CardActions from "@mui/material/CardActions";
import CardContent from "@mui/material/CardContent";
import Button from "@mui/material/Button";
import Typography from "@mui/material/Typography";
import Box from "@mui/material/Box";
import { TextField } from "@mui/material";
import { useState } from "react";
import { useNavigate } from "react-router";
import { useActivities } from "../../../helpers/custom-hooks/useActivities";

export function ActivityCreate() {
  const { createActivity } = useActivities();
  const [activity, setActivity] = useState<Activity>({
    id: crypto.randomUUID(),
    title: "",
    description: "",
    category: "",
    date: new Date(Date.now()).toISOString().split("T")[0],
    city: "",
    venue: "",
    latitude: 0,
    longitude: 0,
    isCanceled: false,
  });
  const navigate = useNavigate();

  const handleInputChange = (event: React.ChangeEvent<HTMLInputElement>) => {
    const { name, value } = event.target;
    setActivity({ ...activity, [name]: value });
  };
  const handleFormSubmit = async () => {
    await createActivity.mutateAsync(activity);
    navigate(-1);
  };

  return (
    <Card>
      <CardContent>
        <Typography gutterBottom variant="h5" component="div">
          Create Activity
        </Typography>
        <Box
          component="form"
          sx={{ "& .MuiTextField-root": { marginTop: 1, width: "100%" } }}
          noValidate
          autoComplete="off"
        >
          <div>
            <TextField
              label="Title"
              name="title"
              value={activity.title}
              onChange={handleInputChange}
            />
            <TextField
              label="Description"
              name="description"
              value={activity.description}
              onChange={handleInputChange}
              multiline
              fullWidth
              rows={4}
            />
          </div>
          <div style={{ display: "flex", justifyContent: "space-between" }}>
            <TextField
              label="Category"
              name="category"
              value={activity.category}
              onChange={handleInputChange}
              style={{ width: "49%" }}
            />
            <TextField
              name="date"
              type="date"
              value={activity.date}
              onChange={handleInputChange}
              style={{ width: "49%" }}
            />
          </div>
          <div style={{ display: "flex", justifyContent: "space-between" }}>
            <TextField
              label="City"
              name="city"
              value={activity.city}
              onChange={handleInputChange}
              style={{ width: "49%" }}
            />
            <TextField
              label="Venue"
              name="venue"
              value={activity.venue}
              onChange={handleInputChange}
              style={{ width: "49%" }}
            />
          </div>
        </Box>
      </CardContent>
      <CardActions sx={{ justifyContent: "flex-end" }}>
        <Button size="small" color="secondary" onClick={() => navigate(-1)}>
          Cancel
        </Button>
        <Button
          size="small"
          variant="contained"
          color="success"
          onClick={handleFormSubmit}
        >
          Submit
        </Button>
      </CardActions>
    </Card>
  );
}
