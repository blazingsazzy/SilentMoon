import Button from "@/components/ui/Button";
import { colors, spacing, typography } from "@/constants/theme";
import { saveReminders } from "@/lib/storage/reminders";
import { useRouter } from "expo-router";
import { useEffect, useMemo, useRef, useState } from "react";
import {
  Alert,
  FlatList,
  NativeScrollEvent,
  NativeSyntheticEvent,
  StyleSheet,
  Text,
  TouchableOpacity,
  View,
} from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";

const DAYS = [
  { id: "SU", label: "SU" },
  { id: "M", label: "M" },
  { id: "T", label: "T" },
  { id: "W", label: "W" },
  { id: "TH", label: "TH" },
  { id: "F", label: "F" },
  { id: "S", label: "S" },
];

const HOURS = Array.from({ length: 12 }, (_, i) =>
  String(i + 1).padStart(2, "0"),
);
const MINUTES = Array.from({ length: 60 }, (_, i) =>
  String(i).padStart(2, "0"),
);
const PERIODS = ["AM", "PM"];

const ITEM_HEIGHT = 50;
const VISIBLE_ROWS = 3;
const WHEEL_HEIGHT = ITEM_HEIGHT * VISIBLE_ROWS;
const CENTER_OFFSET = ITEM_HEIGHT;

type LoopingWheelProps = {
  data: string[];
  value: string;
  onChange: (value: string) => void;
  textStyle?: object;
  selectedTextStyle?: object;
};

function LoopingWheel({
  data,
  value,
  onChange,
  textStyle,
  selectedTextStyle,
}: LoopingWheelProps) {
  const listRef = useRef<FlatList<number>>(null);

  // Small dataset, but large enough to feel continuous
  const LOOP_COUNT = 120;
  const totalItems = data.length * LOOP_COUNT;
  const middleLoop = Math.floor(LOOP_COUNT / 2);

  const indices = useMemo(
    () => Array.from({ length: totalItems }, (_, i) => i),
    [totalItems],
  );

  const getValueAtIndex = (index: number) => data[index % data.length];

  const getCenteredBaseIndex = (selectedValue: string) => {
    const valueIndex = Math.max(0, data.indexOf(selectedValue));
    return middleLoop * data.length + valueIndex;
  };

  const [selectedIndex, setSelectedIndex] = useState(
    getCenteredBaseIndex(value),
  );

  useEffect(() => {
    const nextIndex = getCenteredBaseIndex(value);
    setSelectedIndex(nextIndex);

    requestAnimationFrame(() => {
      listRef.current?.scrollToOffset({
        offset: nextIndex * ITEM_HEIGHT,
        animated: false,
      });
    });
  }, [value]);

  const recenterIfNeeded = (index: number) => {
    const lowThreshold = data.length * 10;
    const highThreshold = totalItems - data.length * 10;

    if (index < lowThreshold || index > highThreshold) {
      const normalized = index % data.length;
      const centeredIndex = middleLoop * data.length + normalized;

      setSelectedIndex(centeredIndex);

      requestAnimationFrame(() => {
        listRef.current?.scrollToOffset({
          offset: centeredIndex * ITEM_HEIGHT,
          animated: false,
        });
      });
    }
  };

  const handleMomentumEnd = (
    event: NativeSyntheticEvent<NativeScrollEvent>,
  ) => {
    const offsetY = event.nativeEvent.contentOffset.y;
    const rawIndex = Math.round(offsetY / ITEM_HEIGHT);
    const clampedIndex = Math.max(0, Math.min(rawIndex, totalItems - 1));
    const nextValue = getValueAtIndex(clampedIndex);

    setSelectedIndex(clampedIndex);
    onChange(nextValue);
    recenterIfNeeded(clampedIndex);
  };

  const renderItem = ({ item, index }: { item: number; index: number }) => {
    const itemValue = getValueAtIndex(item);
    const isSelected = index === selectedIndex;

    return (
      <View style={styles.wheelItem}>
        <Text
          style={[
            styles.pickerItem,
            textStyle,
            isSelected && styles.pickerItemSelected,
            isSelected && selectedTextStyle,
          ]}
        >
          {itemValue}
        </Text>
      </View>
    );
  };

  return (
    <View style={styles.wheelColumn}>
      <FlatList
        ref={listRef}
        data={indices}
        keyExtractor={(item) => item.toString()}
        renderItem={renderItem}
        showsVerticalScrollIndicator={false}
        snapToInterval={ITEM_HEIGHT}
        decelerationRate="fast"
        bounces={false}
        getItemLayout={(_, index) => ({
          length: ITEM_HEIGHT,
          offset: ITEM_HEIGHT * index,
          index,
        })}
        initialScrollIndex={getCenteredBaseIndex(value)}
        onMomentumScrollEnd={handleMomentumEnd}
        style={styles.wheelList}
        contentContainerStyle={{
          paddingVertical: CENTER_OFFSET,
        }}
      />
    </View>
  );
}

