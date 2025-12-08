import * as React from "react";
import ListSubheader from "@mui/material/ListSubheader";
import List from "@mui/material/List";
import ListItemButton from "@mui/material/ListItemButton";
import ListItemText from "@mui/material/ListItemText";
import { LocalizationProvider } from "@mui/x-date-pickers/LocalizationProvider";
import { AdapterDayjs } from "@mui/x-date-pickers/AdapterDayjs";
import { DateCalendar } from "@mui/x-date-pickers/DateCalendar";
import dayjs, { Dayjs } from "dayjs";
import type { PickerValue } from "@mui/x-date-pickers/internals";
import FilterListIcon from "@mui/icons-material/FilterList";

export function ActivityFilterSidebar() {
  let selectedDate: Dayjs | null | undefined;
  const filterNames = [
    { text: "AllEvents", value: 0 },
    { text: "ImGoing", value: 1 },
    { text: "ImHosting", value: 2 },
  ];
  const selectedDateChanged = (newVal: PickerValue) => {
    if (!newVal) return;
    selectedDate = newVal!;
  };

  return (
    <>
      <List
        sx={{
          width: "100%",
          bgcolor: "rgba(122, 121, 121, 0.06)",
          borderRadius: 1,
        }}
        component="nav"
      >
        <ListItemButton sx={{ marginLeft: 2 }}>
          <FilterListIcon></FilterListIcon>
          <ListItemText
            sx={{ marginLeft: 1, fontSize: "2rem" }}
            primary="Filters"
          />
        </ListItemButton>
        {filterNames.map((filter: { text: string; value: number }) => (
          <ListItemButton key={filter.value}>
            <ListItemText sx={{ marginLeft: 2 }} primary={filter.text} />
          </ListItemButton>
        ))}
      </List>
      <LocalizationProvider dateAdapter={AdapterDayjs}>
        <DateCalendar
          sx={{
            margin: 0,
            marginTop: 2,
            width: "100%",
            backgroundColor: "rgba(122, 121, 121, 0.06)",
            borderRadius: 1,
          }}
          defaultValue={dayjs(Date.now())}
          value={selectedDate}
          onChange={(newVal) => selectedDateChanged(newVal)}
        />
      </LocalizationProvider>
    </>
  );
}
