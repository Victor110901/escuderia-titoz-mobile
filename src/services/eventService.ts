import type { Event, EventRegistration, RegisterEventPayload } from "../types/api";
import { api } from "./api";

export const eventService = {
  async findAll() {
    const { data } = await api.get<Event[]>("/events");
    return data;
  },
  async findById(id: string) {
    const { data } = await api.get<Event>(`/events/${id}`);
    return data;
  },
  async register(eventId: string, payload: RegisterEventPayload) {
    const { data } = await api.post<EventRegistration>(`/events/${eventId}/register`, payload);
    return data;
  },
  async cancelRegistration(eventId: string) {
    const { data } = await api.delete<EventRegistration>(`/events/${eventId}/registration`);
    return data;
  },
};
