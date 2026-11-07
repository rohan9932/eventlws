import { useQuery } from "@tanstack/react-query";
import api from "../utils/api";
import { STATIC_MOCK_EVENTS } from "../utils/constants";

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
      try {
        const { data } = await api.get("/events", { params: cleanFilters });
        return data;
      } catch {
        // Graceful fallback for offline / disconnected dev mode
        let filtered = [...STATIC_MOCK_EVENTS];
        if (cleanFilters.category) {
          filtered = filtered.filter(
            (e) => e.category.toLowerCase() === cleanFilters.category.toLowerCase()
          );
        }
        if (cleanFilters.venue) {
          filtered = filtered.filter((e) =>
            e.venue.toLowerCase().includes(cleanFilters.venue.toLowerCase())
          );
        }
        if (cleanFilters.search) {
          const q = cleanFilters.search.toLowerCase();
          filtered = filtered.filter(
            (e) =>
              e.title.toLowerCase().includes(q) ||
              e.description.toLowerCase().includes(q) ||
              e.category.toLowerCase().includes(q)
          );
        }
        const page = Number(cleanFilters.page) || 1;
        const limit = Number(cleanFilters.limit) || 6;
        const total = filtered.length;
        const totalPages = Math.ceil(total / limit) || 1;
        const start = (page - 1) * limit;
        const paginated = filtered.slice(start, start + limit);
        return {
          events: paginated,
          pagination: {
            page,
            limit,
            total,
            totalPages,
          },
        };
      }
    },
  });
}

export default useEvents;
