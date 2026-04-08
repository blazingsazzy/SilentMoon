import {
  View,
  Text,
  StyleSheet,
  FlatList,
  TouchableOpacity,
  Image,
  ScrollView,
} from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { useState } from 'react';
import { useRouter } from 'expo-router';
import { topics, Topic } from '@/constants/topics';
import { colors, typography, spacing, layout, fonts } from '@/constants/theme';
import Button from '@/components/ui/Button';

export default function ChooseTopicScreen() {
  const router = useRouter();
  const [selectedIds, setSelectedIds] = useState<string[]>([]);

  const toggleTopic = (id: string) => {
    setSelectedIds((prev) =>
      prev.includes(id)
        ? prev.filter((item) => item !== id)
        : [...prev, id]
    );
  };

  const renderCard = ({ item, index }: { item: Topic; index: number }) => {
    const isSelected = selectedIds.includes(item.id);
    const isOdd = index % 2 !== 0;

    return (
      <TouchableOpacity
        style={[
          styles.card,
          { backgroundColor: item.color },
          isOdd && styles.cardOffset,
          isSelected && styles.cardSelected,
        ]}
        onPress={() => toggleTopic(item.id)}
        activeOpacity={0.85}
      >
        {/* Illustration */}
        <Image
          source={item.image}
          style={styles.cardImage}
          resizeMode="contain"
        />

        {/* Selected Overlay */}
        {isSelected && <View style={styles.selectedOverlay} />}

        {/* Selected Checkmark */}
        {isSelected && (
          <View style={styles.checkmarkContainer}>
            <Text style={styles.checkmark}>✓</Text>
          </View>
        )}

        {/* Label */}
        <Text style={styles.cardLabel}>{item.label}</Text>
      </TouchableOpacity>
    );
  };

  return (
    <SafeAreaView style={styles.container}>
      <ScrollView
        contentContainerStyle={styles.scrollContent}
        showsVerticalScrollIndicator={false}
      >

        {/* Header */}
        <View style={styles.header}>
          <Text style={styles.title}>
           What Brings you{'\n'}{' '}
        <Text style={styles.titleThin}>to Silent Moon?</Text>
        </Text>
          <Text style={styles.subtitle}>choose a topic to focus on:</Text>
        </View>

        {/* Topic Grid */}
        <FlatList
          data={topics}
          keyExtractor={(item) => item.id}
          renderItem={renderCard}
          numColumns={2}
          columnWrapperStyle={styles.row}
          scrollEnabled={false}
          contentContainerStyle={styles.grid}
        />

        {/* Continue Button */}
        <View style={styles.buttonContainer}>
          <Button
            label="Continue"
            onPress={() => router.push('/reminders')}
            variant="primary"
            disabled={selectedIds.length === 0}
          />
        </View>

      </ScrollView>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: colors.background,
  },
  scrollContent: {
    paddingHorizontal: spacing.screenPadding,
    paddingBottom: 40,
  },
  header: {
    marginTop: 52,
    marginBottom: spacing.sectionGap,
  },
  title: {
    fontSize: 28,
    fontWeight: '700',
    color: colors.textDark,
    lineHeight: 38,
    marginBottom: 8,
  },
  titleThin: {
  fontFamily: fonts.thin,
  fontWeight: '100',
  fontSize: 28,
  color: colors.textDark,
},
  subtitle: {
    fontSize: 14,
    color: colors.primary,
    textDecorationLine: 'underline',
  },
  grid: {
    gap: 16,
  },
  row: {
    justifyContent: 'space-between',
    gap: 16,
  },
  card: {
    flex: 1,
    height: 170,
    borderRadius: 16,
    overflow: 'hidden',
    padding: 12,
    justifyContent: 'flex-end',
  },
  cardOffset: {
    marginTop: 24,
  },
  cardSelected: {
    borderWidth: 3,
    borderColor: colors.white,
  },
  cardImage: {
    position: 'absolute',
    top: 8,
    right: 8,
    width: '75%',
    height: '70%',
  },
  selectedOverlay: {
    ...StyleSheet.absoluteFillObject,
    backgroundColor: 'rgba(0,0,0,0.25)',
    borderRadius: 16,
  },
  checkmarkContainer: {
    position: 'absolute',
    top: 10,
    left: 10,
    width: 28,
    height: 28,
    borderRadius: 14,
    backgroundColor: colors.white,
    alignItems: 'center',
    justifyContent: 'center',
  },
  checkmark: {
    color: colors.primary,
    fontWeight: '700',
    fontSize: 14,
  },
  cardLabel: {
    color: colors.white,
    fontWeight: '700',
    fontSize: 14,
    lineHeight: 20,
  },
  buttonContainer: {
    marginTop: 32,
  },
});