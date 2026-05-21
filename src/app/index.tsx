import React, { useState } from 'react';
import { StyleSheet, View, Pressable, useColorScheme, ActivityIndicator, Dimensions, Animated } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { Feather, Ionicons } from '@expo/vector-icons';
import { useApp } from '@/context/AppContext';
import { useDetectionLogic } from '@/hooks/useDetectionLogic';
import { ThemedText } from '@/components/themed-text';
import { ThemedView } from '@/components/themed-view';

const { height: SCREEN_HEIGHT } = Dimensions.get('window');

export default function FeedScreen() {
  const scheme = useColorScheme();
  const isDark = scheme === 'dark';
  const { realTimeScanning } = useApp();
  
  const {
    currentVideo,
    isScanning,
    scanProgress,
    showOverlay,
    skipVideo,
    dismissOverlay,
    activeVideoIndex,
  } = useDetectionLogic(realTimeScanning);

  // Local state for "Learn More" detail modal
  const [showDetailModal, setShowDetailModal] = useState(false);

  // Verdict translation helper
  const getVerdictLabel = (verdict: string) => {
    if (verdict === 'AI-Generated') return 'Generado por IA';
    if (verdict === 'Misleading') return 'Sospechoso';
    return 'Verificado';
  };

  // Background visual style mapping to mimic different videos
  const getGradientColors = () => {
    if (activeVideoIndex === 0) return ['#0B0F19', '#1A1B2F', '#0B0F19']; // Moody deep blue (living room mockup feel)
    if (activeVideoIndex === 1) return ['#1F0E0E', '#2D1515', '#1F0E0E']; // Alert deep red/maroon
    return ['#091E16', '#14382A', '#091E16']; // Secured green
  };

  const handleLearnMore = () => {
    setShowDetailModal(true);
  };

  return (
    <View style={[styles.container, { backgroundColor: '#05070C' }]}>
      {/* 1. Full Screen Simulated Video Player Visuals */}
      <View style={styles.videoPlayerSimulator}>
        {/* Cinematic Backdrop Gradient */}
        <View style={[StyleSheet.absoluteFillObject, { display: 'flex' }]}>
          {/* Top to Bottom Gradient Simulation */}
          <View style={[styles.gradientBg, { backgroundColor: getGradientColors()[1] }]} />
        </View>
        
        {/* Subtle decorative grid/curves to simulate a luxury living room background */}
        <View style={styles.sofaMockupDecor}>
          <View style={styles.sofaCushion1} />
          <View style={styles.sofaCushion2} />
          <View style={styles.sofaBacklight} />
        </View>

        {/* 2. Top Navigation Bar */}
        <SafeAreaView style={styles.headerSafeArea} edges={['top']}>
          <View style={styles.header}>
            <View style={styles.headerLeft}>
              <Ionicons name="shield-checkmark" size={24} color="#FFE14D" />
              <ThemedText style={styles.headerTitle}>SafeWatch</ThemedText>
            </View>
            <Pressable 
              onPress={() => alert('SafeWatch AI engine: Analiza firmas de audio biométricas y distribuciones de frecuencias espectrales para validar la autenticidad en tiempo real.')} 
              style={({ pressed }) => [styles.iconButton, pressed && styles.pressed]}
            >
              <Feather name="info" size={22} color="#FFFFFF" />
            </Pressable>
          </View>
        </SafeAreaView>

        {/* 3. AI Scanning Visual State */}
        {isScanning && (
          <View style={styles.scanLoadingContainer}>
            <View style={styles.radarPulse}>
              <ActivityIndicator size="large" color="#FFE14D" />
            </View>
            <ThemedText style={styles.scanLoadingText}>
              ANALIZANDO PISTA DE AUDIO CON IA...
            </ThemedText>
            <ThemedText style={styles.scanProgressPercentText}>
              {Math.round(scanProgress)}%
            </ThemedText>
          </View>
        )}

        {/* 4. Verified Content Overlay (No alert needed, just a nice subtle safe badge) */}
        {!isScanning && currentVideo.verdict === 'Verified' && (
          <View style={styles.verifiedNoticeContainer}>
            <View style={styles.verifiedBadgeLarge}>
              <Feather name="check-circle" size={32} color="#10B981" />
              <ThemedText style={styles.verifiedBadgeTitle}>Contenido Verificado</ThemedText>
            </View>
            <ThemedText style={styles.verifiedBadgeDesc}>
              El análisis biométrico espectral de audio y los vectores faciales confirman la autenticidad de esta pieza. Sin anomalías de síntesis artificial.
            </ThemedText>
            <Pressable onPress={skipVideo} style={styles.nextVideoBtn}>
              <ThemedText style={styles.nextVideoBtnText}>Siguiente Video</ThemedText>
              <Feather name="arrow-right" size={16} color="#FFFFFF" />
            </Pressable>
          </View>
        )}

        {/* 5. Bottom floating Content Warning Card (Modal / Overlay) */}
        {showOverlay && !isScanning && (
          <View style={styles.overlayWrapper}>
            <View style={[styles.warningCard, { backgroundColor: isDark ? '#1E293B' : '#E2E8F0' }]}>
              {/* Card Header row */}
              <View style={styles.cardHeader}>
                <View style={styles.communityVerdictBadge}>
                  <Ionicons name="warning" size={14} color="#000000" style={styles.warningIcon} />
                  <ThemedText style={styles.verdictBadgeText}>VEREDICTO COMUNIDAD</ThemedText>
                </View>
                <Pressable onPress={() => alert('Acciones rápidas del Feed')} style={styles.moreOptionsPressable}>
                  <Feather name="more-horizontal" size={20} color={isDark ? '#FFFFFF' : '#000000'} />
                </Pressable>
              </View>

              {/* Title & Description */}
              <ThemedText style={[styles.cardTitle, { color: isDark ? '#FFFFFF' : '#0F172A' }]}>
                {currentVideo.title}
              </ThemedText>
              
              <ThemedText style={[styles.cardDesc, { color: isDark ? '#CBD5E1' : '#475569' }]}>
                {currentVideo.description}
              </ThemedText>

              {/* Action Buttons Row */}
              <View style={styles.buttonRow}>
                <Pressable 
                  onPress={handleLearnMore}
                  style={({ pressed }) => [styles.learnMoreBtn, pressed && styles.pressed]}
                >
                  <ThemedText style={styles.learnMoreBtnText}>Más Información</ThemedText>
                  <Feather name="arrow-right" size={16} color="#FFFFFF" />
                </Pressable>

                <Pressable 
                  onPress={skipVideo}
                  style={({ pressed }) => [styles.skipBtn, pressed && styles.pressed, { backgroundColor: isDark ? '#334155' : '#CBD5E1' }]}
                >
                  <ThemedText style={[styles.skipBtnText, { color: isDark ? '#FFFFFF' : '#0F172A' }]}>Saltar</ThemedText>
                </Pressable>
              </View>

              {/* Scanning Progress Bar underneath the buttons */}
              <View style={styles.progressBarBg}>
                <View style={[styles.progressBarFill, { width: `${scanProgress}%` }]} />
              </View>
            </View>
          </View>
        )}
      </View>

      {/* 6. High-fidelity spectral audit log Modal window ("Learn More" details) */}
      {showDetailModal && (
        <View style={styles.modalBackdrop}>
          <Pressable style={StyleSheet.absoluteFillObject} onPress={() => setShowDetailModal(false)} />
          <View style={[styles.modalContent, { backgroundColor: isDark ? '#0B0F19' : '#FFFFFF' }]}>
            <View style={styles.modalHandle} />
            <View style={styles.modalHeaderRow}>
              <ThemedText style={styles.modalHeaderTitle}>Análisis Espectral de Audio</ThemedText>
              <Pressable onPress={() => setShowDetailModal(false)} style={styles.modalCloseBtn}>
                <Feather name="x" size={20} color={isDark ? '#FFFFFF' : '#000000'} />
              </Pressable>
            </View>
            
            <View style={styles.badgeRow}>
              <View style={[styles.verdictBadge, { backgroundColor: currentVideo.verdict === 'AI-Generated' ? '#EF4444' : '#F59E0B' }]}>
                <ThemedText style={styles.verdictBadgeLabel}>{getVerdictLabel(currentVideo.verdict)}</ThemedText>
              </View>
              <ThemedText style={styles.viewsText}>{currentVideo.views}</ThemedText>
            </View>

            <ThemedText style={[styles.modalDesc, { color: isDark ? '#E2E8F0' : '#334155' }]}>
              {currentVideo.detail}
            </ThemedText>

            <View style={styles.metricsContainer}>
              <ThemedText style={styles.metricsHeader}>Métricas del Motor IA</ThemedText>
              
              <View style={styles.metricRow}>
                <ThemedText style={styles.metricLabel}>Probabilidad Sintética</ThemedText>
                <ThemedText style={styles.metricValue}>
                  {currentVideo.verdict === 'AI-Generated' ? '98.4%' : '84.1%'}
                </ThemedText>
              </View>
              <View style={styles.metricProgressBarBg}>
                <View 
                  style={[
                    styles.metricProgressBarFill, 
                    { 
                      width: currentVideo.verdict === 'AI-Generated' ? '98.4%' : '84.1%',
                      backgroundColor: currentVideo.verdict === 'AI-Generated' ? '#EF4444' : '#F59E0B'
                    }
                  ]} 
                />
              </View>

              <View style={styles.metricRow}>
                <ThemedText style={styles.metricLabel}>Consistencia de Entonación</ThemedText>
                <ThemedText style={[styles.metricValue, { color: '#EF4444' }]}>Crítica (Anomalías detectadas)</ThemedText>
              </View>
            </View>

            <Pressable 
              onPress={() => setShowDetailModal(false)}
              style={styles.closeModalPrimaryBtn}
            >
              <ThemedText style={styles.closeModalPrimaryBtnText}>Entendido</ThemedText>
            </Pressable>
          </View>
        </View>
      )}
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
  },
  videoPlayerSimulator: {
    flex: 1,
    position: 'relative',
    height: SCREEN_HEIGHT - 76,
  },
  gradientBg: {
    flex: 1,
    opacity: 0.85,
  },
  sofaMockupDecor: {
    position: 'absolute',
    bottom: 220,
    width: '100%',
    height: 120,
    justifyContent: 'center',
    alignItems: 'center',
    opacity: 0.15,
  },
  sofaCushion1: {
    position: 'absolute',
    left: 40,
    bottom: 0,
    width: '40%',
    height: 80,
    backgroundColor: '#FFFFFF',
    borderRadius: 8,
  },
  sofaCushion2: {
    position: 'absolute',
    right: 40,
    bottom: 0,
    width: '40%',
    height: 80,
    backgroundColor: '#FFFFFF',
    borderRadius: 8,
  },
  sofaBacklight: {
    position: 'absolute',
    bottom: 40,
    width: '90%',
    height: 8,
    backgroundColor: '#FFE14D',
    borderRadius: 4,
    shadowColor: '#FFE14D',
    shadowOffset: { width: 0, height: 0 },
    shadowOpacity: 0.8,
    shadowRadius: 10,
    elevation: 8,
  },
  headerSafeArea: {
    position: 'absolute',
    top: 0,
    left: 0,
    right: 0,
    zIndex: 10,
  },
  header: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    paddingHorizontal: 20,
    paddingVertical: 12,
  },
  headerLeft: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 8,
  },
  headerTitle: {
    color: '#FFFFFF',
    fontSize: 20,
    fontWeight: '700',
    letterSpacing: 0.5,
  },
  iconButton: {
    padding: 6,
    borderRadius: 20,
    backgroundColor: 'rgba(255, 255, 255, 0.15)',
  },
  pressed: {
    opacity: 0.7,
  },
  scanLoadingContainer: {
    position: 'absolute',
    top: 0,
    left: 0,
    right: 0,
    bottom: 0,
    justifyContent: 'center',
    alignItems: 'center',
    backgroundColor: 'rgba(5, 7, 12, 0.8)',
    gap: 16,
  },
  radarPulse: {
    width: 80,
    height: 80,
    borderRadius: 40,
    backgroundColor: 'rgba(255, 225, 77, 0.1)',
    justifyContent: 'center',
    alignItems: 'center',
    borderWidth: 1,
    borderColor: 'rgba(255, 225, 77, 0.3)',
  },
  scanLoadingText: {
    color: '#FFE14D',
    fontSize: 13,
    fontWeight: '700',
    letterSpacing: 1.5,
    textAlign: 'center',
    paddingHorizontal: 30,
  },
  scanProgressPercentText: {
    color: '#FFFFFF',
    fontSize: 36,
    fontWeight: '800',
  },
  verifiedNoticeContainer: {
    position: 'absolute',
    top: 0,
    left: 0,
    right: 0,
    bottom: 0,
    justifyContent: 'center',
    alignItems: 'center',
    paddingHorizontal: 30,
    backgroundColor: 'rgba(5, 7, 12, 0.7)',
    gap: 20,
  },
  verifiedBadgeLarge: {
    alignItems: 'center',
    gap: 12,
  },
  verifiedBadgeTitle: {
    color: '#10B981',
    fontSize: 24,
    fontWeight: '700',
  },
  verifiedBadgeDesc: {
    color: '#E2E8F0',
    textAlign: 'center',
    fontSize: 15,
    lineHeight: 22,
  },
  nextVideoBtn: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 8,
    backgroundColor: '#10B981',
    paddingVertical: 12,
    paddingHorizontal: 24,
    borderRadius: 24,
  },
  nextVideoBtnText: {
    color: '#FFFFFF',
    fontWeight: '600',
    fontSize: 15,
  },
  overlayWrapper: {
    position: 'absolute',
    bottom: 96,
    left: 0,
    right: 0,
    alignItems: 'center',
    paddingHorizontal: 16,
  },
  warningCard: {
    width: '100%',
    maxWidth: 400,
    borderRadius: 24,
    padding: 20,
    shadowColor: '#000000',
    shadowOffset: { width: 0, height: 6 },
    shadowOpacity: 0.25,
    shadowRadius: 12,
    elevation: 10,
    position: 'relative',
    overflow: 'hidden',
  },
  cardHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: 12,
  },
  communityVerdictBadge: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: '#FFE14D', // Yellow highlight
    paddingVertical: 6,
    paddingHorizontal: 12,
    borderRadius: 16,
  },
  warningIcon: {
    marginRight: 6,
  },
  verdictBadgeText: {
    color: '#000000',
    fontSize: 10,
    fontWeight: '800',
    letterSpacing: 0.5,
  },
  moreOptionsPressable: {
    padding: 4,
  },
  cardTitle: {
    fontSize: 20,
    fontWeight: '700',
    marginBottom: 8,
  },
  cardDesc: {
    fontSize: 14,
    lineHeight: 20,
    marginBottom: 20,
  },
  buttonRow: {
    flexDirection: 'row',
    gap: 12,
    marginBottom: 16,
  },
  learnMoreBtn: {
    flex: 2,
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    backgroundColor: '#1E40AF', // Royal Blue
    paddingVertical: 12,
    borderRadius: 16,
    gap: 8,
  },
  learnMoreBtnText: {
    color: '#FFFFFF',
    fontWeight: '700',
    fontSize: 15,
  },
  skipBtn: {
    flex: 1,
    alignItems: 'center',
    justifyContent: 'center',
    paddingVertical: 12,
    borderRadius: 16,
  },
  skipBtnText: {
    fontWeight: '600',
    fontSize: 15,
  },
  progressBarBg: {
    position: 'absolute',
    bottom: 0,
    left: 0,
    right: 0,
    height: 4,
    backgroundColor: 'rgba(0, 0, 0, 0.1)',
  },
  progressBarFill: {
    height: '100%',
    backgroundColor: '#B45309', // Dark yellow/bronze progress fill
  },
  modalBackdrop: {
    position: 'absolute',
    top: 0,
    left: 0,
    right: 0,
    bottom: 0,
    backgroundColor: 'rgba(0, 0, 0, 0.75)',
    zIndex: 999,
    justifyContent: 'flex-end',
  },
  modalContent: {
    width: '100%',
    borderTopLeftRadius: 32,
    borderTopRightRadius: 32,
    padding: 24,
    paddingBottom: 40,
    maxHeight: '80%',
  },
  modalHandle: {
    width: 40,
    height: 5,
    borderRadius: 2.5,
    backgroundColor: 'rgba(128, 128, 128, 0.3)',
    alignSelf: 'center',
    marginBottom: 20,
  },
  modalHeaderRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: 16,
  },
  modalHeaderTitle: {
    fontSize: 22,
    fontWeight: '700',
  },
  modalCloseBtn: {
    padding: 6,
    borderRadius: 20,
    backgroundColor: 'rgba(128, 128, 128, 0.1)',
  },
  badgeRow: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 12,
    marginBottom: 16,
  },
  verdictBadge: {
    paddingVertical: 4,
    paddingHorizontal: 12,
    borderRadius: 8,
  },
  verdictBadgeLabel: {
    color: '#FFFFFF',
    fontWeight: '700',
    fontSize: 12,
  },
  viewsText: {
    color: '#64748B',
    fontSize: 13,
  },
  modalDesc: {
    fontSize: 15,
    lineHeight: 22,
    marginBottom: 24,
  },
  metricsContainer: {
    backgroundColor: 'rgba(128, 128, 128, 0.08)',
    borderRadius: 16,
    padding: 16,
    marginBottom: 24,
  },
  metricsHeader: {
    fontSize: 15,
    fontWeight: '700',
    marginBottom: 12,
  },
  metricRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    marginBottom: 6,
  },
  metricLabel: {
    color: '#64748B',
    fontSize: 13,
  },
  metricValue: {
    fontWeight: '600',
    fontSize: 13,
  },
  metricProgressBarBg: {
    height: 6,
    borderRadius: 3,
    backgroundColor: 'rgba(0, 0, 0, 0.1)',
    marginBottom: 16,
    overflow: 'hidden',
  },
  metricProgressBarFill: {
    height: '100%',
    borderRadius: 3,
  },
  closeModalPrimaryBtn: {
    width: '100%',
    backgroundColor: '#1E40AF',
    paddingVertical: 14,
    borderRadius: 16,
    alignItems: 'center',
    justifyContent: 'center',
  },
  closeModalPrimaryBtnText: {
    color: '#FFFFFF',
    fontWeight: '700',
    fontSize: 16,
  },
});
