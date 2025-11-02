import React, { useState, useEffect } from 'react';
import {
  View,
  Text,
  StyleSheet,
  TouchableOpacity,
  ScrollView,
  Image,
  Dimensions,
} from 'react-native';
import Modal from 'react-native-modal';
import QRCode from 'react-native-qrcode-svg';
import AsyncStorage from '@react-native-async-storage/async-storage';
import Icon from 'react-native-vector-icons/MaterialCommunityIcons';
import { theme } from '../utils/theme';
import QRCodeStyled from 'react-native-qrcode-styled';
import { CaptureProtection } from 'react-native-capture-protection';

const { width } = Dimensions.get('window');

const ProfileScreen = () => {
  const [userData, setUserData] = useState<any>(null);
  const [isCertificatesModalVisible, setCertificatesModalVisible] =
    useState(false);
  const [isQRModalVisible, setQRModalVisible] = useState(false);
  const [isEventsModalVisible, setEventsModalVisible] = useState(false);

  useEffect(() => {
    loadUserData();
  }, []);

  useEffect(() => {
    CaptureProtection.prevent(); // Prevents screenshots and screen recording
    return () => {
      CaptureProtection.allow(); // Allows capture when component unmounts
    };
  }, []);

  const loadUserData = async () => {
    try {
      const data = await AsyncStorage.getItem('userData');
      if (data) {
        setUserData(JSON.parse(data));
      }
    } catch (error) {
      console.error('Error loading user data:', error);
    }
  };

  // Mock events data
  const events = [
    { id: '1', name: 'Annual Conference', date: '2025-11-15' },
    { id: '2', name: 'Workshop', date: '2025-11-20' },
    { id: '3', name: 'Networking Event', date: '2025-11-25' },
  ];

  return (
    <ScrollView style={styles.container} showsVerticalScrollIndicator={false}>
      {userData && (
        <>
          <View style={styles.profileHeader}>
            <View style={styles.avatarContainer}>
              <View style={styles.avatar}>
                <Text style={styles.avatarText}>
                  {userData.name
                    .split(' ')
                    .map((n: string) => n[0])
                    .join('')}
                </Text>
              </View>
            </View>
            <Text style={styles.name}>{userData.name}</Text>
            <Text style={styles.email}>{userData.email}</Text>
          </View>

          <View style={styles.statsContainer}>
            <View style={styles.statItem}>
              <Text style={styles.statNumber}>
                {userData.certificates?.length || 0}
              </Text>
              <Text style={styles.statLabel}>Certificates</Text>
            </View>
            <View style={styles.statDivider} />
            <View style={styles.statItem}>
              <Text style={styles.statNumber}>12</Text>
              <Text style={styles.statLabel}>Events</Text>
            </View>
            <View style={styles.statDivider} />
            <View style={styles.statItem}>
              <Text style={styles.statNumber}>85%</Text>
              <Text style={styles.statLabel}>Attendance</Text>
            </View>
          </View>

          <View style={styles.actionsContainer}>
            <TouchableOpacity
              style={styles.actionButton}
              onPress={() => setCertificatesModalVisible(true)}
            >
              <Icon name="certificate" size={24} color={theme.colors.primary} />
              <View style={styles.actionTextContainer}>
                <Text style={styles.actionTitle}>Certificates</Text>
                <Text style={styles.actionSubtitle}>
                  View your achievements
                </Text>
              </View>
              <Icon
                name="chevron-right"
                size={24}
                color={theme.colors.textSecondary}
              />
            </TouchableOpacity>

            <TouchableOpacity
              style={styles.actionButton}
              onPress={() => setEventsModalVisible(true)}
            >
              <Icon name="calendar" size={24} color={theme.colors.primary} />
              <View style={styles.actionTextContainer}>
                <Text style={styles.actionTitle}>Events</Text>
                <Text style={styles.actionSubtitle}>View upcoming events</Text>
              </View>
              <Icon
                name="chevron-right"
                size={24}
                color={theme.colors.textSecondary}
              />
            </TouchableOpacity>

            <TouchableOpacity
              style={styles.actionButton}
              onPress={() => setQRModalVisible(true)}
            >
              <Icon name="qrcode" size={24} color={theme.colors.primary} />
              <View style={styles.actionTextContainer}>
                <Text style={styles.actionTitle}>QR ID</Text>
                <Text style={styles.actionSubtitle}>Show attendance code</Text>
              </View>
              <Icon
                name="chevron-right"
                size={24}
                color={theme.colors.textSecondary}
              />
            </TouchableOpacity>
          </View>

          {/* Certificates Modal */}
          <Modal
            isVisible={isCertificatesModalVisible}
            onBackdropPress={() => setCertificatesModalVisible(false)}
            style={styles.modal}
          >
            <View style={styles.modalContent}>
              <Text style={styles.modalTitle}>My Certificates</Text>
              <ScrollView>
                {userData.certificates.map((cert: any) => (
                  <View key={cert.id} style={styles.certificateItem}>
                    <Text style={styles.certificateName}>{cert.name}</Text>
                    <Text style={styles.certificateDate}>{cert.date}</Text>
                  </View>
                ))}
              </ScrollView>
              <TouchableOpacity
                style={styles.closeButton}
                onPress={() => setCertificatesModalVisible(false)}
              >
                <Text style={styles.closeButtonText}>Close</Text>
              </TouchableOpacity>
            </View>
          </Modal>

          {/* Events Modal */}
          <Modal
            isVisible={isEventsModalVisible}
            onBackdropPress={() => setEventsModalVisible(false)}
            style={styles.modal}
          >
            <View style={styles.modalContent}>
              <Text style={styles.modalTitle}>Upcoming Events</Text>
              <ScrollView>
                {events.map(event => (
                  <View key={event.id} style={styles.eventItem}>
                    <Text style={styles.eventName}>{event.name}</Text>
                    <Text style={styles.eventDate}>{event.date}</Text>
                  </View>
                ))}
              </ScrollView>
              <TouchableOpacity
                style={styles.closeButton}
                onPress={() => setEventsModalVisible(false)}
              >
                <Text style={styles.closeButtonText}>Close</Text>
              </TouchableOpacity>
            </View>
          </Modal>

          {/* QR Modal */}
          <Modal
            isVisible={isQRModalVisible}
            onBackdropPress={() => setQRModalVisible(false)}
            style={styles.modal}
          >
            <View style={styles.modalContent}>
              <Text style={styles.modalTitle}>PSP ID</Text>
              <View style={styles.qrContainer}>
                <QRCodeStyled
                  data={`{"id": ${userData.id}, "uniqueID": ${userData.uniqueId}}`}
                  style={styles.svg}
                  padding={20}
                  pieceBorderRadius={'50%'}
                  gradient={{
                    type: 'radial',
                    options: {
                      center: [0.5, 0.5],
                      radius: [1, 1],
                      colors: ['#acb803ff', '#03692aff'],
                      locations: [0, 1],
                    },
                  }}
                  outerEyesOptions={{
                    topLeft: {
                      borderRadius: ['40%', '40%', 0, '40%'],
                    },
                    topRight: {
                      borderRadius: ['40%', '40%', '40%'],
                    },
                    bottomLeft: {
                      borderRadius: ['40%', 0, '40%', '40%'],
                    },
                  }}
                  innerEyesOptions={{
                    borderRadius: '50%',
                    scale: 0.85,
                  }}
                />
              </View>
              <TouchableOpacity
                style={styles.closeButton}
                onPress={() => setQRModalVisible(false)}
              >
                <Text style={styles.closeButtonText}>Close</Text>
              </TouchableOpacity>
            </View>
          </Modal>
        </>
      )}
    </ScrollView>
  );
};

