import { MaterialIcons } from '@expo/vector-icons';
import { useRouter } from 'expo-router';
import { useCallback, useEffect, useState } from 'react';
import {
  ActivityIndicator,
  Alert,
  NativeScrollEvent,
  NativeSyntheticEvent,
  Pressable,
  StyleSheet,
  Text,
  View,
} from 'react-native';
import DraggableFlatList, {
  ScaleDecorator,
  type RenderItemParams,
} from 'react-native-draggable-flatlist';
import { useSafeAreaInsets } from 'react-native-safe-area-context';

import { useBag } from '../lib/BagContext';
import type { Club } from '../lib/types';
import { unitLabel } from '../lib/units';

const CLUBS_PER_SCREEN = 13;
const PEEK_ROWS_WHEN_OVERFLOW = 12.5;
const EXTRA_BOTTOM_PADDING = 12;
const SCROLL_END_THRESHOLD = 8;

function formatDistance(value: number | null, unit: 'yards' | 'metres') {
  if (value === null) {
    return '—';
  }
  return `${value}${unitLabel(unit)}`;
}

function isNearScrollEnd(event: NativeScrollEvent) {
  const { contentOffset, layoutMeasurement, contentSize } = event;
  return (
    contentOffset.y + layoutMeasurement.height >=
    contentSize.height - SCROLL_END_THRESHOLD
  );
}

