
import { useState, useEffect, useCallback } from 'react';
import AsyncStorage from '@react-native-async-storage/async-storage';
import { Quest } from '@/types/Quest';
import { INITIAL_QUESTS } from '@/data/initialQuests';

const STORAGE_KEY = '@side_quests';

export function useQuests() {
  const [quests, setQuests] = useState<Quest[]>([]);
  const [loading, setLoading] = useState(true);

  const saveQuests = useCallback(async (questsToSave: Quest[]) => {
    try {
      await AsyncStorage.setItem(STORAGE_KEY, JSON.stringify(questsToSave));
      console.log('Quests saved to AsyncStorage');
    } catch (error) {
      console.error('Error saving quests:', error);
    }
  }, []);

  const loadQuests = useCallback(async () => {
    try {
      console.log('Loading quests from AsyncStorage...');
      const stored = await AsyncStorage.getItem(STORAGE_KEY);
      
      if (stored) {
        const parsed = JSON.parse(stored);
        console.log('Loaded quests:', parsed.length);
        setQuests(parsed);
      } else {
        console.log('No stored quests found, initializing with default quests');
        const initialQuests: Quest[] = INITIAL_QUESTS.map((quest, index) => ({
          id: `quest-${index + 1}`,
          title: quest.title,
          completed: quest.completed,
          createdAt: new Date().toISOString(),
        }));
        setQuests(initialQuests);
      }
    } catch (error) {
      console.error('Error loading quests:', error);
    } finally {
      setLoading(false);
    }
  }, []);

  useEffect(() => {
    loadQuests();
  }, [loadQuests]);

  useEffect(() => {
    if (!loading && quests.length > 0) {
      saveQuests(quests);
    }
  }, [quests, loading, saveQuests]);

  const toggleQuest = useCallback((id: string) => {
    console.log('Toggling quest:', id);
    setQuests(prev =>
      prev.map(quest =>
        quest.id === id ? { ...quest, completed: !quest.completed } : quest
      )
    );
  }, []);

  const addQuest = useCallback((title: string) => {
    console.log('Adding new quest:', title);
    const newQuest: Quest = {
      id: `quest-${Date.now()}`,
      title,
      completed: false,
      createdAt: new Date().toISOString(),
    };
    setQuests(prev => [...prev, newQuest]);
  }, []);

  const updateQuest = useCallback((id: string, title: string) => {
    console.log('Updating quest:', id, title);
    setQuests(prev =>
      prev.map(quest =>
        quest.id === id ? { ...quest, title } : quest
      )
    );
  }, []);

  const deleteQuest = useCallback((id: string) => {
    console.log('Deleting quest:', id);
    setQuests(prev => prev.filter(quest => quest.id !== id));
  }, []);

  const completedCount = quests.filter(q => q.completed).length;
  const totalCount = quests.length;

  return {
    quests,
    loading,
    toggleQuest,
    addQuest,
    updateQuest,
    deleteQuest,
    completedCount,
    totalCount,
  };
}
