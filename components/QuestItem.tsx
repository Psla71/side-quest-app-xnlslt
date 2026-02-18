
import React, { useState } from 'react';
import {
  View,
  Text,
  TouchableOpacity,
  StyleSheet,
  useColorScheme,
  TextInput,
  Modal,
  Pressable,
  Platform,
} from 'react-native';
import { IconSymbol } from '@/components/IconSymbol';
import { colors } from '@/styles/commonStyles';
import { Quest } from '@/types/Quest';

interface QuestItemProps {
  quest: Quest;
  index: number;
  onToggle: () => void;
  onUpdate: (title: string) => void;
  onDelete: () => void;
}

export function QuestItem({ quest, index, onToggle, onUpdate, onDelete }: QuestItemProps) {
  const colorScheme = useColorScheme();
  const isDark = colorScheme === 'dark';
  const [isEditing, setIsEditing] = useState(false);
  const [editText, setEditText] = useState(quest.title);
  const [showDeleteModal, setShowDeleteModal] = useState(false);

  const handleSaveEdit = () => {
    console.log('Saving edit for quest:', quest.id);
    if (editText.trim()) {
      onUpdate(editText.trim());
      setIsEditing(false);
    }
  };

  const handleCancelEdit = () => {
    console.log('Canceling edit for quest:', quest.id);
    setEditText(quest.title);
    setIsEditing(false);
  };

  const handleDeleteConfirm = () => {
    console.log('Delete confirmed for quest:', quest.id);
    setShowDeleteModal(false);
    onDelete();
  };

  const questNumber = `${index + 1}.`;
  const checkboxColor = quest.completed ? colors.success : (isDark ? colors.borderDark : colors.border);
  const textColor = isDark ? colors.textDark : colors.text;
  const secondaryTextColor = isDark ? colors.textSecondaryDark : colors.textSecondary;
  const cardBg = isDark ? colors.cardDark : colors.card;
  const borderColor = isDark ? colors.borderDark : colors.border;

  return (
    <React.Fragment>
      <View style={[styles.container, { backgroundColor: cardBg, borderColor }]}>
        <View style={styles.leftSection}>
          <Text style={[styles.number, { color: secondaryTextColor }]}>
            {questNumber}
          </Text>
          
          <TouchableOpacity
            onPress={onToggle}
            style={[styles.checkbox, { borderColor: checkboxColor }]}
            activeOpacity={0.7}
          >
            {quest.completed && (
              <IconSymbol
                ios_icon_name="checkmark"
                android_material_icon_name="check"
                size={18}
                color={colors.success}
              />
            )}
          </TouchableOpacity>
        </View>

        <View style={styles.contentSection}>
          {isEditing ? (
            <React.Fragment>
              <TextInput
                style={[styles.input, { color: textColor, borderColor }]}
                value={editText}
                onChangeText={setEditText}
                multiline
                autoFocus
              />
              <View style={styles.editActions}>
                <TouchableOpacity
                  onPress={handleSaveEdit}
                  style={[styles.editButton, { backgroundColor: colors.primary }]}
                >
                  <Text style={styles.editButtonText}>Save</Text>
                </TouchableOpacity>
                <TouchableOpacity
                  onPress={handleCancelEdit}
                  style={[styles.editButton, { backgroundColor: secondaryTextColor }]}
                >
                  <Text style={styles.editButtonText}>Cancel</Text>
                </TouchableOpacity>
              </View>
            </React.Fragment>
          ) : (
            <React.Fragment>
              <TouchableOpacity onPress={onToggle} activeOpacity={0.7}>
                <Text
                  style={[
                    styles.title,
                    { color: textColor },
                    quest.completed && styles.completedText,
                  ]}
                >
                  {quest.title}
                </Text>
              </TouchableOpacity>
            </React.Fragment>
          )}
        </View>

        {!isEditing && (
          <View style={styles.actions}>
            <TouchableOpacity
              onPress={() => {
                console.log('Edit button pressed for quest:', quest.id);
                setIsEditing(true);
              }}
              style={styles.actionButton}
            >
              <IconSymbol
                ios_icon_name="pencil"
                android_material_icon_name="edit"
                size={20}
                color={colors.primary}
              />
            </TouchableOpacity>
            <TouchableOpacity
              onPress={() => {
                console.log('Delete button pressed for quest:', quest.id);
                setShowDeleteModal(true);
              }}
              style={styles.actionButton}
            >
              <IconSymbol
                ios_icon_name="trash"
                android_material_icon_name="delete"
                size={20}
                color={colors.textSecondary}
              />
            </TouchableOpacity>
          </View>
        )}
      </View>

      <Modal
        visible={showDeleteModal}
        transparent
        animationType="fade"
        onRequestClose={() => setShowDeleteModal(false)}
      >
        <Pressable
          style={styles.modalOverlay}
          onPress={() => setShowDeleteModal(false)}
        >
          <Pressable style={[styles.modalContent, { backgroundColor: cardBg }]}>
            <Text style={[styles.modalTitle, { color: textColor }]}>Delete Quest?</Text>
            <Text style={[styles.modalMessage, { color: secondaryTextColor }]}>
              Are you sure you want to delete this quest? This action cannot be undone.
            </Text>
            <View style={styles.modalActions}>
              <TouchableOpacity
                onPress={() => setShowDeleteModal(false)}
                style={[styles.modalButton, { backgroundColor: secondaryTextColor }]}
              >
                <Text style={styles.modalButtonText}>Cancel</Text>
              </TouchableOpacity>
              <TouchableOpacity
                onPress={handleDeleteConfirm}
                style={[styles.modalButton, { backgroundColor: '#ef4444' }]}
              >
                <Text style={styles.modalButtonText}>Delete</Text>
              </TouchableOpacity>
            </View>
          </Pressable>
        </Pressable>
      </Modal>
    </React.Fragment>
  );
}

