import type { BottomTabScreenProps } from "@react-navigation/bottom-tabs";
import type { CompositeScreenProps } from "@react-navigation/native";
import type { NativeStackScreenProps } from "@react-navigation/native-stack";
import { useMutation, useQueryClient } from "@tanstack/react-query";
import { useMemo, useState } from "react";
import { Image, ScrollView, StyleSheet, Text, View } from "react-native";
import carPink from "../assets/car-pink.jpeg";
import { Button, Card, Chip, EmptyState, ErrorText, Field, Input, LoadingBlock, Muted, Progress, Screen, Title } from "../components/Primitives";
import { useAuth } from "../contexts/AuthContext";
import { useEvent, useEvents } from "../hooks/useApiQueries";
import { extractApiError } from "../services/api";
import { eventService } from "../services/eventService";
import { colors } from "../theme";
import { activeCount, eventStatusLabel, formatDateTime, registrationLabel } from "../utils/formatters";
import type { RootStackParamList, TabParamList } from "../navigation/types";

type EventsProps = CompositeScreenProps<BottomTabScreenProps<TabParamList, "Eventos">, NativeStackScreenProps<RootStackParamList>>;
type DetailProps = NativeStackScreenProps<RootStackParamList, "EventDetail">;
type RegisterProps = NativeStackScreenProps<RootStackParamList, "EventRegister">;
type SuccessProps = NativeStackScreenProps<RootStackParamList, "EventRegisterSuccess">;

export function EventsScreen({ navigation }: EventsProps) {
  const eventsQuery = useEvents();
  const events = eventsQuery.data ?? [];

  return (
    <Screen>
      <ScrollView showsVerticalScrollIndicator={false} contentContainerStyle={styles.content}>
        <Chip tone="warn">4Fun oficial</Chip>
        <Title>Grid da semana</Title>
        <Muted>Eventos reais vindos do backend Nest.js.</Muted>

        {eventsQuery.isLoading ? <LoadingBlock label="Carregando eventos..." /> : null}
        {!eventsQuery.isLoading && events.length === 0 ? <EmptyState title="Nenhum evento" desc="Crie eventos no painel admin web para aparecerem aqui." /> : null}

        {events.map((event) => (
          <Card key={event.id}>
            <Image source={event.imageUrl ? { uri: event.imageUrl } : carPink} style={styles.image} />
            <Chip tone={event.status === "OPEN_REGISTRATION" ? "success" : "default"}>{eventStatusLabel(event.status)}</Chip>
            <Title style={styles.cardTitle}>{event.title}</Title>
            <Muted>{event.car ?? "Categoria a definir"} - {event.track ?? "Pista a definir"}</Muted>
            <View style={styles.metaRow}>
              <Text style={styles.meta}>{formatDateTime(event.startsAt)}</Text>
              <Text style={styles.points}>{activeCount(event.registrations)}/{event.maxParticipants ?? "sem limite"}</Text>
            </View>
            {event.maxParticipants ? <Progress value={(activeCount(event.registrations) / event.maxParticipants) * 100} /> : null}
            <Button style={{ marginTop: 14 }} onPress={() => navigation.navigate("EventDetail", { id: event.id })}>Ver evento</Button>
          </Card>
        ))}
      </ScrollView>
    </Screen>
  );
}

