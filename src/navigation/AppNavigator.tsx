import { Ionicons } from "@expo/vector-icons";
import { DarkTheme, NavigationContainer } from "@react-navigation/native";
import { createBottomTabNavigator } from "@react-navigation/bottom-tabs";
import { createNativeStackNavigator } from "@react-navigation/native-stack";
import { ActivityIndicator, View } from "react-native";
import { colors } from "../theme";
import { useAuth } from "../contexts/AuthContext";
import type { RootStackParamList, TabParamList } from "./types";
import { EventDetailScreen, EventRegisterScreen, EventRegisterSuccessScreen, EventsScreen } from "../screens/EventScreens";
import { HomeScreen } from "../screens/HomeScreen";
import { LoginScreen, RegisterScreen } from "../screens/AuthScreens";
import { NotificationsScreen, PollsScreen, RankingScreen, SupportScreen } from "../screens/CommunityScreens";
import { ProfileScreen } from "../screens/ProfileScreen";

const Stack = createNativeStackNavigator<RootStackParamList>();
const Tabs = createBottomTabNavigator<TabParamList>();

const navTheme = {
  ...DarkTheme,
  colors: {
    ...DarkTheme.colors,
    background: colors.background,
    card: colors.backgroundSoft,
    border: colors.border,
    text: colors.text,
    primary: colors.pink,
  },
};

export default function AppNavigator() {
  const { bootstrapping } = useAuth();

  if (bootstrapping) {
    return (
      <View style={{ flex: 1, alignItems: "center", justifyContent: "center", backgroundColor: colors.background }}>
        <ActivityIndicator color={colors.pink} />
      </View>
    );
  }

  return (
    <NavigationContainer theme={navTheme}>
      <Stack.Navigator screenOptions={{ headerShown: false, contentStyle: { backgroundColor: colors.background } }}>
        <Stack.Screen name="Main" component={MainTabs} />
        <Stack.Screen name="Login" component={LoginScreen} />
        <Stack.Screen name="Register" component={RegisterScreen} />
        <Stack.Screen name="EventDetail" component={EventDetailScreen} />
        <Stack.Screen name="EventRegister" component={EventRegisterScreen} />
        <Stack.Screen name="EventRegisterSuccess" component={EventRegisterSuccessScreen} />
        <Stack.Screen name="Polls" component={PollsScreen} />
        <Stack.Screen name="Notifications" component={NotificationsScreen} />
      </Stack.Navigator>
    </NavigationContainer>
  );
}

function MainTabs() {
  return (
    <Tabs.Navigator
      screenOptions={({ route }) => ({
        headerShown: false,
        tabBarStyle: {
          height: 72,
          paddingBottom: 10,
          paddingTop: 8,
          borderTopColor: colors.border,
          backgroundColor: colors.backgroundSoft,
        },
        tabBarActiveTintColor: colors.pink,
        tabBarInactiveTintColor: colors.muted,
        tabBarLabelStyle: {
          fontSize: 10,
          fontWeight: "800",
        },
        tabBarIcon: ({ color, size }) => <Ionicons name={iconFor(route.name)} size={size} color={color} />,
      })}
    >
      <Tabs.Screen name="Home" component={HomeScreen} options={{ title: "Home" }} />
      <Tabs.Screen name="Eventos" component={EventsScreen} options={{ title: "4Fun" }} />
      <Tabs.Screen name="Ranking" component={RankingScreen} />
      <Tabs.Screen name="Apoiar" component={SupportScreen} />
      <Tabs.Screen name="Perfil" component={ProfileScreen} />
    </Tabs.Navigator>
  );
}

function iconFor(routeName: keyof TabParamList) {
  const icons: Record<keyof TabParamList, keyof typeof Ionicons.glyphMap> = {
    Home: "home",
    Eventos: "flag",
    Ranking: "trophy",
    Apoiar: "heart",
    Perfil: "person",
  };

  return icons[routeName];
}