export default function RemindersScreen() {
  const router = useRouter();

  const [selectedHour, setSelectedHour] = useState("11");
  const [selectedMinute, setSelectedMinute] = useState("30");
  const [selectedPeriod, setSelectedPeriod] = useState("AM");
  const [selectedDays, setSelectedDays] = useState<string[]>([]);
  const [isSaving, setIsSaving] = useState(false);

  const toggleDay = (id: string) => {
    setSelectedDays((prev) =>
      prev.includes(id) ? prev.filter((d) => d !== id) : [...prev, id],
    );
  };

  const handleSave = async () => {
    if (selectedDays.length === 0) {
      Alert.alert(
        "No days selected",
        "Please select at least one day for your reminder.",
      );
      return;
    }

    try {
      setIsSaving(true);

      const timeString = `${selectedHour}:${selectedMinute} ${selectedPeriod}`;

      await saveReminders({
        time: timeString,
        days: selectedDays,
      });

      router.replace("/(tabs)/home");
    } catch (error) {
      Alert.alert("Error", "Could not save your reminders. Please try again.");
    } finally {
      setIsSaving(false);
    }
  };

  const handleNoThanks = () => {
    router.replace("/(tabs)/home");
  };

  return (
    <SafeAreaView style={styles.container} edges={["top"]}>
      <View style={styles.content}>
        <View style={styles.section}>
          <Text style={styles.sectionTitle}>
            What time would you{"\n"}like to meditate?
          </Text>

          <Text style={styles.sectionSubtext}>
            Any time you can choose but we recommend{"\n"}
            first thing in the morning.
          </Text>

          <View style={styles.pickerShell}>
            <View style={styles.selectionOverlay} />

            <LoopingWheel
              data={HOURS}
              value={selectedHour}
              onChange={setSelectedHour}
            />

            <LoopingWheel
              data={MINUTES}
              value={selectedMinute}
              onChange={setSelectedMinute}
            />

            <View style={styles.wheelColumn}>
              <FlatList
                data={PERIODS}
                keyExtractor={(item) => item}
                renderItem={({ item }) => {
                  const isSelected = item === selectedPeriod;
                  return (
                    <TouchableOpacity
                      style={styles.wheelItem}
                      activeOpacity={0.8}
                      onPress={() => setSelectedPeriod(item)}
                    >
                      <Text
                        style={[
                          styles.pickerItem,
                          styles.periodItem,
                          isSelected && styles.pickerItemSelected,
                        ]}
                      >
                        {item}
                      </Text>
                    </TouchableOpacity>
                  );
                }}
                showsVerticalScrollIndicator={false}
                style={styles.wheelList}
                contentContainerStyle={{
                  paddingVertical: CENTER_OFFSET,
                }}
              />
            </View>
          </View>
        </View>

        <View style={styles.section}>
          <Text style={styles.sectionTitle}>
            Which day would you{"\n"}like to meditate?
          </Text>

          <Text style={styles.sectionSubtext}>
            Everyday is best, but we recommend picking{"\n"}
            at least five.
          </Text>

          <View style={styles.daysContainer}>
            {DAYS.map((day) => {
              const isSelected = selectedDays.includes(day.id);

              return (
                <TouchableOpacity
                  key={day.id}
                  style={[
                    styles.dayButton,
                    isSelected && styles.dayButtonSelected,
                  ]}
                  onPress={() => toggleDay(day.id)}
                >
                  <Text
                    style={[
                      styles.dayLabel,
                      isSelected && styles.dayLabelSelected,
                    ]}
                  >
                    {day.label}
                  </Text>
                </TouchableOpacity>
              );
            })}
          </View>
        </View>

        <View style={styles.buttonContainer}>
          <Button
            label={isSaving ? "Saving..." : "Save"}
            onPress={handleSave}
            variant="primary"
            disabled={isSaving}
          />

          <TouchableOpacity
            onPress={handleNoThanks}
            style={styles.noThanksButton}
          >
            <Text style={styles.noThanksText}>NO THANKS</Text>
          </TouchableOpacity>
        </View>
      </View>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: colors.background,
  },
  content: {
    flex: 1,
    paddingHorizontal: spacing.screenPadding,
    paddingTop: 52,
    paddingBottom: 40,
    justifyContent: "space-between",
  },
  section: {
    marginBottom: 24,
  },
  sectionTitle: {
    fontSize: 24,
    fontWeight: "700",
    color: colors.textDark,
    lineHeight: 34,
    marginBottom: 8,
  },
  sectionSubtext: {
    fontSize: 13,
    color: colors.textMuted,
    lineHeight: 20,
    marginBottom: 24,
  },
  pickerShell: {
    height: WHEEL_HEIGHT + CENTER_OFFSET * 2,
    borderRadius: 16,
    backgroundColor: colors.inputBackground,
    overflow: "hidden",
    flexDirection: "row",
    position: "relative",
  },
  selectionOverlay: {
    position: "absolute",
    left: 0,
    right: 0,
    top: CENTER_OFFSET + ITEM_HEIGHT,
    height: ITEM_HEIGHT,
    borderTopWidth: 1,
    borderBottomWidth: 1,
    borderColor: colors.divider,
    zIndex: 2,
  },
  wheelColumn: {
    flex: 1,
  },
  wheelList: {
    flex: 1,
  },
  wheelItem: {
    height: ITEM_HEIGHT,
    alignItems: "center",
    justifyContent: "center",
  },
  pickerItem: {
    fontSize: 20,
    color: colors.textMuted,
    textAlign: "center",
  },
  pickerItemSelected: {
    fontSize: 24,
    fontWeight: "700",
    color: colors.textDark,
  },
  periodItem: {
    fontSize: 18,
  },
  daysContainer: {
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
  },
  dayButton: {
    width: 40,
    height: 40,
    borderRadius: 20,
    borderWidth: 1.5,
    borderColor: colors.divider,
    alignItems: "center",
    justifyContent: "center",
    backgroundColor: colors.background,
  },
  dayButtonSelected: {
    backgroundColor: colors.textDark,
    borderColor: colors.textDark,
  },
  dayLabel: {
    fontSize: 11,
    fontWeight: "600",
    color: colors.textMuted,
  },
  dayLabelSelected: {
    color: colors.white,
  },
  buttonContainer: {
    gap: 4,
  },
  noThanksButton: {
    paddingVertical: 16,
    alignItems: "center",
  },
  noThanksText: {
    ...typography.label,
    color: colors.textDark,
    fontWeight: "700",
  },
});
