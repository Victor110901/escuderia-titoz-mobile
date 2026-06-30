import { useQuery } from "@tanstack/react-query";
import { eventService } from "../services/eventService";
import { seasonService } from "../services/seasonService";

export function useEvents() {
  return useQuery({
    queryKey: ["events"],
    queryFn: eventService.findAll,
  });
}

export function useEvent(id?: string) {
  return useQuery({
    queryKey: ["events", id],
    queryFn: () => eventService.findById(id!),
    enabled: Boolean(id),
  });
}

export function useSeasons() {
  return useQuery({
    queryKey: ["seasons"],
    queryFn: seasonService.findAll,
  });
}
