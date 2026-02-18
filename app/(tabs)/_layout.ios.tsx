
import React from 'react';
import { NativeTabs, Icon, Label } from 'expo-router/unstable-native-tabs';
import { colors } from '@/styles/commonStyles';

export default function TabLayout() {
  return (
    <NativeTabs>
      <NativeTabs.Trigger name="(home)">
        <Label>Quests</Label>
        <Icon sf={{ default: 'list.bullet', selected: 'list.bullet' }} drawable="home" />
      </NativeTabs.Trigger>
    </NativeTabs>
  );
}
