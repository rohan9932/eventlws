import { useQuery } from "@tanstack/react-query";
import api from "../utils/api";
import { STATIC_MOCK_EVENTS } from "../utils/constants";

export function useEventDetails(id) {
  return useQuery({
    queryKey: ["event", String(id)],
    queryFn: async () => {
      try {
        const { data } = await api.get(`/events/${id}`);
        return data;
      } catch {
        const fallback =
          STATIC_MOCK_EVENTS.find((e) => String(e.id) === String(id)) ||
          STATIC_MOCK_EVENTS[0];
        if (fallback) {
          return {
            ...fallback,
            is_registered: false,
            is_bookmarked: Boolean(fallback.is_bookmarked),
            comments: fallback.comments || [],
            speakers: fallback.speakers || [],
          };
        }
        throw new Error("Event not found");
      }
    },
    enabled: Boolean(id),
  });
}

export default useEventDetails;
