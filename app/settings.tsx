import { Pressable, StyleSheet, Text, View } from 'react-native';

import { useBag } from '../lib/BagContext';
import type { DistanceUnit } from '../lib/types';
import { unitName } from '../lib/units';

function UnitOption({
  label,
  selected,
  onPress,
}: {
  label: string;
  selected: boolean;
  onPress: () => void;
}) {
  return (
    <Pressable
      style={[styles.option, selected && styles.optionSelected]}
      onPress={onPress}
    >
      <Text style={[styles.optionText, selected && styles.optionTextSelected]}>
        {label}
      </Text>
    </Pressable>
  );
}

export default function SettingsScreen() {
  const { unit, setUnit } = useBag();

  const handleUnitChange = (next: DistanceUnit) => {
    void setUnit(next);
  };

  return (
    <View style={styles.container}>
      <Text style={styles.heading}>Distance unit</Text>
      <Text style={styles.description}>
        Switching units converts your saved club distances automatically.
      </Text>

      <View style={styles.options}>
        <UnitOption
          label={unitName('yards')}
          selected={unit === 'yards'}
          onPress={() => handleUnitChange('yards')}
        />
        <UnitOption
          label={unitName('metres')}
          selected={unit === 'metres'}
          onPress={() => handleUnitChange('metres')}
        />
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    padding: 16,
  },
  heading: {
    fontSize: 18,
    fontWeight: '600',
    color: '#1B4332',
    marginBottom: 8,
  },
  description: {
    fontSize: 14,
    color: '#5C6B63',
    marginBottom: 20,
    lineHeight: 20,
  },
  options: {
    flexDirection: 'row',
    gap: 12,
  },
  option: {
    flex: 1,
    backgroundColor: '#FFFFFF',
    borderWidth: 1,
    borderColor: '#DDE5DF',
    borderRadius: 12,
    paddingVertical: 16,
    alignItems: 'center',
  },
  optionSelected: {
    backgroundColor: '#1B4332',
    borderColor: '#1B4332',
  },
  optionText: {
    fontSize: 16,
    fontWeight: '600',
    color: '#1B4332',
  },
  optionTextSelected: {
    color: '#FFFFFF',
  },
});
