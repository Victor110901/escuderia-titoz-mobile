import type { BottomTabScreenProps } from "@react-navigation/bottom-tabs";
import type { CompositeScreenProps } from "@react-navigation/native";
import type { NativeStackScreenProps } from "@react-navigation/native-stack";
import { Image, ImageBackground, ScrollView, StyleSheet, Text, View } from "react-native";
import carBlue from "../assets/car-blue.jpeg";
import carPink from "../assets/car-pink.jpeg";
import mascot from "../assets/titoz-mascot.jpeg";
import { Button, Card, Chip, EmptyState, LoadingBlock, Muted, Progress, Screen, Title } from "../components/Primitives";
import { useAuth } from "../contexts/AuthContext";
import { useEvents, useSeasons } from "../hooks/useApiQueries";
import { colors } from "../theme";
import { activeCount, eventStatusLabel, formatDateTime } from "../utils/formatters";
import type { RootStackParamList, TabParamList } from "../navigation/types";

type Props = CompositeScreenProps<BottomTabScreenProps<TabParamList, "Home">, NativeStackScreenProps<RootStackParamList>>;

export function HomeScreen({ navigation }: Props) {
  const { user, isAuthenticated } = useAuth();
  const eventsQuery = useEvents();
  const seasonsQuery = useSeasons();
  const nextEvent = eventsQuery.data?.[0];

  return (
    <Screen>
      <ScrollView showsVerticalScrollIndicator={false} contentContainerStyle={styles.content}>
        <View style={styles.header}>
          <Image source={user?.avatarUrl ? { uri: user.avatarUrl } : mascot} style={styles.avatar} />
          <View style={{ flex: 1 }}>
            <Text style={styles.kicker}>Bem-vindo, piloto</Text>
            <Text style={styles.name}>{user?.profile?.nickname ?? user?.name ?? "Visitante"}</Text>
          </View>
          <Button variant="secondary" onPress={() => navigation.navigate(isAuthenticated ? "Notifications" : "Login")}>Avisos</Button>
        </View>

        <ImageBackground source={carBlue} style={styles.hero} imageStyle={styles.heroImage}>
          <View style={styles.heroOverlay} />
          <View style={styles.heroBody}>
            <Chip tone="info">{seasonsQuery.data?.length ?? 0} temporadas reais</Chip>
            <Title style={{ marginTop: 14 }}>Central Escuderia Titoz</Title>
            <Muted style={{ marginTop: 8 }}>Eventos 4Fun e inscricoes usando somente dados reais do backend.</Muted>
            <Button style={{ marginTop: 18 }} onPress={() => navigation.navigate("Eventos")}>Ver eventos</Button>
          </View>
        </ImageBackground>

        {eventsQuery.isLoading ? (
          <LoadingBlock label="Buscando proximo 4Fun..." />
        ) : nextEvent ? (
          <Card>
            <Image source={nextEvent.imageUrl ? { uri: nextEvent.imageUrl } : carPink} style={styles.eventImage} />
            <Chip tone={nextEvent.status === "OPEN_REGISTRATION" ? "success" : "warn"}>{eventStatusLabel(nextEvent.status)}</Chip>
            <Title style={styles.cardTitle}>{nextEvent.title}</Title>
            <Muted>{nextEvent.car ?? "Categoria a definir"} - {nextEvent.track ?? "Pista a definir"}</Muted>
            <View style={styles.metaRow}>
              <Text style={styles.meta}>{formatDateTime(nextEvent.startsAt)}</Text>
              <Text style={styles.meta}>{activeCount(nextEvent.registrations)}/{nextEvent.maxParticipants ?? "sem limite"}</Text>
            </View>
            {nextEvent.maxParticipants ? <Progress value={(activeCount(nextEvent.registrations) / nextEvent.maxParticipants) * 100} /> : null}
            <Button style={{ marginTop: 14 }} onPress={() => navigation.navigate("EventDetail", { id: nextEvent.id })}>Entrar no grid</Button>
          </Card>
        ) : (
          <EmptyState title="Nenhum evento" desc="Quando o admin criar eventos reais, eles aparecerao aqui." />
        )}

        <Card>
          <Chip tone="info">Aguardando backend</Chip>
          <Title style={styles.cardTitle}>Ranking</Title>
          <Muted style={{ marginTop: 8 }}>Nenhum ranking sera exibido ate existir API de resultados.</Muted>
        </Card>

        <Card>
          <Chip tone="warn">Aguardando backend</Chip>
          <Title style={styles.cardTitle}>Votacoes</Title>
          <Muted style={{ marginTop: 8 }}>Nenhuma enquete sera exibida ate existir API de votacoes.</Muted>
          <Button variant="secondary" style={{ marginTop: 12 }} onPress={() => navigation.navigate("Polls")}>Abrir votacoes</Button>
        </Card>

        <Card>
          <Chip tone="success">Aguardando backend</Chip>
          <Title style={styles.cardTitle}>Box de apoio</Title>
          <Muted style={{ marginTop: 8 }}>Nenhuma meta ou doacao sera exibida ate existir API de apoio.</Muted>
        </Card>
      </ScrollView>
    </Screen>
  );
}

const styles = StyleSheet.create({
  content: {
    gap: 16,
    paddingBottom: 96,
  },
  header: {
    flexDirection: "row",
    alignItems: "center",
    gap: 12,
  },
  avatar: {
    width: 48,
    height: 48,
    borderRadius: 16,
  },
  kicker: {
    color: colors.muted,
    fontSize: 10,
    fontWeight: "900",
    letterSpacing: 1.3,
    textTransform: "uppercase",
  },
  name: {
    color: colors.text,
    fontSize: 18,
    fontWeight: "900",
  },
  hero: {
    minHeight: 270,
    overflow: "hidden",
    borderRadius: 22,
  },
  heroImage: {
    borderRadius: 22,
  },
  heroOverlay: {
    ...StyleSheet.absoluteFillObject,
    backgroundColor: "rgba(17,16,26,0.68)",
  },
  heroBody: {
    flex: 1,
    justifyContent: "flex-end",
    padding: 18,
  },
  eventImage: {
    width: "100%",
    height: 150,
    borderRadius: 16,
    marginBottom: 14,
  },
  cardTitle: {
    marginTop: 12,
    fontSize: 22,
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
});