const styles = StyleSheet.create({
  svg: {
    backgroundColor: 'white',
    borderRadius: 16,
    overflow: 'hidden',
  },
  container: {
    flex: 1,
    backgroundColor: theme.colors.background,
  },
  profileHeader: {
    backgroundColor: theme.colors.primary,
    padding: theme.spacing.xl,
    alignItems: 'center',
    borderBottomLeftRadius: 30,
    borderBottomRightRadius: 30,
    ...theme.shadows.medium,
  },
  avatarContainer: {
    marginBottom: theme.spacing.md,
  },
  avatar: {
    width: 100,
    height: 100,
    borderRadius: 50,
    backgroundColor: theme.colors.background,
    alignItems: 'center',
    justifyContent: 'center',
    ...theme.shadows.small,
  },
  avatarText: {
    fontSize: 36,
    fontWeight: 'bold',
    color: theme.colors.primary,
  },
  name: {
    fontSize: 24,
    fontWeight: 'bold',
    color: theme.colors.background,
    marginBottom: theme.spacing.xs,
  },
  email: {
    fontSize: 16,
    color: theme.colors.background,
    opacity: 0.9,
  },
  statsContainer: {
    flexDirection: 'row',
    justifyContent: 'space-around',
    padding: theme.spacing.lg,
    backgroundColor: theme.colors.card,
    marginHorizontal: theme.spacing.lg,
    marginTop: -30,
    borderRadius: theme.borderRadius.lg,
    ...theme.shadows.small,
  },
  statItem: {
    alignItems: 'center',
  },
  statNumber: {
    fontSize: 20,
    fontWeight: 'bold',
    color: theme.colors.primary,
  },
  statLabel: {
    fontSize: 14,
    color: theme.colors.textSecondary,
    marginTop: 4,
  },
  statDivider: {
    width: 1,
    height: '80%',
    backgroundColor: theme.colors.border,
    alignSelf: 'center',
  },
  actionsContainer: {
    padding: theme.spacing.lg,
  },
  actionButton: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: theme.colors.card,
    padding: theme.spacing.md,
    borderRadius: theme.borderRadius.md,
    marginBottom: theme.spacing.md,
    ...theme.shadows.small,
  },
  actionTextContainer: {
    flex: 1,
    marginLeft: theme.spacing.md,
  },
  actionTitle: {
    fontSize: 16,
    fontWeight: 'bold',
    color: theme.colors.text,
  },
  actionSubtitle: {
    fontSize: 14,
    color: theme.colors.textSecondary,
    marginTop: 2,
  },
  modal: {
    margin: 0,
    justifyContent: 'flex-end',
  },
  modalContent: {
    backgroundColor: theme.colors.background,
    padding: theme.spacing.lg,
    borderTopLeftRadius: theme.borderRadius.xl,
    borderTopRightRadius: theme.borderRadius.xl,
    minHeight: '50%',
  },
  modalTitle: {
    fontSize: 20,
    fontWeight: 'bold',
    color: theme.colors.primary,
    marginBottom: theme.spacing.lg,
    textAlign: 'center',
  },
  certificateItem: {
    backgroundColor: theme.colors.card,
    padding: theme.spacing.md,
    borderRadius: theme.borderRadius.md,
    marginBottom: theme.spacing.md,
    borderLeftWidth: 4,
    borderLeftColor: theme.colors.primary,
    ...theme.shadows.small,
  },
  certificateName: {
    fontSize: 16,
    fontWeight: 'bold',
    color: theme.colors.text,
  },
  certificateDate: {
    fontSize: 14,
    color: theme.colors.textSecondary,
    marginTop: 4,
  },
  eventItem: {
    backgroundColor: theme.colors.card,
    padding: theme.spacing.md,
    borderRadius: theme.borderRadius.md,
    marginBottom: theme.spacing.md,
    borderLeftWidth: 4,
    borderLeftColor: theme.colors.secondary,
    ...theme.shadows.small,
  },
  eventName: {
    fontSize: 16,
    fontWeight: 'bold',
    color: theme.colors.text,
  },
  eventDate: {
    fontSize: 14,
    color: theme.colors.textSecondary,
    marginTop: 4,
  },
  qrContainer: {
    alignItems: 'center',
    marginVertical: theme.spacing.xl,
    padding: theme.spacing.lg,
    backgroundColor: theme.colors.card,
    borderRadius: theme.borderRadius.lg,
    ...theme.shadows.small,
  },
  closeButton: {
    backgroundColor: theme.colors.primary,
    padding: theme.spacing.md,
    borderRadius: theme.borderRadius.md,
    alignItems: 'center',
    marginTop: theme.spacing.lg,
  },
  closeButtonText: {
    color: theme.colors.background,
    fontSize: 16,
    fontWeight: 'bold',
  },
});

export default ProfileScreen;