const styles = StyleSheet.create({
  container: {
    flexDirection: 'row',
    alignItems: 'flex-start',
    padding: 16,
    borderRadius: 12,
    borderWidth: 1,
    marginBottom: 12,
    ...Platform.select({
      ios: {
        shadowColor: '#000',
        shadowOffset: { width: 0, height: 1 },
        shadowOpacity: 0.1,
        shadowRadius: 3,
      },
      android: {
        elevation: 1,
      },
    }),
  },
  leftSection: {
    flexDirection: 'row',
    alignItems: 'center',
    marginRight: 12,
  },
  number: {
    fontSize: 14,
    fontWeight: '600',
    marginRight: 8,
    minWidth: 24,
  },
  checkbox: {
    width: 24,
    height: 24,
    borderRadius: 6,
    borderWidth: 2,
    alignItems: 'center',
    justifyContent: 'center',
  },
  contentSection: {
    flex: 1,
    marginRight: 8,
  },
  title: {
    fontSize: 15,
    lineHeight: 22,
    fontWeight: '500',
  },
  completedText: {
    textDecorationLine: 'line-through',
    opacity: 0.6,
  },
  actions: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 8,
  },
  actionButton: {
    padding: 4,
  },
  input: {
    fontSize: 15,
    lineHeight: 22,
    borderWidth: 1,
    borderRadius: 8,
    padding: 8,
    marginBottom: 8,
  },
  editActions: {
    flexDirection: 'row',
    gap: 8,
  },
  editButton: {
    paddingHorizontal: 16,
    paddingVertical: 8,
    borderRadius: 8,
  },
  editButtonText: {
    color: '#fff',
    fontSize: 14,
    fontWeight: '600',
  },
  modalOverlay: {
    flex: 1,
    backgroundColor: 'rgba(0, 0, 0, 0.5)',
    justifyContent: 'center',
    alignItems: 'center',
    padding: 20,
  },
  modalContent: {
    width: '100%',
    maxWidth: 400,
    borderRadius: 16,
    padding: 24,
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
  modalTitle: {
    fontSize: 20,
    fontWeight: '700',
    marginBottom: 12,
  },
  modalMessage: {
    fontSize: 15,
    lineHeight: 22,
    marginBottom: 24,
  },
  modalActions: {
    flexDirection: 'row',
    gap: 12,
  },
  modalButton: {
    flex: 1,
    paddingVertical: 12,
    borderRadius: 8,
    alignItems: 'center',
  },
  modalButtonText: {
    color: '#fff',
    fontSize: 16,
    fontWeight: '600',
  },
});
