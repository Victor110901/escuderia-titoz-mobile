export type UserRole = "USER" | "ADMIN" | "MODERATOR";

export type UserProfile = {
  id: string;
  nickname: string;
  bio?: string;
  favoriteNumber?: number;
  iracingId?: string;
  instagram?: string;
  twitch?: string;
  youtube?: string;
  countryCode?: string;
  stateCode?: string;
  city?: string;
};

export type User = {
  id: string;
  name: string;
  email: string;
  role: UserRole;
  avatarUrl?: string;
  profile?: UserProfile;
};

export type AuthResponse = {
  user: User;
  accessToken: string;
};

export type LoginPayload = {
  email: string;
  password: string;
};

export type RegisterPayload = LoginPayload & {
  name: string;
  nickname?: string;
  countryCode?: string;
  stateCode?: string;
  city?: string;
};

export type Season = {
  id: string;
  name: string;
  description?: string;
  startsAt: string;
  endsAt?: string;
  status: "DRAFT" | "ACTIVE" | "FINISHED" | "CANCELLED";
};

export type EventRegistration = {
  id: string;
  status: "PENDING" | "CONFIRMED" | "WAITLIST" | "CANCELLED" | "REJECTED";
  carNumber?: number;
  notes?: string;
  registeredAt?: string;
  cancelledAt?: string;
  user: User;
};

export type Event = {
  id: string;
  season?: Season;
  title: string;
  description?: string;
  type: "FOUR_FUN" | "CHAMPIONSHIP" | "PRACTICE" | "LIVE" | "SPECIAL";
  status: "DRAFT" | "OPEN_REGISTRATION" | "REGISTRATION_CLOSED" | "LIVE" | "FINISHED" | "CANCELLED";
  game: string;
  car?: string;
  track?: string;
  startsAt: string;
  endsAt?: string;
  maxParticipants?: number;
  imageUrl?: string;
  liveUrl?: string;
  rules?: string;
  registrations?: EventRegistration[];
};

export type RegisterEventPayload = {
  carNumber?: number;
  notes?: string;
};
