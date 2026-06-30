import type { BottomTabScreenProps } from "@react-navigation/bottom-tabs";
import type { CompositeScreenProps } from "@react-navigation/native";
import type { NativeStackScreenProps } from "@react-navigation/native-stack";
import { Image, ScrollView, StyleSheet, Text, View } from "react-native";
import mascot from "../assets/titoz-mascot.jpeg";
import { Button, Card, Chip, Muted, Screen, Title } from "../components/Primitives";
import { useAuth } from "../contexts/AuthContext";
import { useEvents } from "../hooks/useApiQueries";
import { colors } from "../theme";
import { formatDateTime, registrationLabel } from "../utils/formatters";
import type { RootStackParamList, TabParamList } from "../navigation/types";

type Props = CompositeScreenProps<BottomTabScreenProps<TabParamList, "Perfil">, NativeStackScreenProps<RootStackParamList>>;

export function ProfileScreen({ navigation }: Props) {
  const { user, isAuthenticated, logout } = useAuth();
  const eventsQuery = useEvents();
  const myRegistrations = (eventsQuery.data ?? []).flatMap((event) =>
    (event.registrations ?? [])
      .filter((registration) => registration.user?.id === user?.id)
      .map((registration) => ({ event, registration })),
  );

  if (!isAuthenticated) {
    return (
      <Screen>
        <View style={styles.center}>
          <Card>
            <Title>Perfil de piloto</Title>
            <Muted style={{ marginTop: 8 }}>Entre ou crie uma conta para ver inscrições, editar perfil e participar do grid.</Muted>
            <Button style={{ marginTop: 18 }} onPress={() => navigation.navigate("Login")}>Entrar</Button>
            <Button variant="secondary" style={{ marginTop: 10 }} onPress={() => navigation.navigate("Register")}>Criar conta</Button>
          </Card>
        </View>
      </Screen>
    );
  }

  return (
    <Screen>
      <ScrollView contentContainerStyle={styles.content}>
        <Card style={{ alignItems: "center" }}>
          <Image source={user?.avatarUrl ? { uri: user.avatarUrl } : mascot} style={styles.avatar} />
          <Title style={{ marginTop: 14, textAlign: "center" }}>{user?.profile?.nickname ?? user?.name}</Title>
          <Muted>{user?.email}</Muted>
          <View style={styles.chips}>
            <Chip tone="success">{user?.role}</Chip>
            <Chip tone="info">Piloto ativo</Chip>
          </View>
          <Button variant="secondary" style={{ marginTop: 18, alignSelf: "stretch" }} onPress={() => navigation.navigate("Notifications")}>Notificações</Button>
          <Button variant="ghost" style={{ marginTop: 8, alignSelf: "stretch" }} onPress={() => void logout()}>Sair</Button>
        </Card>

        <Card>
          <Title style={{ fontSize: 22 }}>Dados do perfil</Title>
          <Info label="Nome" value={user?.name} />
          <Info label="Cidade" value={user?.profile?.city} />
          <Info label="UF" value={user?.profile?.stateCode} />
          <Info label="iRacing" value={user?.profile?.iracingId} />
        </Card>

        <Card>
          <Title style={{ fontSize: 22 }}>Minhas inscrições</Title>
          {myRegistrations.length === 0 ? (
            <Muted style={{ marginTop: 8 }}>Você ainda não entrou em nenhum grid.</Muted>
          ) : (
            myRegistrations.map(({ event, registration }) => (
              <View key={registration.id} style={styles.registration}>
                <View style={{ flex: 1 }}>
                  <Text style={styles.title}>{event.title}</Text>
                  <Muted>{formatDateTime(event.startsAt)}</Muted>
                </View>
                <Text style={styles.points}>{registrationLabel(registration.status)}</Text>
              </View>
            ))
          )}
        </Card>
      </ScrollView>
    </Screen>
  );
}

function Info({ label, value }: { label: string; value?: string | number }) {
  return (
    <View style={styles.info}>
      <Text style={styles.infoLabel}>{label}</Text>
      <Text style={styles.infoValue}>{value || "Não informado"}</Text>
    </View>
  );
}

const styles = StyleSheet.create({
  content: {
    gap: 16,
    paddingBottom: 96,
  },
  center: {
    flex: 1,
    justifyContent: "center",
  },
  avatar: {
    width: 108,
    height: 108,
    borderRadius: 54,
    borderWidth: 2,
    borderColor: colors.pink,
  },
  chips: {
    marginTop: 14,
    flexDirection: "row",
    gap: 8,
  },
  info: {
    marginTop: 12,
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
  registration: {
    marginTop: 12,
    flexDirection: "row",
    alignItems: "center",
    gap: 12,
  },
  title: {
    color: colors.text,
    fontWeight: "900",
  },
  points: {
    color: colors.pink,
    fontWeight: "900",
  },
});
