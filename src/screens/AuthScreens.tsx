import type { NativeStackScreenProps } from "@react-navigation/native-stack";
import { FormEvent, useState } from "react";
import { ImageBackground, KeyboardAvoidingView, Platform, ScrollView, StyleSheet, View } from "react-native";
import carPink from "../assets/car-pink.jpeg";
import { Button, Card, ErrorText, Field, Input, Muted, Screen, Title } from "../components/Primitives";
import { useAuth } from "../contexts/AuthContext";
import { extractApiError } from "../services/api";
import { colors } from "../theme";
import type { RootStackParamList } from "../navigation/types";

type Props<T extends keyof RootStackParamList> = NativeStackScreenProps<RootStackParamList, T>;

export function LoginScreen({ navigation }: Props<"Login">) {
  const { login } = useAuth();
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [error, setError] = useState("");
  const [submitting, setSubmitting] = useState(false);

  async function submit() {
    setError("");
    setSubmitting(true);

    try {
      await login({ email, password });
      navigation.replace("Main");
    } catch (err) {
      setError(extractApiError(err));
    } finally {
      setSubmitting(false);
    }
  }

  return (
    <AuthLayout>
      <Card>
        <Title>Entrar no paddock</Title>
        <Muted style={{ marginTop: 8 }}>Faça login para entrar no grid e acompanhar suas inscrições.</Muted>
        <View style={styles.form}>
          {error ? <ErrorText>{error}</ErrorText> : null}
          <Field label="E-mail">
            <Input autoCapitalize="none" keyboardType="email-address" value={email} onChangeText={setEmail} placeholder="voce@email.com" />
          </Field>
          <Field label="Senha">
            <Input secureTextEntry value={password} onChangeText={setPassword} placeholder="mínimo 6 caracteres" />
          </Field>
          <Button disabled={submitting || !email || !password} onPress={submit}>
            {submitting ? "Entrando..." : "Entrar"}
          </Button>
          <Button variant="secondary" onPress={() => navigation.navigate("Register")}>Criar conta</Button>
          <Button variant="ghost" onPress={() => navigation.goBack()}>Voltar</Button>
        </View>
      </Card>
    </AuthLayout>
  );
}

export function RegisterScreen({ navigation }: Props<"Register">) {
  const { register } = useAuth();
  const [form, setForm] = useState({
    name: "",
    nickname: "",
    email: "",
    password: "",
    confirmPassword: "",
    city: "",
    stateCode: "",
    countryCode: "BR",
  });
  const [error, setError] = useState("");
  const [submitting, setSubmitting] = useState(false);

  function update(key: keyof typeof form, value: string) {
    setForm((current) => ({ ...current, [key]: value }));
  }

  async function submit(event?: FormEvent) {
    event?.preventDefault();
    setError("");

    if (form.password !== form.confirmPassword) {
      setError("As senhas não coincidem.");
      return;
    }

    setSubmitting(true);
    try {
      await register({
        name: form.name,
        nickname: form.nickname || form.name,
        email: form.email,
        password: form.password,
        city: form.city || undefined,
        stateCode: form.stateCode || undefined,
        countryCode: form.countryCode || undefined,
      });
      navigation.replace("Main");
    } catch (err) {
      setError(extractApiError(err));
    } finally {
      setSubmitting(false);
    }
  }

  return (
    <AuthLayout>
      <Card>
        <Title>Criar conta</Title>
        <Muted style={{ marginTop: 8 }}>Cadastro real usando POST /auth/register.</Muted>
        <View style={styles.form}>
          {error ? <ErrorText>{error}</ErrorText> : null}
          <Field label="Nome">
            <Input value={form.name} onChangeText={(value) => update("name", value)} placeholder="Seu nome" />
          </Field>
          <Field label="Nickname">
            <Input value={form.nickname} onChangeText={(value) => update("nickname", value)} placeholder="Seu nickname" />
          </Field>
          <Field label="E-mail">
            <Input autoCapitalize="none" keyboardType="email-address" value={form.email} onChangeText={(value) => update("email", value)} placeholder="voce@email.com" />
          </Field>
          <Field label="Senha">
            <Input secureTextEntry value={form.password} onChangeText={(value) => update("password", value)} />
          </Field>
          <Field label="Confirmar senha">
            <Input secureTextEntry value={form.confirmPassword} onChangeText={(value) => update("confirmPassword", value)} />
          </Field>
          <View style={styles.row}>
            <Field label="Cidade">
              <Input value={form.city} onChangeText={(value) => update("city", value)} />
            </Field>
            <Field label="UF">
              <Input value={form.stateCode} maxLength={2} onChangeText={(value) => update("stateCode", value.toUpperCase())} />
            </Field>
          </View>
          <Button disabled={submitting || !form.name || !form.email || form.password.length < 6} onPress={() => void submit()}>
            {submitting ? "Criando..." : "Criar conta"}
          </Button>
          <Button variant="secondary" onPress={() => navigation.navigate("Login")}>Já tenho conta</Button>
        </View>
      </Card>
    </AuthLayout>
  );
}

function AuthLayout({ children }: { children: React.ReactNode }) {
  return (
    <ImageBackground source={carPink} style={styles.bg} imageStyle={{ opacity: 0.25 }}>
      <KeyboardAvoidingView behavior={Platform.OS === "ios" ? "padding" : undefined} style={{ flex: 1 }}>
        <ScrollView contentContainerStyle={styles.authContent}>
          <Screen>
            {children}
          </Screen>
        </ScrollView>
      </KeyboardAvoidingView>
    </ImageBackground>
  );
}

const styles = StyleSheet.create({
  bg: {
    flex: 1,
    backgroundColor: colors.background,
  },
  authContent: {
    flexGrow: 1,
    justifyContent: "center",
  },
  form: {
    marginTop: 22,
    gap: 14,
  },
  row: {
    flexDirection: "row",
    gap: 12,
  },
});
