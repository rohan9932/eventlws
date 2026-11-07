import { useMutation, useQueryClient } from "@tanstack/react-query";
import { toast } from "react-toastify";
import api from "../utils/api";

export function useCreateComment(eventId) {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: async (content) => {
      const { data } = await api.post(`/events/${eventId}/comments`, {
        content,
      });
      return data;
    },
    onSuccess: () => {
      toast.success("Comment posted successfully!");
      queryClient.invalidateQueries({ queryKey: ["event", String(eventId)] });
    },
    onError: (error) => {
      const message =
        error.response?.data?.message || "Failed to post comment";
      toast.error(message);
    },
  });
}

export function useDeleteComment(eventId) {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: async (commentId) => {
      const { data } = await api.delete(`/comments/${commentId}`);
      return data;
    },
    onSuccess: () => {
      toast.info("Comment deleted.");
      queryClient.invalidateQueries({ queryKey: ["event", String(eventId)] });
    },
    onError: (error) => {
      const message =
        error.response?.data?.message || "Failed to delete comment";
      toast.error(message);
    },
  });
}

export default useCreateComment;

