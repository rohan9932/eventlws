import { useMutation } from "@tanstack/react-query";
import { toast } from "react-toastify";
import api from "../utils/api";
import { useAuth } from "./useAuth";

export function useUpdateProfile() {
  const { updateUser } = useAuth();

  return useMutation({
    mutationFn: async (profileData) => {
      const { data } = await api.patch("/auth/profile", profileData);
      return data;
    },
    onSuccess: (data) => {
      if (data.user) {
        updateUser(data.user);
      }
      toast.success("Profile updated successfully!");
    },
    onError: (error) => {
      const message =
        error.response?.data?.message || "Failed to update profile";
      toast.error(message);
    },
  });
}

export function useChangePassword() {
  return useMutation({
    mutationFn: async ({ currentPassword, newPassword }) => {
      const { data } = await api.patch("/auth/change-password", {
        currentPassword,
        newPassword,
      });
      return data;
    },
    onSuccess: (data) => {
      toast.success(data.message || "Password updated successfully.");
    },
    onError: (error) => {
      const message =
        error.response?.data?.message || "Failed to update password";
      toast.error(message);
    },
  });
}

export default useUpdateProfile;

