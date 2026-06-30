import type { Event, EventRegistration } from "../types/api";

export function formatDateTime(value?: string) {
  if (!value) {
    return "Data a definir";
  }

  return new Intl.DateTimeFormat("pt-BR", {
    day: "2-digit",
    month: "2-digit",
    hour: "2-digit",
    minute: "2-digit",
  }).format(new Date(value));
}

export function eventStatusLabel(status: Event["status"]) {
  const labels: Record<Event["status"], string> = {
    DRAFT: "Rascunho",
    OPEN_REGISTRATION: "Inscrições abertas",
    REGISTRATION_CLOSED: "Inscrições encerradas",
    LIVE: "Ao vivo",
    FINISHED: "Finalizado",
    CANCELLED: "Cancelado",
  };

  return labels[status];
}

export function registrationLabel(status?: EventRegistration["status"]) {
  const labels: Record<EventRegistration["status"], string> = {
    PENDING: "Pendente",
    CONFIRMED: "Confirmado",
    WAITLIST: "Lista de espera",
    CANCELLED: "Cancelado",
    REJECTED: "Rejeitado",
  };

  return status ? labels[status] : "Não inscrito";
}

export function activeCount(registrations?: EventRegistration[]) {
  return registrations?.filter((registration) => registration.status !== "CANCELLED" && registration.status !== "REJECTED").length ?? 0;
}
