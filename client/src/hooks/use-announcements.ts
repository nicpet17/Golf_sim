import { useQuery } from "@tanstack/react-query";
import { api } from "@shared/routes";

// Define the type locally since we don't have direct access to shared/routes types in this file generation context effectively
// But in a real scenario, we would import Announcement from @shared/schema
interface Announcement {
  id: number;
  title: string;
  content: string;
  active: boolean;
  createdAt: string | null;
}

export function useAnnouncements() {
  return useQuery({
    queryKey: [api.announcements.list.path],
    queryFn: async () => {
      const res = await fetch(api.announcements.list.path);
      if (!res.ok) throw new Error("Failed to fetch announcements");
      // In a real app we'd validate with Zod here
      return (await res.json()) as Announcement[];
    },
  });
}
