import { Link, Stack } from 'expo-router';
import { Pressable, Text } from 'react-native';
import { StatusBar } from 'expo-status-bar';
import { SafeAreaProvider } from 'react-native-safe-area-context';

import { BagProvider } from '../lib/BagContext';

export default function RootLayout() {
  return (
    <SafeAreaProvider>
      <BagProvider>
        <StatusBar style="light" />
        <Stack
        screenOptions={{
          headerStyle: { backgroundColor: '#1B4332' },
          headerTintColor: '#FFFFFF',
          headerTitleStyle: { fontWeight: '600' },
          contentStyle: { backgroundColor: '#F5F7F4' },
        }}
      >
        <Stack.Screen
          name="index"
          options={{
            title: 'My Golf Bag',
            headerRight: () => (
              <Link href="/settings" asChild>
                <Pressable
                  accessibilityLabel="Settings"
                  style={{ marginRight: 14, padding: 4 }}
                >
                  <Text style={{ color: '#FFFFFF', fontSize: 22 }}>⚙</Text>
                </Pressable>
              </Link>
            ),
          }}
        />
        <Stack.Screen name="club/[id]" options={{ title: 'Club' }} />
        <Stack.Screen name="settings" options={{ title: 'Settings' }} />
      </Stack>
      </BagProvider>
    </SafeAreaProvider>
  );
}
