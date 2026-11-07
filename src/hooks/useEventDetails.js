import { useQuery } from "@tanstack/react-query";
import api from "../utils/api";

export function useEventDetails(id) {
  return useQuery({
    queryKey: ["event", String(id)],
    queryFn: async () => {
      const { data } = await api.get(`/events/${id}`);
      return data;
    },
    enabled: Boolean(id),
  });
}

export default useEventDetails;