export default function BagScreen() {
  const router = useRouter();
  const { clubs, unit, isLoading, reorderClubs } = useBag();
  const [listBodyHeight, setListBodyHeight] = useState(0);
  const [canScrollDown, setCanScrollDown] = useState(false);
  const [reorderMode, setReorderMode] = useState(false);
  const insets = useSafeAreaInsets();
  const bottomPadding = Math.max(insets.bottom, 16) + EXTRA_BOTTOM_PADDING;

  const hasOverflow = clubs.length > CLUBS_PER_SCREEN;
  const visibleRows = hasOverflow ? PEEK_ROWS_WHEN_OVERFLOW : CLUBS_PER_SCREEN;
  const rowHeight =
    listBodyHeight > 0 ? listBodyHeight / visibleRows : undefined;
  const nameSize = rowHeight ? Math.min(17, Math.round(rowHeight * 0.38)) : 15;
  const statSize = rowHeight ? Math.min(16, Math.round(rowHeight * 0.34)) : 14;

  const updateScrollHint = useCallback(
    (event: NativeScrollEvent) => {
      if (!hasOverflow) {
        setCanScrollDown(false);
        return;
      }

      setCanScrollDown(!isNearScrollEnd(event));
    },
    [hasOverflow],
  );

  useEffect(() => {
    setCanScrollDown(hasOverflow);
  }, [hasOverflow, clubs.length]);

  const handleScroll = useCallback(
    (event: NativeSyntheticEvent<NativeScrollEvent>) => {
      updateScrollHint(event.nativeEvent);
    },
    [updateScrollHint],
  );

  const handleContentSizeChange = useCallback(
    (_width: number, height: number) => {
      if (!hasOverflow || listBodyHeight <= 0) {
        setCanScrollDown(false);
        return;
      }

      setCanScrollDown(height > listBodyHeight + SCROLL_END_THRESHOLD);
    },
    [hasOverflow, listBodyHeight],
  );

  const handleDragEnd = useCallback(
    ({ data }: { data: Club[] }) => {
      reorderClubs(data);
      setReorderMode(false);
    },
    [reorderClubs],
  );

  const renderItem = useCallback(
    ({ item, drag, isActive }: RenderItemParams<Club>) => {
      const showHandle = reorderMode || isActive;

      return (
        <ScaleDecorator>
          <Pressable
            style={({ pressed }) => [
              styles.row,
              rowHeight ? { height: rowHeight } : null,
              isActive && styles.rowDragging,
              reorderMode && !isActive && styles.rowReorderMode,
              pressed && !isActive && styles.rowPressed,
            ]}
            onPress={() => {
              if (reorderMode) {
                setReorderMode(false);
                return;
              }
              router.push(`/club/${item.id}`);
            }}
            onLongPress={() => {
              setReorderMode(true);
              drag();
            }}
            delayLongPress={350}
            accessibilityRole="button"
            accessibilityLabel={`Edit ${item.name}`}
            accessibilityHint="Tap to edit. Long press to reorder."
          >
            {showHandle ? (
              <Pressable
                style={styles.dragHandle}
                onLongPress={drag}
                delayLongPress={120}
                accessibilityRole="button"
                accessibilityLabel={`Reorder ${item.name}`}
              >
                <MaterialIcons name="drag-handle" size={20} color="#7A8A80" />
              </Pressable>
            ) : null}
            <Text
              style={[styles.clubName, styles.clubColumn, { fontSize: nameSize }]}
              numberOfLines={1}
            >
              {item.name}
            </Text>
            <Text style={[styles.statValue, styles.statValueColumn, { fontSize: statSize }]}>
              {formatDistance(item.average, unit)}
            </Text>
            <Text style={[styles.statValue, styles.statValueColumn, { fontSize: statSize }]}>
              {formatDistance(item.personalBest, unit)}
            </Text>
          </Pressable>
        </ScaleDecorator>
      );
    },
    [nameSize, reorderMode, rowHeight, router, statSize, unit],
  );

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
          <View style={styles.statColumn}>
            <View style={styles.statHeader}>
              <Text style={[styles.headerCell, styles.statHeaderText]}>Avg</Text>
              <Pressable
                hitSlop={8}
                accessibilityRole="button"
                accessibilityLabel="What is average distance?"
                onPress={() =>
                  Alert.alert('Avg', 'Your typical distance with this club.')
                }
              >
                <MaterialIcons name="info-outline" size={14} color="#7A8A80" />
              </Pressable>
            </View>
          </View>
          <View style={styles.statColumn}>
            <View style={styles.statHeader}>
              <Text style={[styles.headerCell, styles.statHeaderText]}>PB</Text>
              <Pressable
                hitSlop={8}
                accessibilityRole="button"
                accessibilityLabel="What is personal best?"
                onPress={() =>
                  Alert.alert('PB', 'Your personal best (longest) distance with this club.')
                }
              >
                <MaterialIcons name="info-outline" size={14} color="#7A8A80" />
              </Pressable>
            </View>
          </View>
        </View>

        <View
          style={styles.listBody}
          onLayout={(event) => {
            setListBodyHeight(event.nativeEvent.layout.height);
          }}
        >
          <DraggableFlatList
            data={clubs}
            keyExtractor={(item) => item.id}
            onDragEnd={handleDragEnd}
            scrollEnabled={hasOverflow}
            showsVerticalScrollIndicator={hasOverflow}
            onScroll={handleScroll}
            scrollEventThrottle={16}
            onContentSizeChange={handleContentSizeChange}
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
            renderItem={renderItem}
          />

          {canScrollDown && (
            <View pointerEvents="none" style={styles.scrollHintBar}>
              <MaterialIcons name="expand-more" size={16} color="#7A8A80" />
              <Text style={styles.scrollHintText}>Scroll for more clubs</Text>
            </View>
          )}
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
    position: 'relative',
  },
  listHeader: {
    flexDirection: 'row',
    alignItems: 'center',
    paddingHorizontal: 10,
    paddingTop: 8,
    paddingBottom: 8,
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
    width: 64,
    alignItems: 'flex-end',
  },
  statHeader: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 3,
  },
  statHeaderText: {
    textAlign: 'right',
  },
  statValueColumn: {
    width: 64,
    textAlign: 'right',
  },
  row: {
    flexDirection: 'row',
    alignItems: 'center',
    paddingHorizontal: 10,
    borderBottomWidth: StyleSheet.hairlineWidth,
    borderBottomColor: '#E8ECE9',
  },
  rowPressed: {
    backgroundColor: '#F0F5F1',
  },
  rowReorderMode: {
    backgroundColor: '#F7FAF8',
  },
  rowDragging: {
    backgroundColor: '#E8F0EA',
    shadowColor: '#1B4332',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.12,
    shadowRadius: 4,
    elevation: 3,
  },
  dragHandle: {
    width: 28,
    marginRight: 2,
    marginLeft: -4,
    alignItems: 'center',
    justifyContent: 'center',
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
  scrollHintBar: {
    position: 'absolute',
    left: 0,
    right: 0,
    bottom: 0,
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    gap: 2,
    paddingVertical: 4,
    backgroundColor: 'rgba(255, 255, 255, 0.92)',
    borderTopWidth: StyleSheet.hairlineWidth,
    borderTopColor: '#DDE5DF',
  },
  scrollHintText: {
    fontSize: 11,
    color: '#7A8A80',
    fontWeight: '500',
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
