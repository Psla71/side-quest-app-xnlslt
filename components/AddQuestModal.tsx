
import React, { useState } from 'react';
import {
  View,
  Text,
  TextInput,
  TouchableOpacity,
  Modal,
  StyleSheet,
  useColorScheme,
  Pressable,
  Platform,
} from 'react-native';
import { colors } from '@/styles/commonStyles';

interface AddQuestModalProps {
  visible: boolean;
  onClose: () => void;
  onAdd: (title: string) => void;
}

export function AddQuestModal({ visible, onClose, onAdd }: AddQuestModalProps) {
  const colorScheme = useColorScheme();
  const isDark = colorScheme === 'dark';
  const [title, setTitle] = useState('');

  const handleAdd = () => {
    console.log('Adding new quest:', title);
    if (title.trim()) {
      onAdd(title.trim());
      setTitle('');
      onClose();
    }
  };

  const handleCancel = () => {
    console.log('Add quest cancelled');
    setTitle('');
    onClose();
  };

  const cardBg = isDark ? colors.cardDark : colors.card;
  const textColor = isDark ? colors.textDark : colors.text;
  const secondaryTextColor = isDark ? colors.textSecondaryDark : colors.textSecondary;
  const borderColor = isDark ? colors.borderDark : colors.border;

  return (
    <Modal
      visible={visible}
      transparent
      animationType="fade"
      onRequestClose={handleCancel}
    >
      <Pressable style={styles.overlay} onPress={handleCancel}>
        <Pressable style={[styles.content, { backgroundColor: cardBg }]}>
          <Text style={[styles.title, { color: textColor }]}>Add New Quest</Text>
          <Text style={[styles.subtitle, { color: secondaryTextColor }]}>
            Create your own side quest to break the monotony
          </Text>
          
          <TextInput
            style={[styles.input, { color: textColor, borderColor }]}
            placeholder="Enter quest title..."
            placeholderTextColor={secondaryTextColor}
            value={title}
            onChangeText={setTitle}
            multiline
            autoFocus
          />

          <View style={styles.actions}>
            <TouchableOpacity
              onPress={handleCancel}
              style={[styles.button, { backgroundColor: secondaryTextColor }]}
            >
              <Text style={styles.buttonText}>Cancel</Text>
            </TouchableOpacity>
            <TouchableOpacity
              onPress={handleAdd}
              style={[styles.button, { backgroundColor: colors.primary }]}
              disabled={!title.trim()}
            >
              <Text style={styles.buttonText}>Add Quest</Text>
            </TouchableOpacity>
          </View>
        </Pressable>
      </Pressable>
    </Modal>
  );
}

const styles = StyleSheet.create({
  overlay: {
    flex: 1,
    backgroundColor: 'rgba(0, 0, 0, 0.5)',
    justifyContent: 'center',
    alignItems: 'center',
    padding: 20,
  },
  content: {
    width: '100%',
    maxWidth: 500,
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
  title: {
    fontSize: 22,
    fontWeight: '700',
    marginBottom: 8,
  },
  subtitle: {
    fontSize: 14,
    marginBottom: 20,
  },
  input: {
    fontSize: 15,
    borderWidth: 1,
    borderRadius: 8,
    padding: 12,
    marginBottom: 20,
    minHeight: 80,
    textAlignVertical: 'top',
  },
  actions: {
    flexDirection: 'row',
    gap: 12,
  },
  button: {
    flex: 1,
    paddingVertical: 12,
    borderRadius: 8,
    alignItems: 'center',
  },
  buttonText: {
    color: '#fff',
    fontSize: 16,
    fontWeight: '600',
  },
});
