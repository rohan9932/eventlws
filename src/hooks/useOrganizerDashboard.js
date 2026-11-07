import { useQuery, useMutation, useQueryClient } from "@tanstack/react-query";
import { toast } from "react-toastify";
import api from "../utils/api";
import { STATIC_MOCK_EVENTS } from "../utils/constants";

export function useOrganizerDashboard() {
  return useQuery({
    queryKey: ["organizer-dashboard"],
    queryFn: async () => {
      try {
        const { data } = await api.get("/organizer/dashboard");
        return data;
      } catch {
        return {
          totalEvents: STATIC_MOCK_EVENTS.length,
          totalAttendees: 279,
          totalRevenue: 18450,
          events: STATIC_MOCK_EVENTS,
        };
      }
    },
  });
}

export function useCreateEvent() {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: async (eventData) => {
      try {
        const { data } = await api.post("/events", eventData);
        return data;
      } catch (err) {
        if (!err.response) {
          return { id: Date.now(), ...eventData };
        }
        throw err;
      }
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
      try {
        const { data } = await api.patch(`/events/${id}`, eventData);
        return data;
      } catch (err) {
        if (!err.response) {
          return { id, ...eventData };
        }
        throw err;
      }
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
      try {
        const { data } = await api.patch(`/events/${id}/status`, { status });
        return { id, status, ...data };
      } catch (err) {
        if (!err.response) {
          return { id, status };
        }
        throw err;
      }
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
      try {
        const { data } = await api.delete(`/events/${eventId}`);
        return { eventId, ...data };
      } catch (err) {
        if (!err.response) {
          return { eventId };
        }
        throw err;
      }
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
      try {
        const { data } = await api.get(`/events/${eventId}/attendees`);
        return data;
      } catch {
        return [
          {
            id: 1,
            ticket_id: "TKT-8849-01",
            registered_at: "2026-11-01T14:30:00",
            status: "confirmed",
            user: {
              id: 2,
              name: "Akash Ahmed",
              email: "akash@example.com",
              avatar: "",
            },
          },
          {
            id: 2,
            ticket_id: "TKT-8849-02",
            registered_at: "2026-11-02T10:15:00",
            status: "confirmed",
            user: {
              id: 3,
              name: "Tanvir Hasan",
              email: "tanvir@example.com",
              avatar: "",
            },
          },
        ];
      }
    },
    enabled: Boolean(eventId),
  });
}

export default useOrganizerDashboard;
