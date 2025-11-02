import React from 'react';
import {
  View,
  Text,
  StyleSheet,
  ScrollView,
  TouchableOpacity,
  ImageBackground,
} from 'react-native';
import { theme } from '../utils/theme';

const HomeScreen = () => {
  const upcomingEvents = [
    {
      id: '1',
      name: 'Annual Conference',
      date: '2025-11-15',
      location: 'Convention Center',
    },
    {
      id: '2',
      name: 'Workshop',
      date: '2025-11-20',
      location: 'Training Room A',
    },
    {
      id: '3',
      name: 'Networking Event',
      date: '2025-11-25',
      location: 'Grand Ballroom',
    },
  ];

  return (
    <ScrollView style={styles.container} showsVerticalScrollIndicator={false}>
      <View style={styles.header}>
        <Text style={styles.welcomeText}>Welcome Back!</Text>
        <Text style={styles.subText}>Check out what's happening</Text>
      </View>

      <View style={styles.eventsContainer}>
        <Text style={styles.sectionTitle}>Upcoming Events</Text>
        {upcomingEvents.map((event) => (
          <TouchableOpacity key={event.id} style={styles.eventCard}>
            <View style={styles.eventDateBadge}>
              <Text style={styles.eventDateText}>
                {new Date(event.date).toLocaleDateString('en-US', {
                  day: 'numeric',
                  month: 'short',
                })}
              </Text>
            </View>
            <View style={styles.eventDetails}>
              <Text style={styles.eventName}>{event.name}</Text>
              <Text style={styles.eventLocation}>{event.location}</Text>
            </View>
          </TouchableOpacity>
        ))}
      </View>

      <View style={styles.quickActions}>
        <Text style={styles.sectionTitle}>Quick Actions</Text>
        <View style={styles.actionGrid}>
          <TouchableOpacity style={styles.actionButton}>
            <View style={[styles.actionIcon, { backgroundColor: theme.colors.primary }]}>
              <Text style={styles.actionIconText}>🎓</Text>
            </View>
            <Text style={styles.actionText}>Certificates</Text>
          </TouchableOpacity>
          <TouchableOpacity style={styles.actionButton}>
            <View style={[styles.actionIcon, { backgroundColor: theme.colors.secondary }]}>
              <Text style={styles.actionIconText}>📅</Text>
            </View>
            <Text style={styles.actionText}>Events</Text>
          </TouchableOpacity>
          <TouchableOpacity style={styles.actionButton}>
            <View style={[styles.actionIcon, { backgroundColor: theme.colors.accent }]}>
              <Text style={styles.actionIconText}>📱</Text>
            </View>
            <Text style={styles.actionText}>QR ID</Text>
          </TouchableOpacity>
        </View>
      </View>
    </ScrollView>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: theme.colors.background,
  },
  header: {
    padding: theme.spacing.lg,
    backgroundColor: theme.colors.primary,
    borderBottomRightRadius: 30,
    borderBottomLeftRadius: 30,
  },
  welcomeText: {
    fontSize: 28,
    fontWeight: 'bold',
    color: theme.colors.background,
    marginBottom: theme.spacing.xs,
  },
  subText: {
    fontSize: 16,
    color: theme.colors.background,
    opacity: 0.9,
  },
  eventsContainer: {
    padding: theme.spacing.lg,
  },
  sectionTitle: {
    fontSize: 20,
    fontWeight: 'bold',
    color: theme.colors.text,
    marginBottom: theme.spacing.md,
  },
  eventCard: {
    backgroundColor: theme.colors.card,
    borderRadius: 12,
    padding: theme.spacing.md,
    marginBottom: theme.spacing.md,
    flexDirection: 'row',
    alignItems: 'center',
    shadowColor: '#000',
    shadowOffset: {
      width: 0,
      height: 2,
    },
    shadowOpacity: 0.1,
    shadowRadius: 3.84,
    elevation: 5,
  },
  eventDateBadge: {
    backgroundColor: theme.colors.primary,
    borderRadius: 8,
    padding: theme.spacing.sm,
    alignItems: 'center',
    justifyContent: 'center',
    minWidth: 60,
  },
  eventDateText: {
    color: theme.colors.background,
    fontWeight: 'bold',
    fontSize: 12,
  },
  eventDetails: {
    marginLeft: theme.spacing.md,
    flex: 1,
  },
  eventName: {
    fontSize: 16,
    fontWeight: 'bold',
    color: theme.colors.text,
    marginBottom: 4,
  },
  eventLocation: {
    fontSize: 14,
    color: theme.colors.textSecondary,
  },
  quickActions: {
    padding: theme.spacing.lg,
  },
  actionGrid: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    flexWrap: 'wrap',
  },
  actionButton: {
    width: '30%',
    alignItems: 'center',
  },
  actionIcon: {
    width: 60,
    height: 60,
    borderRadius: 30,
    alignItems: 'center',
    justifyContent: 'center',
    marginBottom: theme.spacing.sm,
  },
  actionIconText: {
    fontSize: 24,
  },
  actionText: {
    fontSize: 14,
    color: theme.colors.text,
    textAlign: 'center',
  },
});

export default HomeScreen;