import React from 'react';
import { FlatList, ActivityIndicator, StyleSheet } from 'react-native';
import { Task, FilterType } from '../types';
import TaskItem from './TaskItem';
import EmptyState from './EmptyState';

interface Props {
  tasks: Task[];
  filter: FilterType;
  isLoaded: boolean;
  onToggle: (id: string) => void;
  onDelete: (id: string) => void;
}

export default function TaskList({ tasks, filter, isLoaded, onToggle, onDelete }: Props) {
  if (!isLoaded) {
    return <ActivityIndicator color="#6366f1" style={styles.loader} />;
  }

  if (tasks.length === 0) {
    return <EmptyState filter={filter} />;
  }

  return (
    <FlatList
      data={tasks}
      keyExtractor={(item) => item.id}
      renderItem={({ item }) => (
        <TaskItem task={item} onToggle={onToggle} onDelete={onDelete} />
      )}
      showsVerticalScrollIndicator={false}
      contentContainerStyle={styles.list}
    />
  );
}

const styles = StyleSheet.create({
  loader: {
    marginTop: 40,
  },
  list: {
    paddingBottom: 24,
  },
});
