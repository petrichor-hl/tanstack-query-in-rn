import { QueryClient, QueryClientProvider } from "@tanstack/react-query";
import * as ExpoDevice from "expo-device";
import { Stack } from "expo-router";
import { Platform } from "react-native";
import { useSyncQueriesExternal } from "react-query-external-sync";

export const queryClient = new QueryClient();

export default function RootLayout() {
  // Set up the sync hook - automatically disabled in production!
  useSyncQueriesExternal({
    queryClient,
    socketURL: "http://localhost:42831", // Default port for React Native DevTools
    deviceName: ExpoDevice.deviceName || Platform.OS,
    deviceId: Platform.OS,
    platform: Platform.OS,
    isDevice: ExpoDevice.isDevice, // Automatically detects real devices vs emulators
    enableLogs: false,
  });

  return (
    <QueryClientProvider client={queryClient}>
      <Stack />
    </QueryClientProvider>
  );
}
