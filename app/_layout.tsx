import 'react-native-gesture-handler';

import { Alert, Platform, Pressable, StyleSheet, Text, View } from 'react-native';

import { MaterialIcons } from '@expo/vector-icons';
import { Link, Stack, useRouter } from 'expo-router';
import { StatusBar } from 'expo-status-bar';
import { GestureHandlerRootView } from 'react-native-gesture-handler';
import { SafeAreaProvider, useSafeAreaInsets } from 'react-native-safe-area-context';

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

function HomeHeaderActions() {
  return (
    <View style={[styles.homeHeaderActions, styles.androidHeaderActions]}>
      <Link href="/settings" asChild>
        <Pressable accessibilityLabel="Settings" style={{ padding: 4, marginRight: 4 }}>
          <MaterialIcons name="settings" size={24} color="#FFFFFF" />
        </Pressable>
      </Link>
      <Pressable accessibilityLabel="Help" onPress={showHelp} style={{ padding: 4 }}>
        <MaterialIcons name="help-outline" size={24} color="#FFFFFF" />
      </Pressable>
    </View>
  );
}

function HomeHeader() {
  const insets = useSafeAreaInsets();
  const router = useRouter();

  return (
    <View style={[styles.homeHeader, { paddingTop: insets.top }]}>
      <Text style={styles.homeHeaderTitle} numberOfLines={1}>
        {APP_TITLE}
      </Text>
      <View style={styles.homeHeaderActions}>
        <Pressable
          accessibilityLabel="Settings"
          accessibilityRole="button"
          hitSlop={8}
          onPress={() => router.push('/settings')}
          style={({ pressed }) => [styles.headerIconButton, pressed && styles.headerIconButtonPressed]}
        >
          <MaterialIcons name="settings" size={24} color="#FFFFFF" />
        </Pressable>
        <Pressable
          accessibilityLabel="Help"
          accessibilityRole="button"
          hitSlop={8}
          onPress={showHelp}
          style={({ pressed }) => [styles.headerIconButton, pressed && styles.headerIconButtonPressed]}
        >
          <MaterialIcons name="help-outline" size={24} color="#FFFFFF" />
        </Pressable>
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  homeHeader: {
    backgroundColor: '#1B4332',
    paddingHorizontal: 16,
    paddingBottom: 12,
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    gap: 12,
  },
  homeHeaderTitle: {
    color: '#FFFFFF',
    fontWeight: '600',
    fontSize: 17,
    flex: 1,
  },
  homeHeaderActions: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 4,
  },
  androidHeaderActions: {
    marginRight: 10,
  },
  headerIconButton: {
    padding: 8,
    borderRadius: 8,
  },
  headerIconButtonPressed: {
    backgroundColor: 'rgba(255, 255, 255, 0.18)',
  },
});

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
                ...(Platform.OS === 'ios'
                  ? { header: () => <HomeHeader /> }
                  : { headerRight: () => <HomeHeaderActions /> }),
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
