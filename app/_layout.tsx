import 'react-native-gesture-handler';

import { Alert, Pressable, View } from 'react-native';

import { MaterialIcons } from '@expo/vector-icons';
import { Link, Stack } from 'expo-router';
import { StatusBar } from 'expo-status-bar';
import { GestureHandlerRootView } from 'react-native-gesture-handler';
import { SafeAreaProvider } from 'react-native-safe-area-context';

import { BagProvider } from '../lib/BagContext';

const APP_TITLE = 'My Golf Bag - Club Tracker';

function showHelp() {
  Alert.alert(
    'How to use',
    [
      'Tap a club to edit its name and distances.',
      'Long press a club to reorder your bag.',
      'Tap the info icons next to Avg or PB for column help.',
    ].join('\n\n'),
  );
}

export default function RootLayout() {
  return (
    <GestureHandlerRootView style={{ flex: 1 }}>
      <SafeAreaProvider>
        <BagProvider>
          <StatusBar style="light" />
          <Stack
            screenOptions={{
              headerStyle: { backgroundColor: '#1B4332' },
              headerTintColor: '#FFFFFF',
              headerTitleStyle: { fontWeight: '600', fontSize: 17 },
              contentStyle: { backgroundColor: '#F5F7F4' },
            }}
          >
            <Stack.Screen
              name="index"
              options={{
                title: APP_TITLE,
                headerRight: () => (
                  <View style={{ flexDirection: 'row', alignItems: 'center', marginRight: 10 }}>
                    <Link href="/settings" asChild>
                      <Pressable accessibilityLabel="Settings" style={{ padding: 4, marginRight: 4 }}>
                        <MaterialIcons name="settings" size={24} color="#FFFFFF" />
                      </Pressable>
                    </Link>
                    <Pressable
                      accessibilityLabel="Help"
                      onPress={showHelp}
                      style={{ padding: 4 }}
                    >
                      <MaterialIcons name="help-outline" size={24} color="#FFFFFF" />
                    </Pressable>
                  </View>
                ),
              }}
            />
            <Stack.Screen name="club/[id]" options={{ title: 'Club' }} />
            <Stack.Screen name="settings" options={{ title: 'Settings' }} />
          </Stack>
        </BagProvider>
      </SafeAreaProvider>
    </GestureHandlerRootView>
  );
}
