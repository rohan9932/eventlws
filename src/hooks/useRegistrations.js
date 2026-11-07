import { useQuery, useMutation, useQueryClient } from "@tanstack/react-query";
import { toast } from "react-toastify";
import api from "../utils/api";

export function useUserRegistrations() {
  return useQuery({
    queryKey: ["user-registrations"],
    queryFn: async () => {
      const { data } = await api.get("/user/registrations");
      return data;
    },
  });
}

export function useRegisterEvent() {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: async ({ eventId, payload }) => {
      const { data } = await api.post(`/events/${eventId}/register`, payload);
      return { eventId, ...data };
    },
    onSuccess: (data) => {
      toast.success("Payment successful! Seat booking confirmed.");
      queryClient.invalidateQueries({ queryKey: ["event", String(data.eventId)] });
      queryClient.invalidateQueries({ queryKey: ["user-registrations"] });
      queryClient.invalidateQueries({ queryKey: ["events"] });
    },
    onError: (error) => {
      const message =
        error.response?.data?.message || "Failed to complete seat registration";
      toast.error(message);
    },
  });
}

export function useCancelRegistration() {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: async (eventId) => {
      const { data } = await api.delete(`/events/${eventId}/register`);
      return { eventId, ...data };
    },
    onSuccess: (data) => {
      toast.success("Registration cancelled successfully.");
      queryClient.invalidateQueries({ queryKey: ["event", String(data.eventId)] });
      queryClient.invalidateQueries({ queryKey: ["user-registrations"] });
      queryClient.invalidateQueries({ queryKey: ["events"] });
    },
    onError: (error) => {
      const message =
        error.response?.data?.message || "Failed to cancel registration";
      toast.error(message);
    },
  });
}

export default useUserRegistrations;

