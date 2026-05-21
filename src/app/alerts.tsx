import React from 'react';
import { StyleSheet, View, Text, Pressable, ScrollView, useColorScheme } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { Feather, Ionicons } from '@expo/vector-icons';
import { useApp } from '@/context/AppContext';
import { ThemedText } from '@/components/themed-text';
import { ThemedView } from '@/components/themed-view';

export default function AlertsScreen() {
  const scheme = useColorScheme();
  const isDark = scheme === 'dark';
  
  // Destructure alerts global state & actions
  const { alerts, markAllRead, unreadAlertsCount } = useApp();

  // Helper to render colored icons based on alert type
  const renderAlertIcon = (type: 'deepfake' | 'verdict' | 'tip') => {
    switch (type) {
      case 'deepfake':
        return (
          <View style={[styles.iconWrapper, { backgroundColor: '#FEF3C7', borderColor: '#F59E0B' }]}>
            <Ionicons name="warning" size={20} color="#D97706" />
          </View>
        );
      case 'verdict':
        return (
          <View style={[styles.iconWrapper, { backgroundColor: '#DBEAFE', borderColor: '#3B82F6' }]}>
            <Ionicons name="information-circle" size={22} color="#2563EB" />
          </View>
        );
      case 'tip':
        return (
          <View style={[styles.iconWrapper, { backgroundColor: '#E0F2FE', borderColor: '#0284C7' }]}>
            <Feather name="lightbulb" size={20} color="#0369A1" />
          </View>
        );
    }
  };

  return (
    <SafeAreaView style={[styles.safeContainer, { backgroundColor: isDark ? '#05070C' : '#F8FAFC' }]} edges={['top']}>
      {/* 1. Logo Header */}
      <View style={styles.header}>
        <View style={styles.brandTitleContainer}>
          <Ionicons name="shield-checkmark" size={24} color="#1A56DB" />
          <ThemedText style={styles.brandName}>ConfIA</ThemedText>
        </View>
        <Pressable onPress={() => alert('Buscador de alertas')} style={styles.searchHeaderBtn}>
          <Feather name="search" size={20} color={isDark ? '#E2E8F0' : '#0F172A'} />
        </Pressable>
      </View>

      {/* 2. Page Title Row */}
      <View style={styles.pageTitleRow}>
        <ThemedText style={styles.pageTitle}>Alertas Recientes</ThemedText>
        {unreadAlertsCount > 0 ? (
          <Pressable 
            onPress={markAllRead} 
            style={({ pressed }) => [styles.markReadBtn, pressed && styles.pressed]}
          >
            <Text style={styles.markReadText}>MARCAR TODO LEÍDO</Text>
          </Pressable>
        ) : (
          <Text style={styles.allReadMutedText}>LEÍDO</Text>
        )}
      </View>

      {/* 3. Alerts Card List */}
      <ScrollView 
        style={styles.scrollView} 
        contentContainerStyle={styles.scrollContent}
        showsVerticalScrollIndicator={false}
      >
        {alerts.length === 0 ? (
          <View style={styles.emptyContainer}>
            <Feather name="bell-off" size={48} color="#64748B" />
            <Text style={styles.emptyTitle}>No tienes alertas recientes</Text>
            <Text style={styles.emptyDesc}>Te notificaremos cuando detectemos anomalías de IA en tu navegación.</Text>
          </View>
        ) : (
          alerts.map((item) => (
            <Pressable
              key={item.id}
              onPress={() => alert(`Detalle de Alerta:\n\n${item.title}\n\n${item.description}`)}
              style={({ pressed }) => [
                styles.alertCard,
                { 
                  backgroundColor: isDark ? '#111827' : '#FFFFFF',
                  borderColor: isDark ? '#1F2937' : '#E2E8F0',
                  opacity: pressed ? 0.9 : 1
                }
              ]}
            >
              {/* Highlight top border for warning cards */}
              {item.type === 'deepfake' && !item.read && (
                <View style={styles.cardWarningBorder} />
              )}
              
              <View style={styles.cardContent}>
                {/* Left Icon Badge */}
                {renderAlertIcon(item.type)}

                {/* Center Content Column */}
                <View style={styles.textColumn}>
                  <Text 
                    style={[
                      styles.alertTitle, 
                      { 
                        color: isDark ? '#FFFFFF' : '#0F172A',
                        fontWeight: !item.read ? '700' : '500'
                      }
                    ]}
                  >
                    {item.title}
                  </Text>
                  
                  <Text style={[styles.alertDesc, { color: isDark ? '#94A3B8' : '#64748B' }]} numberOfLines={3}>
                    {item.description}
                  </Text>
                  
                  <Text style={styles.alertTime}>{item.timestamp}</Text>
                </View>

                {/* Right Unread Indicator Dot */}
                {!item.read && (
                  <View style={styles.unreadIndicatorDot} />
                )}
              </View>
            </Pressable>
          ))
        )}
      </ScrollView>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  safeContainer: {
    flex: 1,
  },
  header: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    paddingHorizontal: 16,
    paddingVertical: 12,
  },
  brandTitleContainer: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 8,
  },
  brandName: {
    fontSize: 22,
    fontWeight: '800',
    letterSpacing: 0.5,
  },
  searchHeaderBtn: {
    padding: 6,
    borderRadius: 20,
  },
  pageTitleRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    paddingHorizontal: 16,
    marginTop: 8,
    marginBottom: 16,
  },
  pageTitle: {
    fontSize: 22,
    fontWeight: '700',
  },
  markReadBtn: {
    paddingVertical: 4,
    paddingHorizontal: 8,
  },
  markReadText: {
    color: '#1A56DB', // Royal Blue matching mockup
    fontSize: 12,
    fontWeight: '800',
    letterSpacing: 0.5,
  },
  allReadMutedText: {
    color: '#64748B',
    fontSize: 12,
    fontWeight: '700',
    letterSpacing: 0.5,
  },
  pressed: {
    opacity: 0.7,
  },
  scrollView: {
    flex: 1,
  },
  scrollContent: {
    paddingHorizontal: 16,
    paddingBottom: 96,
    gap: 16,
  },
  alertCard: {
    borderRadius: 16,
    borderWidth: 1,
    overflow: 'hidden',
    position: 'relative',
    shadowColor: '#000000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.04,
    shadowRadius: 4,
    elevation: 1,
  },
  cardWarningBorder: {
    position: 'absolute',
    top: 0,
    left: 0,
    right: 0,
    height: 4,
    backgroundColor: '#FFE14D', // Yellow caution warning indicator strip on top
  },
  cardContent: {
    flexDirection: 'row',
    padding: 16,
    alignItems: 'flex-start',
    gap: 16,
  },
  iconWrapper: {
    width: 40,
    height: 40,
    borderRadius: 20,
    justifyContent: 'center',
    alignItems: 'center',
    borderWidth: 1,
  },
  textColumn: {
    flex: 1,
    gap: 6,
  },
  alertTitle: {
    fontSize: 15,
    lineHeight: 20,
  },
  alertDesc: {
    fontSize: 13,
    lineHeight: 18,
  },
  alertTime: {
    color: '#94A3B8',
    fontSize: 11,
    marginTop: 2,
  },
  unreadIndicatorDot: {
    width: 8,
    height: 8,
    borderRadius: 4,
    backgroundColor: '#1A56DB', // Vibrant active blue dot on right
    alignSelf: 'center',
    marginLeft: 8,
  },
  emptyContainer: {
    alignItems: 'center',
    justifyContent: 'center',
    paddingVertical: 80,
    paddingHorizontal: 40,
    gap: 12,
  },
  emptyTitle: {
    color: '#64748B',
    fontWeight: '700',
    fontSize: 16,
    marginTop: 8,
  },
  emptyDesc: {
    color: '#94A3B8',
    fontSize: 13,
    textAlign: 'center',
    lineHeight: 18,
  },
});