export function EventDetailScreen({ navigation, route }: DetailProps) {
  const { id } = route.params;
  const { user, isAuthenticated } = useAuth();
  const queryClient = useQueryClient();
  const eventQuery = useEvent(id);
  const [error, setError] = useState("");
  const [message, setMessage] = useState("");
  const event = eventQuery.data;
  const myRegistration = useMemo(
    () => event?.registrations?.find((registration) => registration.user?.id === user?.id && registration.status !== "CANCELLED"),
    [event?.registrations, user?.id],
  );

  const cancelMutation = useMutation({
    mutationFn: () => eventService.cancelRegistration(id),
    onSuccess: async () => {
      setMessage("Inscrição cancelada com sucesso.");
      setError("");
      await queryClient.invalidateQueries({ queryKey: ["events"] });
    },
    onError: (err) => {
      setMessage("");
      setError(extractApiError(err));
    },
  });

  if (eventQuery.isLoading) {
    return <Screen><LoadingBlock label="Carregando evento..." /></Screen>;
  }

  if (!event) {
    return <Screen><EmptyState title="Evento não encontrado" desc="Não foi possível abrir este evento." /></Screen>;
  }

  return (
    <Screen>
      <ScrollView showsVerticalScrollIndicator={false} contentContainerStyle={styles.content}>
        <Button variant="ghost" onPress={() => navigation.goBack()}>Voltar</Button>
        <Card>
          <Image source={event.imageUrl ? { uri: event.imageUrl } : carPink} style={styles.detailImage} />
          <Chip tone={event.status === "OPEN_REGISTRATION" ? "success" : "warn"}>{eventStatusLabel(event.status)}</Chip>
          <Title style={styles.cardTitle}>{event.title}</Title>
          <Muted>{event.description ?? "Evento oficial da comunidade Escuderia Titoz."}</Muted>
          {error ? <View style={{ marginTop: 12 }}><ErrorText>{error}</ErrorText></View> : null}
          {message ? <Text style={styles.success}>{message}</Text> : null}
          <View style={styles.infoGrid}>
            <Info label="Pista" value={event.track ?? "A definir"} />
            <Info label="Carro" value={event.car ?? "A definir"} />
            <Info label="Largada" value={formatDateTime(event.startsAt)} />
            <Info label="Pilotos" value={`${activeCount(event.registrations)}/${event.maxParticipants ?? "sem limite"}`} />
          </View>
          {event.rules ? <Muted style={{ marginTop: 14 }}>{event.rules}</Muted> : null}
          {myRegistration ? (
            <View style={{ marginTop: 16, gap: 10 }}>
              <Chip tone={myRegistration.status === "CONFIRMED" ? "success" : "warn"}>{registrationLabel(myRegistration.status)}</Chip>
              <Button variant="danger" disabled={cancelMutation.isPending} onPress={() => cancelMutation.mutate()}>
                {cancelMutation.isPending ? "Cancelando..." : "Cancelar inscrição"}
              </Button>
            </View>
          ) : isAuthenticated && event.status === "OPEN_REGISTRATION" ? (
            <Button style={{ marginTop: 16 }} onPress={() => navigation.navigate("EventRegister", { id: event.id })}>Entrar no grid</Button>
          ) : !isAuthenticated ? (
            <Button style={{ marginTop: 16 }} onPress={() => navigation.navigate("Login")}>Entrar para participar</Button>
          ) : (
            <Button style={{ marginTop: 16 }} disabled>Inscrições indisponíveis</Button>
          )}
        </Card>

        <Card>
          <Title style={styles.cardTitle}>Pilotos inscritos</Title>
          {(event.registrations ?? []).map((registration) => (
            <View key={registration.id} style={styles.driverRow}>
              <Text style={styles.points}>#{registration.carNumber ?? "--"}</Text>
              <View style={{ flex: 1 }}>
                <Text style={styles.listTitle}>{registration.user?.profile?.nickname ?? registration.user?.name}</Text>
                <Muted>{registrationLabel(registration.status)}</Muted>
              </View>
            </View>
          ))}
          {(event.registrations?.length ?? 0) === 0 ? <Muted style={{ marginTop: 10 }}>Nenhum piloto inscrito ainda.</Muted> : null}
        </Card>
      </ScrollView>
    </Screen>
  );
}

