import { useQuery, useMutation, useQueryClient } from "@tanstack/react-query";
import { toast } from "react-toastify";
import api from "../utils/api";

export function useOrganizerDashboard() {
  return useQuery({
    queryKey: ["organizer-dashboard"],
    queryFn: async () => {
      const { data } = await api.get("/organizer/dashboard");
      return data;
    },
  });
}

export function useCreateEvent() {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: async (eventData) => {
      const { data } = await api.post("/events", eventData);
      return data;
    },
    onSuccess: () => {
      toast.success("Event created successfully!");
      queryClient.invalidateQueries({ queryKey: ["events"] });
      queryClient.invalidateQueries({ queryKey: ["organizer-dashboard"] });
    },
    onError: (error) => {
      const message =
        error.response?.data?.message || "Failed to create event";
      toast.error(message);
    },
  });
}

export function useUpdateEvent(id) {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: async (eventData) => {
      const { data } = await api.patch(`/events/${id}`, eventData);
      return data;
    },
    onSuccess: () => {
      toast.success("Event updated successfully!");
      queryClient.invalidateQueries({ queryKey: ["events"] });
      queryClient.invalidateQueries({ queryKey: ["organizer-dashboard"] });
      queryClient.invalidateQueries({ queryKey: ["event", String(id)] });
    },
    onError: (error) => {
      const message =
        error.response?.data?.message || "Failed to update event";
      toast.error(message);
    },
  });
}

export function useToggleEventStatus(defaultId) {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: async (args) => {
      const id = typeof args === "object" && args.id ? args.id : defaultId;
      const status = typeof args === "object" && args.status ? args.status : args;
      const { data } = await api.patch(`/events/${id}/status`, { status });
      return { id, status, ...data };
    },
    onSuccess: (data) => {
      if (data.status === "published") {
        toast.success("Event published successfully!");
      } else {
        toast.info("Event marked as draft (hidden from public).");
      }
      queryClient.invalidateQueries({ queryKey: ["organizer-dashboard"] });
      queryClient.invalidateQueries({ queryKey: ["events"] });
      queryClient.invalidateQueries({ queryKey: ["event", String(data.id)] });
    },
    onError: (error) => {
      const message =
        error.response?.data?.message || "Failed to update event status";
      toast.error(message);
    },
  });
}

export function useDeleteEvent() {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: async (eventId) => {
      const { data } = await api.delete(`/events/${eventId}`);
      return { eventId, ...data };
    },
    onSuccess: (data) => {
      toast.success("Event permanently deleted.");
      queryClient.invalidateQueries({ queryKey: ["organizer-dashboard"] });
      queryClient.invalidateQueries({ queryKey: ["events"] });
      queryClient.invalidateQueries({ queryKey: ["event", String(data.eventId)] });
    },
    onError: (error) => {
      const message =
        error.response?.data?.message || "Failed to delete event";
      toast.error(message);
    },
  });
}

export function useEventAttendees(eventId) {
  return useQuery({
    queryKey: ["event-attendees", String(eventId)],
    queryFn: async () => {
      const { data } = await api.get(`/events/${eventId}/attendees`);
      return data;
    },
    enabled: Boolean(eventId),
  });
}

export default useOrganizerDashboard;
