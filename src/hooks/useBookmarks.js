import { useQuery, useMutation, useQueryClient } from "@tanstack/react-query";
import { toast } from "react-toastify";
import api from "../utils/api";
import { STATIC_MOCK_EVENTS } from "../utils/constants";

export function useBookmarks() {
  return useQuery({
    queryKey: ["user-bookmarks"],
    queryFn: async () => {
      try {
        const { data } = await api.get("/user/bookmarks");
        return data;
      } catch {
        return STATIC_MOCK_EVENTS.filter((e) => e.is_bookmarked);
      }
    },
  });
}

export function useToggleBookmark() {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: async (eventId) => {
      try {
        const { data } = await api.post(`/events/${eventId}/bookmark`);
        return { eventId, ...data };
      } catch (err) {
        if (!err.response) {
          return { eventId, is_bookmarked: true };
        }
        throw err;
      }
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
