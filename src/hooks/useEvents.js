import { useQuery } from "@tanstack/react-query";
import api from "../utils/api";

export function useEvents(filters = {}) {
  return useQuery({
    queryKey: ["events", filters],
    queryFn: async () => {
      const cleanFilters = {};
      Object.entries(filters).forEach(([key, val]) => {
        if (val !== undefined && val !== null && val !== "" && val !== "all" && val !== "All") {
          cleanFilters[key] = val;
        }
      });
      const { data } = await api.get("/events", { params: cleanFilters });
      return data;
    },
  });
}

export default useEvents;

