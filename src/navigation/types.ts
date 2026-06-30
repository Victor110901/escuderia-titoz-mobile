import type { NavigatorScreenParams } from "@react-navigation/native";
import type { EventRegistration } from "../types/api";

export type TabParamList = {
  Home: undefined;
  Eventos: undefined;
  Ranking: undefined;
  Apoiar: undefined;
  Perfil: undefined;
};

export type RootStackParamList = {
  Main: NavigatorScreenParams<TabParamList> | undefined;
  Login: undefined;
  Register: undefined;
  EventDetail: { id: string };
  EventRegister: { id: string };
  EventRegisterSuccess: { id: string; status?: EventRegistration["status"] };
  Polls: undefined;
  Notifications: undefined;
};
