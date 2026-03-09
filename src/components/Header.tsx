import React from 'react';
import { View, Text, StyleSheet } from 'react-native';

interface Props {
  activeCount: number;
}

export default function Header({ activeCount }: Props) {
  return (
    <View style={styles.container}>
      <Text style={styles.heading}>Task Tracker</Text>
      <Text style={styles.subheading}>
        {activeCount} task{activeCount !== 1 ? 's' : ''} remaining
      </Text>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    marginBottom: 20,
  },
  heading: {
    fontSize: 28,
    fontWeight: '700',
    color: '#111827',
    marginBottom: 2,
  },
  subheading: {
    fontSize: 14,
    color: '#6b7280',
  },
});
