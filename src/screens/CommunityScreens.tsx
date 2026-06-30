import type { BottomTabScreenProps } from "@react-navigation/bottom-tabs";
import type { NativeStackScreenProps } from "@react-navigation/native-stack";
import { ScrollView, StyleSheet } from "react-native";
import { Button, Card, Chip, EmptyState, Muted, Screen, Title } from "../components/Primitives";
import { polls, ranking, supportGoals } from "../placeholders/community";
import type { RootStackParamList, TabParamList } from "../navigation/types";

export function RankingScreen() {
  return (
    <Screen>
      <ScrollView contentContainerStyle={styles.content}>
        <Chip tone="info">Aguardando backend</Chip>
        <Title>Ranking Titoz</Title>
        <Muted>Nenhum ranking sera exibido ate existir API de resultados.</Muted>
        {ranking.length === 0 ? (
          <EmptyState title="Sem ranking real" desc="A tela fica vazia enquanto nao houver endpoint de ranking." />
        ) : null}
      </ScrollView>
    </Screen>
  );
}

export function SupportScreen() {
  return (
    <Screen>
      <ScrollView contentContainerStyle={styles.content}>
        <Chip tone="info">Aguardando backend</Chip>
        <Title>Box de apoio</Title>
        <Muted>Nenhuma meta ou doacao sera exibida ate existir API de apoio.</Muted>
        {supportGoals.length === 0 ? (
          <EmptyState title="Sem metas reais" desc="Crie o backend de support_goals e donations para habilitar esta tela." />
        ) : null}
      </ScrollView>
    </Screen>
  );
}

export function PollsScreen({ navigation }: NativeStackScreenProps<RootStackParamList, "Polls">) {
  return (
    <Screen>
      <ScrollView contentContainerStyle={styles.content}>
        <Button variant="ghost" onPress={() => navigation.goBack()}>Voltar</Button>
        <Chip tone="info">Aguardando backend</Chip>
        <Title>Votacoes</Title>
        <Muted>Nenhuma enquete sera exibida ate existir API de votacoes.</Muted>
        {polls.length === 0 ? (
          <EmptyState title="Sem votacoes reais" desc="A tela fica vazia enquanto nao houver endpoint de votacoes." />
        ) : null}
      </ScrollView>
    </Screen>
  );
}

export function NotificationsScreen({ navigation }: NativeStackScreenProps<RootStackParamList, "Notifications">) {
  return (
    <Screen>
      <ScrollView contentContainerStyle={styles.content}>
        <Button variant="ghost" onPress={() => navigation.goBack()}>Voltar</Button>
        <Chip tone="info">Aguardando backend</Chip>
        <Title>Notificacoes</Title>
        <Card>
          <EmptyState title="Sem notificacoes reais" desc="A central fica vazia enquanto nao houver endpoint de notificacoes." />
        </Card>
      </ScrollView>
    </Screen>
  );
}

export type SupportProps = BottomTabScreenProps<TabParamList, "Apoiar">;

const styles = StyleSheet.create({
  content: {
    gap: 16,
    paddingBottom: 96,
  },
});