export function EventRegisterScreen({ navigation, route }: RegisterProps) {
  const { id } = route.params;
  const queryClient = useQueryClient();
  const eventQuery = useEvent(id);
  const [carNumber, setCarNumber] = useState("");
  const [notes, setNotes] = useState("");
  const [agree, setAgree] = useState(false);
  const [error, setError] = useState("");

  const mutation = useMutation({
    mutationFn: () => eventService.register(id, { carNumber: carNumber ? Number(carNumber) : undefined, notes: notes || undefined }),
    onSuccess: async (registration) => {
      await queryClient.invalidateQueries({ queryKey: ["events"] });
      navigation.replace("EventRegisterSuccess", { id, status: registration.status });
    },
    onError: (err) => setError(extractApiError(err)),
  });

  if (eventQuery.isLoading) {
    return <Screen><LoadingBlock label="Preparando inscrição..." /></Screen>;
  }

  return (
    <Screen>
      <ScrollView contentContainerStyle={styles.content}>
        <Button variant="ghost" onPress={() => navigation.goBack()}>Voltar</Button>
        <Card>
          <Chip tone="success">Inscrição real</Chip>
          <Title style={styles.cardTitle}>Entrar no grid</Title>
          <Muted>{eventQuery.data?.title}</Muted>
          <View style={styles.form}>
            {error ? <ErrorText>{error}</ErrorText> : null}
            <Field label="Número do carro">
              <Input keyboardType="number-pad" value={carNumber} onChangeText={setCarNumber} placeholder="Ex: 21" />
            </Field>
            <Field label="Observação">
              <Input value={notes} onChangeText={setNotes} placeholder="Opcional" multiline />
            </Field>
            <Button variant={agree ? "secondary" : "ghost"} onPress={() => setAgree((current) => !current)}>
              {agree ? "Regras aceitas" : "Aceitar regras"}
            </Button>
            <Button disabled={!agree || mutation.isPending} onPress={() => mutation.mutate()}>
              {mutation.isPending ? "Confirmando..." : "Confirmar inscrição"}
            </Button>
          </View>
        </Card>
      </ScrollView>
    </Screen>
  );
}

export function EventRegisterSuccessScreen({ navigation, route }: SuccessProps) {
  return (
    <Screen>
      <View style={styles.successScreen}>
        <Card style={{ alignItems: "center" }}>
          <Chip tone="success">{registrationLabel(route.params.status)}</Chip>
          <Title style={{ marginTop: 16, textAlign: "center" }}>Inscrição enviada</Title>
          <Muted style={{ marginTop: 8, textAlign: "center" }}>Sua participação foi registrada no backend. Acompanhe o status no detalhe do evento.</Muted>
          <Button style={{ marginTop: 20, alignSelf: "stretch" }} onPress={() => navigation.replace("EventDetail", { id: route.params.id })}>Abrir evento</Button>
          <Button variant="secondary" style={{ marginTop: 10, alignSelf: "stretch" }} onPress={() => navigation.navigate("Main", { screen: "Eventos" })}>Ver eventos</Button>
        </Card>
      </View>
    </Screen>
  );
}

function Info({ label, value }: { label: string; value: string }) {
  return (
    <View style={styles.info}>
      <Text style={styles.infoLabel}>{label}</Text>
      <Text style={styles.infoValue}>{value}</Text>
    </View>
  );
}

const styles = StyleSheet.create({
  content: {
    gap: 16,
    paddingBottom: 96,
  },
  image: {
    width: "100%",
    height: 145,
    borderRadius: 16,
    marginBottom: 14,
  },
  detailImage: {
    width: "100%",
    height: 210,
    borderRadius: 16,
    marginBottom: 14,
  },
  cardTitle: {
    marginTop: 12,
    fontSize: 23,
  },
  metaRow: {
    marginVertical: 12,
    flexDirection: "row",
    justifyContent: "space-between",
    gap: 12,
  },
  meta: {
    color: colors.muted,
    fontSize: 12,
    fontWeight: "700",
  },
  points: {
    color: colors.pink,
    fontWeight: "900",
  },
  infoGrid: {
    marginTop: 16,
    flexDirection: "row",
    flexWrap: "wrap",
    gap: 10,
  },
  info: {
    width: "47%",
    borderWidth: 1,
    borderColor: colors.border,
    borderRadius: 14,
    padding: 12,
    backgroundColor: colors.cardSoft,
  },
  infoLabel: {
    color: colors.muted,
    fontSize: 10,
    fontWeight: "900",
    textTransform: "uppercase",
  },
  infoValue: {
    marginTop: 4,
    color: colors.text,
    fontWeight: "800",
  },
  driverRow: {
    marginTop: 12,
    flexDirection: "row",
    alignItems: "center",
    gap: 12,
  },
  listTitle: {
    color: colors.text,
    fontWeight: "800",
  },
  success: {
    marginTop: 12,
    color: colors.success,
    fontWeight: "800",
  },
  form: {
    marginTop: 18,
    gap: 14,
  },
  successScreen: {
    flex: 1,
    justifyContent: "center",
  },
});
