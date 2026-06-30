import * as SecureStore from "expo-secure-store";

const TOKEN_KEY = "escuderia_titoz_access_token";

export const tokenStorage = {
  getToken() {
    return SecureStore.getItemAsync(TOKEN_KEY);
  },
  setToken(token: string) {
    return SecureStore.setItemAsync(TOKEN_KEY, token);
  },
  clearToken() {
    return SecureStore.deleteItemAsync(TOKEN_KEY);
  },
};
