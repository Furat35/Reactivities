import Card from "@mui/material/Card";
import CardActions from "@mui/material/CardActions";
import CardContent from "@mui/material/CardContent";
import Button from "@mui/material/Button";
import Typography from "@mui/material/Typography";
import Box from "@mui/material/Box";
import { TextField } from "@mui/material";
import { useNavigate, useParams } from "react-router";
import { useEffect, useState } from "react";
import { useActivities } from "../../../helpers/custom-hooks/useActivities";

export function ActivityEditForm() {
  const activityId = useParams().id!;
  const { getActivityById, editActivity } = useActivities({ activityId });
  const navigate = useNavigate();

  const [editingActivity, setEditingActivity] = useState<Activity | null>(null);

  useEffect(() => {
    if (getActivityById.data) {
      setEditingActivity({
        ...getActivityById.data,
        date: getActivityById.data.date.split("T")[0],
      });
    }
  }, [getActivityById.data]);

  if (getActivityById.isLoading) return <div>Loading...</div>;
  if (getActivityById.isError) return <div>Error loading activity</div>;
  if (!editingActivity) return <div>Activity not found</div>;

  const handleInputChange = (event: React.ChangeEvent<HTMLInputElement>) => {
    const { name, value } = event.target;
    setEditingActivity({ ...editingActivity, [name]: value });
  };

  const handleFormSubmit = async () => {
    await editActivity.mutateAsync(editingActivity);
    navigate(`/details/${editingActivity.id}`);
  };

  return (
    <Card>
      <CardContent>
        <Typography gutterBottom variant="h5" component="div">
          Edit Activity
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
              value={editingActivity.title}
              onChange={handleInputChange}
            />
            <TextField
              label="Description"
              name="description"
              value={editingActivity.description}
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
              value={editingActivity.category}
              onChange={handleInputChange}
              style={{ width: "49%" }}
            />
            <TextField
              name="date"
              type="date"
              value={editingActivity.date}
              onChange={handleInputChange}
              style={{ width: "49%" }}
            />
          </div>
          <div style={{ display: "flex", justifyContent: "space-between" }}>
            <TextField
              label="City"
              name="city"
              value={editingActivity.city}
              onChange={handleInputChange}
              style={{ width: "49%" }}
            />
            <TextField
              label="Venue"
              name="venue"
              value={editingActivity.venue}
              onChange={handleInputChange}
              style={{ width: "49%" }}
            />
          </div>
        </Box>
      </CardContent>
      <CardActions sx={{ justifyContent: "flex-end" }}>
        <Button
          size="small"
          color="secondary"
          onClick={() => navigate(`/details/${editingActivity.id}`)}
        >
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
