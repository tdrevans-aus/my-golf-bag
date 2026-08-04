import { useLocalSearchParams, useRouter } from 'expo-router';
import { useMemo, useState } from 'react';
import {
  Alert,
  Pressable,
  ScrollView,
  StyleSheet,
  Text,
  TextInput,
  View,
} from 'react-native';

import { useBag } from '../../lib/BagContext';
import { unitName } from '../../lib/units';

function parseDistance(value: string): number | null {
  const trimmed = value.trim();
  if (!trimmed) {
    return null;
  }

  const parsed = Number(trimmed);
  if (!Number.isFinite(parsed) || parsed < 0) {
    return null;
  }

  return Math.round(parsed);
}

export default function ClubScreen() {
  const router = useRouter();
  const { id } = useLocalSearchParams<{ id: string }>();
  const { clubs, unit, saveClub, deleteClub } = useBag();

  const isNew = id === 'new';
  const existingClub = useMemo(
    () => (isNew ? null : clubs.find((club) => club.id === id) ?? null),
    [clubs, id, isNew],
  );

  const [name, setName] = useState(existingClub?.name ?? '');
  const [averageText, setAverageText] = useState(
    existingClub?.average?.toString() ?? '',
  );
  const [pbText, setPbText] = useState(
    existingClub?.personalBest?.toString() ?? '',
  );

  const unitLabel = unitName(unit);

  const handleSave = async () => {
    const trimmedName = name.trim();
    if (!trimmedName) {
      Alert.alert('Club name required', 'Please enter a name for this club.');
      return;
    }

    const clubId = existingClub?.id ?? `club-${Date.now()}`;
    const duplicate = clubs.find(
      (club) =>
        club.id !== clubId &&
        club.name.trim().toLowerCase() === trimmedName.toLowerCase(),
    );
    if (duplicate) {
      Alert.alert(
        'Duplicate club',
        `"${duplicate.name}" is already in your bag. Use a different name.`,
      );
      return;
    }

    const average = parseDistance(averageText);
    const personalBest = parseDistance(pbText);

    if (averageText.trim() && average === null) {
      Alert.alert('Invalid average', 'Enter a valid number for average distance.');
      return;
    }

    if (pbText.trim() && personalBest === null) {
      Alert.alert('Invalid PB', 'Enter a valid number for personal best.');
      return;
    }

    const nextSortOrder =
      existingClub?.sortOrder ??
      (clubs.length > 0 ? Math.max(...clubs.map((club) => club.sortOrder)) + 1 : 0);

    await saveClub({
      id: clubId,
      name: trimmedName,
      average,
      personalBest,
      sortOrder: nextSortOrder,
    });

    router.back();
  };

  const handleDelete = () => {
    if (!existingClub) {
      return;
    }

    Alert.alert(
      'Delete club',
      `Remove ${existingClub.name} from your bag?`,
      [
        { text: 'Cancel', style: 'cancel' },
        {
          text: 'Delete',
          style: 'destructive',
          onPress: async () => {
            await deleteClub(existingClub.id);
            router.back();
          },
        },
      ],
    );
  };

  return (
    <ScrollView
      contentContainerStyle={styles.container}
      keyboardShouldPersistTaps="handled"
    >
      <Text style={styles.label}>Club name</Text>
      <TextInput
        style={styles.input}
        value={name}
        onChangeText={setName}
        placeholder="e.g. 7 Iron"
        placeholderTextColor="#9AA89F"
      />

      <Text style={styles.label}>Average distance ({unitLabel})</Text>
      <TextInput
        style={styles.input}
        value={averageText}
        onChangeText={setAverageText}
        placeholder="Optional"
        placeholderTextColor="#9AA89F"
        keyboardType="number-pad"
      />

      <Text style={styles.label}>Personal best ({unitLabel})</Text>
      <TextInput
        style={styles.input}
        value={pbText}
        onChangeText={setPbText}
        placeholder="Optional"
        placeholderTextColor="#9AA89F"
        keyboardType="number-pad"
      />

      <Pressable style={styles.saveButton} onPress={handleSave}>
        <Text style={styles.saveButtonText}>Save club</Text>
      </Pressable>

      {!isNew && existingClub && (
        <Pressable style={styles.deleteButton} onPress={handleDelete}>
          <Text style={styles.deleteButtonText}>Delete club</Text>
        </Pressable>
      )}
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  container: {
    padding: 16,
    gap: 8,
  },
  label: {
    fontSize: 14,
    fontWeight: '600',
    color: '#1B4332',
    marginTop: 8,
  },
  input: {
    backgroundColor: '#FFFFFF',
    borderWidth: 1,
    borderColor: '#DDE5DF',
    borderRadius: 10,
    paddingHorizontal: 14,
    paddingVertical: 12,
    fontSize: 16,
    color: '#1B4332',
  },
  saveButton: {
    backgroundColor: '#1B4332',
    borderRadius: 12,
    paddingVertical: 16,
    alignItems: 'center',
    marginTop: 16,
  },
  saveButtonText: {
    color: '#FFFFFF',
    fontSize: 16,
    fontWeight: '600',
  },
  deleteButton: {
    borderRadius: 12,
    paddingVertical: 16,
    alignItems: 'center',
    marginTop: 8,
    borderWidth: 1,
    borderColor: '#E57373',
  },
  deleteButtonText: {
    color: '#C62828',
    fontSize: 16,
    fontWeight: '600',
  },
});
