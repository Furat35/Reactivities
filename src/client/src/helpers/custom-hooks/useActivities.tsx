import { useMutation, useQuery, useQueryClient } from "@tanstack/react-query";
import { axiosInstance } from "../axios";

type Params = {
  activityId?: string;
};

export const useActivities = ({ activityId }: Params = {}) => {
  const qc = useQueryClient();
  const activities = useQuery({
    queryKey: ["activities"],
    queryFn: async () => {
      const res = await axiosInstance.get<Activity[]>("/api/activities");
      return res.data;
    },
    staleTime: 1000 * 60 * 5, // cache for 5 minutes
  });

  const getActivityById = useQuery({
    queryKey: ["activity", activityId],
    queryFn: async () => {
      const res = await axiosInstance.get<Activity>(
        `/api/activities/${activityId}`
      );
      return res.data;
    },
    staleTime: 1000 * 60 * 2,
    enabled: !!activityId,
  });

  const createActivity = useMutation({
    mutationFn: async (activity: Activity) =>
      axiosInstance.post("/api/activities", activity),
    onSuccess: () => {
      qc.invalidateQueries({ queryKey: ["activities"] });
    },
  });

  const editActivity = useMutation({
    mutationFn: async (activity: Activity) =>
      axiosInstance.put(`/api/activities`, activity),
    onSuccess: () => {
      qc.invalidateQueries({ queryKey: ["activities"] });
    },
  });

  const deleteActivity = useMutation({
    mutationFn: async (id: string) =>
      axiosInstance.delete(`/api/activities/${id}`),
    onSuccess: () => {
      qc.invalidateQueries({ queryKey: ["activities"] });
    },
  });

  return {
    activities,
    getActivityById,
    createActivity,
    editActivity,
    deleteActivity,
  };
};
