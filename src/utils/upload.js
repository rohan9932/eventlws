import api from "./api";

export async function uploadProfileImage(file, userId) {
  const formData = new FormData();
  formData.append("avatar", file);
  if (userId) {
    formData.append("userId", userId);
  }

  const { data } = await api.post("/upload/profile", formData, {
    headers: {
      "Content-Type": "multipart/form-data",
    },
  });
  return data;
}

export async function uploadEventBanner(file, eventId) {
  const formData = new FormData();
  formData.append("banner", file);
  if (eventId) {
    formData.append("eventId", eventId);
  }

  const { data } = await api.post("/upload/event", formData, {
    headers: {
      "Content-Type": "multipart/form-data",
    },
  });
  return data;
}

export async function uploadSpeakerPhoto(file, speakerId) {
  const formData = new FormData();
  formData.append("photo", file);
  if (speakerId) {
    formData.append("speakerId", speakerId);
  }

  const { data } = await api.post("/upload/speaker", formData, {
    headers: {
      "Content-Type": "multipart/form-data",
    },
  });
  return data;
}

