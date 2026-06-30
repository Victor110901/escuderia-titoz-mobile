import { PropsWithChildren, ReactNode } from "react";
import { ActivityIndicator, Pressable, StyleProp, StyleSheet, Text, TextInput, TextInputProps, TextStyle, View, ViewStyle } from "react-native";
import { colors, spacing } from "../theme";

export function Screen({ children }: PropsWithChildren) {
  return <View style={styles.screen}>{children}</View>;
}

export function Card({ children, style }: PropsWithChildren<{ style?: StyleProp<ViewStyle> }>) {
  return <View style={[styles.card, style]}>{children}</View>;
}

export function Button({
  children,
  onPress,
  variant = "primary",
  disabled,
  style,
}: {
  children: ReactNode;
  onPress?: () => void;
  variant?: "primary" | "secondary" | "danger" | "ghost";
  disabled?: boolean;
  style?: StyleProp<ViewStyle>;
}) {
  return (
    <Pressable
      disabled={disabled}
      onPress={onPress}
      style={({ pressed }) => [
        styles.button,
        styles[`button_${variant}`],
        disabled && styles.disabled,
        pressed && !disabled && styles.pressed,
        style,
      ]}
    >
      <Text style={[styles.buttonText, variant === "ghost" && styles.ghostText]}>{children}</Text>
    </Pressable>
  );
}

export function Chip({ children, tone = "default" }: PropsWithChildren<{ tone?: "default" | "success" | "warn" | "info" | "danger" }>) {
  return (
    <View style={[styles.chip, styles[`chip_${tone}`]]}>
      <Text style={[styles.chipText, tone !== "default" && styles.chipTextStrong]}>{children}</Text>
    </View>
  );
}

export function Field({ label, children }: PropsWithChildren<{ label: string }>) {
  return (
    <View style={styles.field}>
      <Text style={styles.label}>{label}</Text>
      {children}
    </View>
  );
}

export function Input(props: TextInputProps) {
  return <TextInput placeholderTextColor="rgba(170,161,185,0.7)" {...props} style={[styles.input, props.style]} />;
}

export function Title({ children, style }: PropsWithChildren<{ style?: StyleProp<TextStyle> }>) {
  return <Text style={[styles.title, style]}>{children}</Text>;
}

export function Muted({ children, style }: PropsWithChildren<{ style?: StyleProp<TextStyle> }>) {
  return <Text style={[styles.muted, style]}>{children}</Text>;
}

export function Progress({ value }: { value: number }) {
  return (
    <View style={styles.progress}>
      <View style={[styles.progressFill, { width: `${Math.max(0, Math.min(100, value))}%` }]} />
    </View>
  );
}

export function LoadingBlock({ label = "Carregando..." }: { label?: string }) {
  return (
    <Card style={styles.centerBlock}>
      <ActivityIndicator color={colors.pink} />
      <Muted style={{ marginTop: 10 }}>{label}</Muted>
    </Card>
  );
}

export function EmptyState({ title, desc }: { title: string; desc: string }) {
  return (
    <Card style={styles.centerBlock}>
      <Title style={{ fontSize: 20, textAlign: "center" }}>{title}</Title>
      <Muted style={{ marginTop: 8, textAlign: "center" }}>{desc}</Muted>
    </Card>
  );
}

export function ErrorText({ children }: PropsWithChildren) {
  return <Text style={styles.error}>{children}</Text>;
}

const styles = StyleSheet.create({
  screen: {
    flex: 1,
    backgroundColor: colors.background,
    padding: spacing.screen,
  },
  card: {
    borderWidth: 1,
    borderColor: colors.border,
    backgroundColor: colors.card,
    borderRadius: spacing.radius,
    padding: 16,
  },
  button: {
    minHeight: 48,
    alignItems: "center",
    justifyContent: "center",
    borderRadius: 14,
    paddingHorizontal: 16,
    paddingVertical: 12,
  },
  button_primary: {
    backgroundColor: colors.pink,
  },
  button_secondary: {
    borderWidth: 1,
    borderColor: colors.border,
    backgroundColor: colors.cardSoft,
  },
  button_danger: {
    borderWidth: 1,
    borderColor: "rgba(255,143,156,0.35)",
    backgroundColor: "rgba(255,143,156,0.12)",
  },
  button_ghost: {
    backgroundColor: "transparent",
  },
  buttonText: {
    color: colors.text,
    fontWeight: "800",
    textAlign: "center",
  },
  ghostText: {
    color: colors.muted,
  },
  disabled: {
    opacity: 0.55,
  },
  pressed: {
    opacity: 0.8,
    transform: [{ scale: 0.99 }],
  },
  chip: {
    alignSelf: "flex-start",
    borderWidth: 1,
    borderColor: colors.border,
    borderRadius: 999,
    paddingHorizontal: 10,
    paddingVertical: 5,
    backgroundColor: "rgba(255,255,255,0.04)",
  },
  chip_default: {},
  chip_success: {
    borderColor: "rgba(125,240,165,0.35)",
    backgroundColor: "rgba(125,240,165,0.1)",
  },
  chip_warn: {
    borderColor: "rgba(255,211,107,0.35)",
    backgroundColor: "rgba(255,211,107,0.1)",
  },
  chip_info: {
    borderColor: "rgba(69,141,255,0.35)",
    backgroundColor: "rgba(69,141,255,0.1)",
  },
  chip_danger: {
    borderColor: "rgba(255,143,156,0.35)",
    backgroundColor: "rgba(255,143,156,0.1)",
  },
  chipText: {
    color: colors.muted,
    fontSize: 10,
    fontWeight: "900",
    letterSpacing: 1,
    textTransform: "uppercase",
  },
  chipTextStrong: {
    color: colors.text,
  },
  field: {
    gap: 7,
  },
  label: {
    color: colors.muted,
    fontSize: 10,
    fontWeight: "900",
    letterSpacing: 1.2,
    textTransform: "uppercase",
  },
  input: {
    minHeight: 48,
    borderWidth: 1,
    borderColor: colors.border,
    backgroundColor: "rgba(255,255,255,0.04)",
    borderRadius: 14,
    color: colors.text,
    paddingHorizontal: 14,
    paddingVertical: 10,
  },
  title: {
    color: colors.text,
    fontSize: 28,
    fontWeight: "900",
  },
  muted: {
    color: colors.muted,
    fontSize: 14,
    lineHeight: 20,
  },
  progress: {
    height: 8,
    overflow: "hidden",
    borderRadius: 999,
    backgroundColor: "rgba(255,255,255,0.08)",
  },
  progressFill: {
    height: "100%",
    borderRadius: 999,
    backgroundColor: colors.pink,
  },
  centerBlock: {
    minHeight: 180,
    alignItems: "center",
    justifyContent: "center",
  },
  error: {
    borderWidth: 1,
    borderColor: "rgba(255,143,156,0.35)",
    borderRadius: 14,
    padding: 12,
    backgroundColor: "rgba(255,143,156,0.1)",
    color: colors.danger,
    fontWeight: "700",
  },
});
