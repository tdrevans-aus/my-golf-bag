import { useRouter } from 'expo-router';
import { useState } from 'react';
import {
  ActivityIndicator,
  FlatList,
  Pressable,
  StyleSheet,
  Text,
  View,
} from 'react-native';
import { useSafeAreaInsets } from 'react-native-safe-area-context';

import { useBag } from '../lib/BagContext';
import { unitLabel } from '../lib/units';

const CLUBS_PER_SCREEN = 14;
const EXTRA_BOTTOM_PADDING = 12;

function formatDistance(value: number | null, unit: 'yards' | 'metres') {
  if (value === null) {
    return '—';
  }
  return `${value}${unitLabel(unit)}`;
}

export default function BagScreen() {
  const router = useRouter();
  const { clubs, unit, isLoading } = useBag();
  const [listBodyHeight, setListBodyHeight] = useState(0);
  const insets = useSafeAreaInsets();
  const bottomPadding = Math.max(insets.bottom, 16) + EXTRA_BOTTOM_PADDING;

  const rowHeight =
    listBodyHeight > 0 ? listBodyHeight / CLUBS_PER_SCREEN : undefined;
  const nameSize = rowHeight ? Math.min(17, Math.round(rowHeight * 0.38)) : 15;
  const statSize = rowHeight ? Math.min(16, Math.round(rowHeight * 0.34)) : 14;

  if (isLoading) {
    return (
      <View style={styles.centered}>
        <ActivityIndicator size="large" color="#1B4332" />
      </View>
    );
  }

  return (
    <View style={[styles.container, { paddingBottom: bottomPadding }]}>
      <View style={styles.listCard}>
        <View style={styles.listHeader}>
          <Text style={[styles.headerCell, styles.clubColumn]}>Club</Text>
          <Text style={[styles.headerCell, styles.statColumn]}>Avg</Text>
          <Text style={[styles.headerCell, styles.statColumn]}>PB</Text>
        </View>

        <View
          style={styles.listBody}
          onLayout={(event) => {
            setListBodyHeight(event.nativeEvent.layout.height);
          }}
        >
          <FlatList
            data={clubs}
            keyExtractor={(item) => item.id}
            scrollEnabled={clubs.length > CLUBS_PER_SCREEN}
            contentContainerStyle={clubs.length === 0 ? styles.emptyList : undefined}
            getItemLayout={
              rowHeight
                ? (_, index) => ({
                    length: rowHeight,
                    offset: rowHeight * index,
                    index,
                  })
                : undefined
            }
            ListEmptyComponent={
              <Text style={styles.emptyText}>
                No clubs yet. Add your first club below.
              </Text>
            }
            renderItem={({ item }) => (
              <Pressable
                style={[styles.row, rowHeight ? { height: rowHeight } : null]}
                onPress={() => router.push(`/club/${item.id}`)}
              >
                <Text
                  style={[styles.clubName, styles.clubColumn, { fontSize: nameSize }]}
                  numberOfLines={1}
                >
                  {item.name}
                </Text>
                <Text style={[styles.statValue, styles.statColumn, { fontSize: statSize }]}>
                  {formatDistance(item.average, unit)}
                </Text>
                <Text style={[styles.statValue, styles.statColumn, { fontSize: statSize }]}>
                  {formatDistance(item.personalBest, unit)}
                </Text>
              </Pressable>
            )}
          />
        </View>
      </View>

      <Pressable
        style={styles.addButton}
        onPress={() => router.push('/club/new')}
      >
        <Text style={styles.addButtonText}>+ Add club</Text>
      </Pressable>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    paddingHorizontal: 12,
    paddingTop: 8,
  },
  centered: {
    flex: 1,
    alignItems: 'center',
    justifyContent: 'center',
  },
  listCard: {
    flex: 1,
    backgroundColor: '#FFFFFF',
    borderRadius: 10,
    borderWidth: 1,
    borderColor: '#E0E8E3',
    overflow: 'hidden',
  },
  listBody: {
    flex: 1,
  },
  listHeader: {
    flexDirection: 'row',
    alignItems: 'center',
    paddingHorizontal: 10,
    paddingVertical: 8,
    backgroundColor: '#EEF3EF',
    borderBottomWidth: 1,
    borderBottomColor: '#E0E8E3',
  },
  headerCell: {
    fontSize: 12,
    fontWeight: '700',
    color: '#5C6B63',
    textTransform: 'uppercase',
    letterSpacing: 0.4,
  },
  clubColumn: {
    flex: 1,
    paddingRight: 8,
  },
  statColumn: {
    width: 56,
    textAlign: 'right',
  },
  row: {
    flexDirection: 'row',
    alignItems: 'center',
    paddingHorizontal: 10,
    borderBottomWidth: StyleSheet.hairlineWidth,
    borderBottomColor: '#E8ECE9',
  },
  clubName: {
    fontWeight: '500',
    color: '#1B4332',
  },
  statValue: {
    fontWeight: '600',
    color: '#2D6A4F',
  },
  emptyList: {
    flexGrow: 1,
    justifyContent: 'center',
    padding: 16,
  },
  emptyText: {
    textAlign: 'center',
    color: '#7A8A80',
    fontSize: 14,
  },
  addButton: {
    backgroundColor: '#1B4332',
    borderRadius: 10,
    paddingVertical: 11,
    alignItems: 'center',
    marginTop: 8,
  },
  addButtonText: {
    color: '#FFFFFF',
    fontSize: 15,
    fontWeight: '600',
  },
});
