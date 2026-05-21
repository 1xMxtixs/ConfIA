import React from 'react';
import { StyleSheet, View, Text, Switch, Image, ScrollView, Pressable, useColorScheme, Platform } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { Feather, Ionicons } from '@expo/vector-icons';
import { useApp } from '@/context/AppContext';
import { ThemedText } from '@/components/themed-text';
import { ThemedView } from '@/components/themed-view';

export default function ProfileScreen() {
  const scheme = useColorScheme();
  const isDark = scheme === 'dark';
  
  // Connect to global state via useApp
  const {
    user,
    securityScore,
    realTimeScanning,
    strictMode,
    toggleRealTimeScanning,
    toggleStrictMode,
    history,
    savedAlerts,
  } = useApp();

  // Helper to determine security score text & arc color
  const getScoreDetails = () => {
    if (securityScore >= 90) {
      return {
        text: 'Tus hábitos de navegación son excepcionalmente seguros.',
        color: '#10B981', // Emerald
      };
    } else if (securityScore >= 80) {
      return {
        text: 'Tus hábitos de navegación son altamente seguros.', // Matching Mockup
        color: '#1A56DB', // Royal Blue
      };
    } else if (securityScore >= 60) {
      return {
        text: 'Protección estándar. Activa el escaneo en tiempo real.',
        color: '#F59E0B', // Amber
      };
    } else {
      return {
        text: '¡PRECAUCIÓN: El escaneo de tu dispositivo está desactivado!',
        color: '#EF4444', // Red
      };
    }
  };

  // Helper to render circular progress gauge
  // On React Native Web/Native we can draw a beautiful gauge using a Styled Rounded Border and absolute overlays,
  // which works 100% reliably in all viewports without external SVG dependencies!
  const renderCircularGauge = () => {
    const scoreColor = getScoreDetails().color;
    
    return (
      <View style={[styles.gaugeContainer, { borderColor: isDark ? '#1F2937' : '#E2E8F0' }]}>
        <View style={styles.gaugeInnerWrapper}>
          {/* Circular border track */}
          <View style={[styles.circleTrack, { borderColor: isDark ? '#1E293B' : '#E2E8F0' }]} />
          
          {/* Score percentage segment (Active Arc border) */}
          <View 
            style={[
              styles.circleArc, 
              { 
                borderColor: scoreColor,
                // Simple representation of circular arc borders
                borderTopColor: scoreColor,
                borderRightColor: securityScore >= 75 ? scoreColor : 'transparent',
                borderBottomColor: securityScore >= 95 ? scoreColor : 'transparent',
                borderLeftColor: 'transparent',
              }
            ]} 
          />
          
          {/* Central Score Value */}
          <Text style={[styles.gaugeScoreText, { color: isDark ? '#FFFFFF' : '#0F172A' }]}>
            {securityScore}
          </Text>
        </View>
      </View>
    );
  };

  return (
    <SafeAreaView style={[styles.safeContainer, { backgroundColor: isDark ? '#05070C' : '#F8FAFC' }]} edges={['top']}>
      {/* 1. Header */}
      <View style={styles.header}>
        <View style={styles.brandTitleContainer}>
          <Ionicons name="shield-checkmark" size={24} color="#1A56DB" />
          <ThemedText style={styles.brandName}>ConfIA</ThemedText>
        </View>
        <Pressable onPress={() => alert('Buscador perfil')} style={styles.searchHeaderBtn}>
          <Feather name="search" size={20} color={isDark ? '#E2E8F0' : '#0F172A'} />
        </Pressable>
      </View>

      <ScrollView 
        style={styles.scrollView} 
        contentContainerStyle={styles.scrollContent}
        showsVerticalScrollIndicator={false}
      >
        {/* 2. User Info Card */}
        <View style={[styles.userCard, { backgroundColor: isDark ? '#111827' : '#FFFFFF', borderColor: isDark ? '#1F2937' : '#E2E8F0' }]}>
          <Image source={typeof user.avatar === 'string' ? { uri: user.avatar } : user.avatar} style={styles.avatar} />
          <View style={styles.userInfoText}>
            <Text style={[styles.userName, { color: isDark ? '#FFFFFF' : '#0F172A' }]}>{user.name}</Text>
            <Text style={styles.userEmail}>{user.email}</Text>
          </View>
        </View>

        {/* 3. High-fidelity Security Score Card (with reactive circular Progress Gauge!) */}
        <View style={[styles.scoreCard, { backgroundColor: isDark ? '#1E293B' : '#EEF2FF', borderColor: isDark ? '#2E3B52' : '#DDE5FB' }]}>
          <View style={styles.scoreTextColumn}>
            <Text style={[styles.scoreCardHeader, { color: isDark ? '#E2E8F0' : '#1E40AF' }]}>Puntaje de Seguridad</Text>
            <Text style={[styles.scoreCardDesc, { color: isDark ? '#94A3B8' : '#374151' }]}>
              {getScoreDetails().text}
            </Text>
          </View>
          
          {/* Circular progress gauge */}
          {renderCircularGauge()}
        </View>

        {/* 4. Recent History Section (Mockup layout) */}
        <View style={styles.sectionHeaderRow}>
          <Text style={[styles.sectionTitle, { color: isDark ? '#94A3B8' : '#475569' }]}>Historial Reciente</Text>
        </View>

        <View style={styles.historyGridRow}>
          {history.map((item) => (
            <View 
              key={item.id} 
              style={[
                styles.historyCard, 
                { 
                  backgroundColor: isDark ? '#111827' : '#FFFFFF',
                  borderColor: isDark ? '#1F2937' : '#E2E8F0'
                }
              ]}
            >
              <View style={styles.historyCardHeader}>
                <View style={styles.playIconBg}>
                  <Feather name="play" size={14} color="#1A56DB" />
                </View>
                
                {/* Dynamically styled Status Badges */}
                <View 
                  style={[
                    styles.statusBadge, 
                    { 
                      backgroundColor: item.status === 'Safe' ? '#E6F4EA' : '#FEF3C7',
                    }
                  ]}
                >
                  <Text 
                    style={[
                      styles.statusBadgeText, 
                      { color: item.status === 'Safe' ? '#137333' : '#D97706' }
                    ]}
                  >
                    {item.status === 'Safe' ? 'Seguro' : 'Precaución'}
                  </Text>
                </View>
              </View>

              <Text style={[styles.historyTitle, { color: isDark ? '#FFFFFF' : '#0F172A' }]}>
                {item.title}
              </Text>
              
              <Text style={styles.historySource}>
                {item.source}
              </Text>
            </View>
          ))}
        </View>

        {/* 5. Saved Alerts Accordion List */}
        <View style={styles.sectionHeaderRow}>
          <Text style={[styles.sectionTitle, { color: isDark ? '#94A3B8' : '#475569' }]}>Alertas Guardadas</Text>
        </View>

        <View style={[styles.accordionContainer, { backgroundColor: isDark ? '#111827' : '#FFFFFF', borderColor: isDark ? '#1F2937' : '#E2E8F0' }]}>
          {savedAlerts.map((item, index) => (
            <Pressable
              key={item.id}
              onPress={() => alert(`Cargando alerta archivada: ${item.title}`)}
              style={({ pressed }) => [
                styles.accordionItem,
                index < savedAlerts.length - 1 && [styles.borderBottom, { borderBottomColor: isDark ? '#1F2937' : '#E2E8F0' }],
                pressed && styles.pressed
              ]}
            >
              <View style={styles.accordionLeft}>
                <Ionicons name="warning-outline" size={18} color="#854D0E" />
                <Text style={[styles.accordionText, { color: isDark ? '#E2E8F0' : '#0F172A' }]}>
                  {item.title}
                </Text>
              </View>
              <Feather name="chevron-right" size={18} color="#64748B" />
            </Pressable>
          ))}
        </View>

        {/* 6. Settings Panel (Fully Interactive Switches!) */}
        <View style={styles.sectionHeaderRow}>
          <Text style={[styles.sectionTitle, { color: isDark ? '#94A3B8' : '#475569' }]}>Configuración</Text>
        </View>

        <View style={[styles.accordionContainer, { backgroundColor: isDark ? '#111827' : '#FFFFFF', borderColor: isDark ? '#1F2937' : '#E2E8F0' }]}>
          {/* Switch 1: Real-time Scanning */}
          <View style={[styles.settingItem, styles.borderBottom, { borderBottomColor: isDark ? '#1F2937' : '#E2E8F0' }]}>
            <View style={styles.settingTextColumn}>
              <Text style={[styles.settingLabel, { color: isDark ? '#FFFFFF' : '#0F172A' }]}>Escaneo en Tiempo Real</Text>
              <Text style={styles.settingDesc}>Analizar contenido automáticamente</Text>
            </View>
            <Switch
              value={realTimeScanning}
              onValueChange={toggleRealTimeScanning}
              trackColor={{ false: '#94A3B8', true: '#1A56DB' }}
              thumbColor={Platform.OS === 'ios' ? '#FFFFFF' : realTimeScanning ? '#FFE14D' : '#F4F4F5'}
            />
          </View>

          {/* Switch 2: Strict Mode */}
          <View style={styles.settingItem}>
            <View style={styles.settingTextColumn}>
              <Text style={[styles.settingLabel, { color: isDark ? '#FFFFFF' : '#0F172A' }]}>Modo Estricto</Text>
              <Text style={styles.settingDesc}>Bloquear sitios sospechosos de inmediato</Text>
            </View>
            <Switch
              value={strictMode}
              onValueChange={toggleStrictMode}
              trackColor={{ false: '#94A3B8', true: '#1A56DB' }}
              thumbColor={Platform.OS === 'ios' ? '#FFFFFF' : strictMode ? '#FFE14D' : '#F4F4F5'}
            />
          </View>
        </View>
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
  scrollView: {
    flex: 1,
  },
  scrollContent: {
    paddingHorizontal: 16,
    paddingBottom: 96,
  },
  userCard: {
    flexDirection: 'row',
    alignItems: 'center',
    padding: 16,
    borderRadius: 20,
    borderWidth: 1,
    gap: 16,
    marginTop: 8,
    marginBottom: 20,
  },
  avatar: {
    width: 60,
    height: 60,
    borderRadius: 30,
    resizeMode: 'cover',
  },
  userInfoText: {
    gap: 4,
  },
  userName: {
    fontSize: 18,
    fontWeight: '700',
  },
  userEmail: {
    color: '#64748B',
    fontSize: 13,
  },
  scoreCard: {
    flexDirection: 'row',
    padding: 20,
    borderRadius: 24,
    borderWidth: 1,
    alignItems: 'center',
    justifyContent: 'space-between',
    marginBottom: 24,
  },
  scoreTextColumn: {
    flex: 1,
    marginRight: 16,
    gap: 8,
  },
  scoreCardHeader: {
    fontSize: 15,
    fontWeight: '700',
  },
  scoreCardDesc: {
    fontSize: 13,
    lineHeight: 18,
  },
  gaugeContainer: {
    width: 80,
    height: 80,
    borderRadius: 40,
    justifyContent: 'center',
    alignItems: 'center',
  },
  gaugeInnerWrapper: {
    width: 66,
    height: 66,
    borderRadius: 33,
    justifyContent: 'center',
    alignItems: 'center',
    position: 'relative',
  },
  circleTrack: {
    position: 'absolute',
    width: 66,
    height: 66,
    borderRadius: 33,
    borderWidth: 6,
  },
  circleArc: {
    position: 'absolute',
    width: 66,
    height: 66,
    borderRadius: 33,
    borderWidth: 6,
  },
  gaugeScoreText: {
    fontSize: 22,
    fontWeight: '800',
  },
  sectionHeaderRow: {
    marginBottom: 12,
  },
  sectionTitle: {
    fontSize: 13,
    fontWeight: '700',
    textTransform: 'uppercase',
    letterSpacing: 0.5,
  },
  historyGridRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    gap: 12,
    marginBottom: 24,
  },
  historyCard: {
    flex: 1,
    borderRadius: 16,
    borderWidth: 1,
    padding: 12,
    gap: 8,
  },
  historyCardHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
  },
  playIconBg: {
    width: 24,
    height: 24,
    borderRadius: 12,
    backgroundColor: '#EEF2FF',
    justifyContent: 'center',
    alignItems: 'center',
  },
  statusBadge: {
    paddingVertical: 2,
    paddingHorizontal: 8,
    borderRadius: 6,
  },
  statusBadgeText: {
    fontSize: 10,
    fontWeight: '700',
  },
  historyTitle: {
    fontSize: 14,
    fontWeight: '600',
  },
  historySource: {
    color: '#64748B',
    fontSize: 11,
  },
  accordionContainer: {
    borderRadius: 20,
    borderWidth: 1,
    overflow: 'hidden',
    marginBottom: 24,
  },
  accordionItem: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    padding: 16,
  },
  accordionLeft: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 12,
  },
  accordionText: {
    fontSize: 14,
    fontWeight: '500',
  },
  borderBottom: {
    borderBottomWidth: 1,
  },
  settingItem: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    padding: 16,
  },
  settingTextColumn: {
    gap: 4,
    flex: 1,
    marginRight: 16,
  },
  settingLabel: {
    fontSize: 15,
    fontWeight: '600',
  },
  settingDesc: {
    color: '#64748B',
    fontSize: 12,
  },
  pressed: {
    opacity: 0.7,
  },
});
