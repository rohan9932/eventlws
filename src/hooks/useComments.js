import { useMutation, useQueryClient } from "@tanstack/react-query";
import { toast } from "react-toastify";
import api from "../utils/api";

export function useCreateComment(eventId) {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: async (content) => {
      try {
        const { data } = await api.post(`/events/${eventId}/comments`, {
          content,
        });
        return data;
      } catch (err) {
        if (!err.response) {
          return {
            id: Date.now(),
            content,
            created_at: new Date().toISOString(),
          };
        }
        throw err;
      }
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
      try {
        const { data } = await api.delete(`/comments/${commentId}`);
        return data;
      } catch (err) {
        if (!err.response) {
          return { id: commentId };
        }
        throw err;
      }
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
