
import React, { useState } from 'react';
import {
  View,
  Text,
  StyleSheet,
  ScrollView,
  TouchableOpacity,
  useColorScheme,
  ActivityIndicator,
  Platform,
  Image,
  ImageSourcePropType,
} from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { IconSymbol } from '@/components/IconSymbol';
import { colors } from '@/styles/commonStyles';
import { useQuests } from '@/hooks/useQuests';
import { QuestItem } from '@/components/QuestItem';
import { AddQuestModal } from '@/components/AddQuestModal';

// Helper to resolve image sources (handles both local require() and remote URLs)
function resolveImageSource(source: string | number | ImageSourcePropType | undefined): ImageSourcePropType {
  if (!source) return { uri: '' };
  if (typeof source === 'string') return { uri: source };
  return source as ImageSourcePropType;
}

export default function HomeScreen() {
  const colorScheme = useColorScheme();
  const isDark = colorScheme === 'dark';
  const [showAddModal, setShowAddModal] = useState(false);
  
  const {
    quests,
    loading,
    toggleQuest,
    addQuest,
    updateQuest,
    deleteQuest,
    completedCount,
    totalCount,
  } = useQuests();

  const bgColor = isDark ? colors.backgroundDark : colors.background;
  const textColor = isDark ? colors.textDark : colors.text;
  const secondaryTextColor = isDark ? colors.textSecondaryDark : colors.textSecondary;
  const progressPercent = totalCount > 0 ? Math.round((completedCount / totalCount) * 100) : 0;
  const progressText = `${completedCount}/${totalCount} completed`;
  const percentText = `${progressPercent}%`;

  if (loading) {
    const loadingBgColor = isDark ? colors.backgroundDark : colors.background;
    return (
      <View style={[styles.loadingContainer, { backgroundColor: loadingBgColor }]}>
        <ActivityIndicator size="large" color={colors.primary} />
      </View>
    );
  }

  return (
    <SafeAreaView style={[styles.container, { backgroundColor: bgColor }]} edges={['top']}>
      <View style={styles.header}>
        <View style={styles.headerTop}>
          <Image
            source={resolveImageSource(require('@/assets/images/final_quest_240x240.png'))}
            style={styles.questImage}
            resizeMode="contain"
          />
          <View style={styles.headerTextContainer}>
            <Text style={[styles.title, { color: textColor }]}>
              Side Quests
            </Text>
            <Text style={[styles.subtitle, { color: secondaryTextColor }]}>
              Break the Monotony
            </Text>
          </View>
        </View>
        <Text style={[styles.quote, { color: colors.primary }]}>
          &quot;You&apos;re bored because you&apos;re not doing side quests.&quot;
        </Text>
      </View>

      <View style={styles.progressSection}>
        <View style={styles.progressHeader}>
          <Text style={[styles.progressText, { color: textColor }]}>
            {progressText}
          </Text>
          <Text style={[styles.progressPercent, { color: colors.primary }]}>
            {percentText}
          </Text>
        </View>
        <View style={[styles.progressBarBg, { backgroundColor: isDark ? colors.borderDark : colors.border }]}>
          <View
            style={[
              styles.progressBarFill,
              { backgroundColor: colors.success, width: `${progressPercent}%` },
            ]}
          />
        </View>
      </View>

      <ScrollView
        style={styles.scrollView}
        contentContainerStyle={styles.scrollContent}
        showsVerticalScrollIndicator={false}
      >
        {quests.map((quest, index) => (
          <QuestItem
            key={quest.id}
            quest={quest}
            index={index}
            onToggle={() => toggleQuest(quest.id)}
            onUpdate={(title) => updateQuest(quest.id, title)}
            onDelete={() => deleteQuest(quest.id)}
          />
        ))}

        <View style={styles.bottomPadding} />
      </ScrollView>

      <TouchableOpacity
        style={[styles.fab, { backgroundColor: colors.primary }]}
        onPress={() => {
          console.log('Add quest button pressed');
          setShowAddModal(true);
        }}
        activeOpacity={0.8}
      >
        <IconSymbol
          ios_icon_name="plus"
          android_material_icon_name="add"
          size={28}
          color="#fff"
        />
      </TouchableOpacity>

      <AddQuestModal
        visible={showAddModal}
        onClose={() => setShowAddModal(false)}
        onAdd={addQuest}
      />
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
  },
  loadingContainer: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
  },
  header: {
    paddingHorizontal: 20,
    paddingTop: Platform.OS === 'android' ? 20 : 8,
    paddingBottom: 16,
  },
  headerTop: {
    flexDirection: 'row',
    alignItems: 'center',
    marginBottom: 8,
  },
  questImage: {
    width: 60,
    height: 60,
    marginRight: 12,
  },
  headerTextContainer: {
    flex: 1,
  },
  title: {
    fontSize: 32,
    fontWeight: '800',
    marginBottom: 4,
  },
  subtitle: {
    fontSize: 18,
    fontWeight: '600',
  },
  quote: {
    fontSize: 14,
    fontStyle: 'italic',
    fontWeight: '500',
  },
  progressSection: {
    paddingHorizontal: 20,
    paddingBottom: 16,
  },
  progressHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: 8,
  },
  progressText: {
    fontSize: 16,
    fontWeight: '600',
  },
  progressPercent: {
    fontSize: 16,
    fontWeight: '700',
  },
  progressBarBg: {
    height: 8,
    borderRadius: 4,
    overflow: 'hidden',
  },
  progressBarFill: {
    height: '100%',
    borderRadius: 4,
  },
  scrollView: {
    flex: 1,
  },
  scrollContent: {
    paddingHorizontal: 20,
    paddingBottom: 100,
  },
  bottomPadding: {
    height: 20,
  },
  fab: {
    position: 'absolute',
    bottom: 90,
    right: 20,
    width: 56,
    height: 56,
    borderRadius: 28,
    justifyContent: 'center',
    alignItems: 'center',
    ...Platform.select({
      ios: {
        shadowColor: '#000',
        shadowOffset: { width: 0, height: 4 },
        shadowOpacity: 0.15,
        shadowRadius: 12,
      },
      android: {
        elevation: 5,
      },
    }),
  },
});
