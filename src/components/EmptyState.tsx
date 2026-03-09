import React from 'react';
import { View, Text, StyleSheet } from 'react-native';
import { FilterType } from '../types';

interface Props {
  filter: FilterType;
}

export default function EmptyState({ filter }: Props) {
  const icon = filter === 'completed' ? '🎉' : '📋';

  const title =
    filter === 'completed'
      ? 'No completed tasks yet'
      : filter === 'active'
      ? 'No active tasks'
      : 'No tasks yet';

  return (
    <View style={styles.container}>
      <Text style={styles.icon}>{icon}</Text>
      <Text style={styles.title}>{title}</Text>
      {filter === 'all' && (
        <Text style={styles.subtitle}>Add a task above to get started.</Text>
      )}
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
    paddingBottom: 80,
  },
  icon: {
    fontSize: 48,
    marginBottom: 12,
  },
  title: {
    fontSize: 17,
    fontWeight: '600',
    color: '#374151',
    marginBottom: 4,
  },
  subtitle: {
    fontSize: 14,
    color: '#9ca3af',
  },
});
