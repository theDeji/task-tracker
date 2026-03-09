import { useState, useEffect, useCallback } from 'react';
import AsyncStorage from '@react-native-async-storage/async-storage';
import { Task, FilterType } from '../types';

const STORAGE_KEY = '@task_tracker_tasks';

export function useTasks() {
  const [tasks, setTasks] = useState<Task[]>([]);
  const [filter, setFilter] = useState<FilterType>('all');
  // Prevents persisting an empty array before the initial load completes
  const [isLoaded, setIsLoaded] = useState(false);

  // Load persisted tasks from AsyncStorage on mount
  useEffect(() => {
    AsyncStorage.getItem(STORAGE_KEY).then((raw) => {
      if (raw) setTasks(JSON.parse(raw));
      setIsLoaded(true);
    });
  }, []);

  // Persist tasks to AsyncStorage whenever they change (skip until loaded)
  useEffect(() => {
    if (isLoaded) {
      AsyncStorage.setItem(STORAGE_KEY, JSON.stringify(tasks));
    }
  }, [tasks, isLoaded]);

  // Prepend new task to the list; ignore if title is blank
  const addTask = useCallback((title: string) => {
    const trimmed = title.trim();
    if (!trimmed) return;
    setTasks((prev) => [
      {
        id: Date.now().toString(),
        title: trimmed,
        completed: false,
        createdAt: Date.now(),
      },
      ...prev,
    ]);
  }, []);

  // Flip the completed state of a single task by id
  const toggleTask = useCallback((id: string) => {
    setTasks((prev) =>
      prev.map((t) => (t.id === id ? { ...t, completed: !t.completed } : t))
    );
  }, []);

  // Remove a task permanently by id
  const deleteTask = useCallback((id: string) => {
    setTasks((prev) => prev.filter((t) => t.id !== id));
  }, []);

  // Derive the visible task list based on the active filter
  const filteredTasks = tasks.filter((t) => {
    if (filter === 'active') return !t.completed;
    if (filter === 'completed') return t.completed;
    return true;
  });

  return { tasks, filteredTasks, filter, setFilter, addTask, toggleTask, deleteTask, isLoaded };
}
