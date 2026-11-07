import { useQuery, useMutation, useQueryClient } from "@tanstack/react-query";
import { toast } from "react-toastify";
import api from "../utils/api";

export function useBookmarks() {
  return useQuery({
    queryKey: ["user-bookmarks"],
    queryFn: async () => {
      const { data } = await api.get("/user/bookmarks");
      return data;
    },
  });
}

export function useToggleBookmark() {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: async (eventId) => {
      const { data } = await api.post(`/events/${eventId}/bookmark`);
      return { eventId, ...data };
    },
    onSuccess: (data) => {
      if (data.is_bookmarked) {
        toast.success("Event bookmarked successfully!");
      } else {
        toast.info("Removed from saved workshops.");
      }
      queryClient.invalidateQueries({ queryKey: ["user-bookmarks"] });
      queryClient.invalidateQueries({ queryKey: ["event", String(data.eventId)] });
      queryClient.invalidateQueries({ queryKey: ["events"] });
    },
    onError: (error) => {
      const message =
        error.response?.data?.message || "Failed to update bookmark";
      toast.error(message);
    },
  });
}

export default useBookmarks;

