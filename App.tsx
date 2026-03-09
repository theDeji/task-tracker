import React from 'react';
import { SafeAreaView, View, StyleSheet, KeyboardAvoidingView, Platform } from 'react-native';
import { StatusBar } from 'expo-status-bar';
import { useTasks } from './src/hooks/useTasks';
import Header from './src/components/Header';
import TaskInput from './src/components/TaskInput';
import FilterBar from './src/components/FilterBar';
import TaskList from './src/components/TaskList';

export default function App() {
  const { tasks, filteredTasks, filter, setFilter, addTask, toggleTask, deleteTask, isLoaded } =
    useTasks();

  const counts = {
    all: tasks.length,
    active: tasks.filter((t) => !t.completed).length,
    completed: tasks.filter((t) => t.completed).length,
  };

  return (
    <SafeAreaView style={styles.safe}>
      <StatusBar style="dark" />
      <KeyboardAvoidingView
        style={styles.flex}
        behavior={Platform.OS === 'ios' ? 'padding' : undefined}
        keyboardVerticalOffset={20}
      >
        <View style={styles.container}>
          <Header activeCount={counts.active} />
          <TaskInput onAdd={addTask} />
          <FilterBar active={filter} onChange={setFilter} counts={counts} />
          <TaskList
            tasks={filteredTasks}
            filter={filter}
            isLoaded={isLoaded}
            onToggle={toggleTask}
            onDelete={deleteTask}
          />
        </View>
      </KeyboardAvoidingView>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  safe: {
    flex: 1,
    backgroundColor: '#f9fafb',
  },
  flex: {
    flex: 1,
  },
  container: {
    flex: 1,
    paddingHorizontal: 20,
    paddingTop: 24,
  },
});
