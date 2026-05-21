import React, { useState } from 'react';
import { StyleSheet, View, Text, TextInput, Pressable, ScrollView, Image, FlatList, useColorScheme, Platform, Dimensions } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { Feather, Ionicons } from '@expo/vector-icons';
import { ThemedText } from '@/components/themed-text';
import { ThemedView } from '@/components/themed-view';

// Screen Dimensions
const { width: SCREEN_WIDTH } = Dimensions.get('window');
const COLUMN_WIDTH = (SCREEN_WIDTH - 48) / 2;

interface ExploreCard {
  id: string;
  title: string;
  author: string;
  views: string;
  badge: 'Verified' | 'AI-Generated' | 'Misleading';
  category: 'Trending' | 'Most Flagged' | 'Verified Content';
  imageUrl: string;
}

const mockExploreCards: ExploreCard[] = [
  {
    id: 'e1',
    title: 'Nueva política tecnológica anunciada hoy',
    author: '@techdaily',
    views: '1.2M vistas',
    badge: 'Verified',
    category: 'Verified Content',
    imageUrl: 'https://images.unsplash.com/photo-1551836022-d5d88e9218df?q=80&w=400&auto=format&fit=crop',
  },
  {
    id: 'e2',
    title: 'Paisajes urbanos irreales generados por IA',
    author: '@futurevisions',
    views: '850K vistas',
    badge: 'AI-Generated',
    category: 'Trending',
    imageUrl: 'https://images.unsplash.com/photo-1618005182384-a83a8bd57fbe?q=80&w=400&auto=format&fit=crop',
  },
  {
    id: 'e3',
    title: 'Analizando el video viral del "meteoro" que circula',
    author: '@debunked',
    views: '2.4M vistas',
    badge: 'Misleading',
    category: 'Most Flagged',
    imageUrl: 'https://images.unsplash.com/photo-1451187580459-43490279c0fa?q=80&w=400&auto=format&fit=crop',
  },
  {
    id: 'e4',
    title: 'Audio de actor filtrado es una clonación de voz',
    author: '@deepfake_hunter',
    views: '1.8M vistas',
    badge: 'AI-Generated',
    category: 'Most Flagged',
    imageUrl: 'https://images.unsplash.com/photo-1478737270239-2f02b77fc618?q=80&w=400&auto=format&fit=crop',
  },
  {
    id: 'e5',
    title: 'Directrices oficiales del informe de vacunas',
    author: '@health_first',
    views: '3.1M vistas',
    badge: 'Verified',
    category: 'Verified Content',
    imageUrl: 'https://images.unsplash.com/photo-1584036561566-baf8f5f1b144?q=80&w=400&auto=format&fit=crop',
  },
  {
    id: 'e6',
    title: 'Síntesis de IA en metraje de discursos globales',
    author: '@factcheck_global',
    views: '920K vistas',
    badge: 'AI-Generated',
    category: 'Trending',
    imageUrl: 'https://images.unsplash.com/photo-1557804506-669a67965ba0?q=80&w=400&auto=format&fit=crop',
  },
];

type FilterType = 'All' | 'Trending' | 'Most Flagged' | 'Verified Content';

const filterTranslation: Record<FilterType, string> = {
  'All': 'Todos',
  'Trending': 'Tendencias',
  'Most Flagged': 'Más Reportados',
  'Verified Content': 'Verificado',
};

export default function ExploreScreen() {
  const scheme = useColorScheme();
  const isDark = scheme === 'dark';
  
  const [searchQuery, setSearchQuery] = useState('');
  const [selectedFilter, setSelectedFilter] = useState<FilterType>('All');

  // Filters list
  const filters: FilterType[] = ['All', 'Trending', 'Most Flagged', 'Verified Content'];

  // Filtering logic: both text search AND chip selection
  const filteredCards = mockExploreCards.filter((card) => {
    const matchesSearch = card.title.toLowerCase().includes(searchQuery.toLowerCase()) || 
                          card.author.toLowerCase().includes(searchQuery.toLowerCase());
    
    const matchesChip = selectedFilter === 'All' || card.category === selectedFilter;
    
    return matchesSearch && matchesChip;
  });

  // Dynamic Badge Color and Icon Mapping
  const renderBadge = (badgeType: ExploreCard['badge']) => {
    switch (badgeType) {
      case 'Verified':
        return (
          <View style={[styles.cardBadge, { backgroundColor: '#064E3B', borderColor: '#047857' }]}>
            <Ionicons name="checkmark-circle" size={10} color="#10B981" style={styles.badgeIcon} />
            <Text style={[styles.badgeText, { color: '#34D399' }]}>VERIFICADO</Text>
          </View>
        );
      case 'AI-Generated':
        return (
          <View style={[styles.cardBadge, { backgroundColor: '#1E293B', borderColor: '#334155' }]}>
            <Feather name="cpu" size={10} color="#94A3B8" style={styles.badgeIcon} />
            <Text style={[styles.badgeText, { color: '#E2E8F0' }]}>GENERADO POR IA</Text>
          </View>
        );
      case 'Misleading':
        return (
          <View style={[styles.cardBadge, { backgroundColor: '#78350F', borderColor: '#B45309' }]}>
            <Ionicons name="warning" size={10} color="#F59E0B" style={styles.badgeIcon} />
            <Text style={[styles.badgeText, { color: '#FCD34D' }]}>ENGAÑOSO</Text>
          </View>
        );
    }
  };

  return (
    <SafeAreaView style={[styles.safeContainer, { backgroundColor: isDark ? '#05070C' : '#F8FAFC' }]} edges={['top']}>
      {/* 1. Brand Logo Header */}
      <View style={styles.header}>
        <View style={styles.brandTitleContainer}>
          <Ionicons name="shield-checkmark" size={24} color="#1A56DB" />
          <ThemedText style={styles.brandName}>ConfIA</ThemedText>
        </View>
        <Pressable onPress={() => alert('Buscador de contenidos')} style={styles.searchHeaderBtn}>
          <Feather name="search" size={20} color={isDark ? '#E2E8F0' : '#0F172A'} />
        </Pressable>
      </View>

      <ScrollView 
        style={styles.scrollView} 
        contentContainerStyle={styles.scrollContent}
        showsVerticalScrollIndicator={false}
      >
        {/* 2. Interactive Search Box */}
        <View style={[styles.searchContainer, { backgroundColor: isDark ? '#111827' : '#FFFFFF', borderColor: isDark ? '#1F2937' : '#E2E8F0' }]}>
          <Feather name="search" size={20} color="#64748B" style={styles.searchIcon} />
          <TextInput
            placeholder="Buscar videos, temas o reclamos..."
            placeholderTextColor="#64748B"
            value={searchQuery}
            onChangeText={setSearchQuery}
            style={[styles.searchInput, { color: isDark ? '#FFFFFF' : '#0F172A' }]}
          />
          {searchQuery.length > 0 && (
            <Pressable onPress={() => setSearchQuery('')} style={styles.clearSearchBtn}>
              <Feather name="x" size={16} color="#64748B" />
            </Pressable>
          )}
        </View>

        {/* 3. Horizontal Filters Row */}
        <View style={styles.filtersWrapper}>
          <ScrollView 
            horizontal 
            showsHorizontalScrollIndicator={false}
            contentContainerStyle={styles.filtersScrollContent}
          >
            {filters.map((filter) => {
              const isActive = selectedFilter === filter;
              return (
                <Pressable
                  key={filter}
                  onPress={() => setSelectedFilter(filter)}
                  style={[
                    styles.filterChip,
                    {
                      backgroundColor: isActive 
                        ? '#1A56DB' // Active royal blue
                        : isDark ? '#111827' : '#E2E8F0',
                      borderColor: isActive 
                        ? '#2563EB' 
                        : isDark ? '#1F2937' : '#CBD5E1'
                    }
                  ]}
                >
                  <Text 
                    style={[
                      styles.filterText, 
                      { 
                        color: isActive ? '#FFFFFF' : isDark ? '#94A3B8' : '#475569',
                        fontWeight: isActive ? '600' : '400'
                      }
                    ]}
                  >
                    {filterTranslation[filter]}
                  </Text>
                </Pressable>
              );
            })}
          </ScrollView>
        </View>

        {/* 4. Section Grid Title */}
        <View style={styles.sectionTitleRow}>
          <ThemedText style={styles.sectionTitle}>
            {searchQuery || selectedFilter !== 'All' ? 'Resultados del Filtro' : 'Tendencias de Hoy'}
          </ThemedText>
          <ThemedText style={styles.cardCountText}>
            {filteredCards.length} {filteredCards.length === 1 ? 'tarjeta' : 'tarjetas'}
          </ThemedText>
        </View>

        {/* 5. Responsive 2-Column Grid */}
        {filteredCards.length === 0 ? (
          <View style={styles.noResultsContainer}>
            <Feather name="alert-circle" size={40} color="#64748B" />
            <Text style={styles.noResultsTitle}>No se encontraron resultados</Text>
            <Text style={styles.noResultsDesc}>Prueba buscando otros términos o seleccionando otra categoría.</Text>
          </View>
        ) : (
          <View style={styles.gridContainer}>
            {filteredCards.map((item) => (
              <View 
                key={item.id} 
                style={[
                  styles.card, 
                  { 
                    backgroundColor: isDark ? '#111827' : '#FFFFFF',
                    borderColor: isDark ? '#1F2937' : '#E2E8F0'
                  }
                ]}
              >
                {/* Image Container with Absolute Badge */}
                <View style={styles.cardImageContainer}>
                  <Image source={{ uri: item.imageUrl }} style={styles.cardImage} />
                  <View style={styles.badgeWrapper}>
                    {renderBadge(item.badge)}
                  </View>
                </View>

                {/* Text Content */}
                <View style={styles.cardInfo}>
                  <Text 
                    style={[styles.cardTitleText, { color: isDark ? '#FFFFFF' : '#0F172A' }]}
                    numberOfLines={2}
                  >
                    {item.title}
                  </Text>
                  
                  <View style={styles.cardMetadata}>
                    <Text style={styles.cardAuthorText} numberOfLines={1}>{item.author}</Text>
                    <Text style={styles.cardViewsText} numberOfLines={1}>{item.views}</Text>
                  </View>
                </View>
              </View>
            ))}
          </View>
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
  scrollView: {
    flex: 1,
  },
  scrollContent: {
    paddingBottom: 96,
  },
  searchContainer: {
    flexDirection: 'row',
    alignItems: 'center',
    marginHorizontal: 16,
    marginTop: 8,
    marginBottom: 16,
    paddingHorizontal: 12,
    height: 48,
    borderRadius: 12,
    borderWidth: 1,
  },
  searchIcon: {
    marginRight: 8,
  },
  searchInput: {
    flex: 1,
    fontSize: 15,
    height: '100%',
    padding: 0,
  },
  clearSearchBtn: {
    padding: 4,
  },
  filtersWrapper: {
    marginBottom: 20,
  },
  filtersScrollContent: {
    paddingHorizontal: 16,
    gap: 8,
  },
  filterChip: {
    paddingVertical: 8,
    paddingHorizontal: 16,
    borderRadius: 20,
    borderWidth: 1,
  },
  filterText: {
    fontSize: 13,
  },
  sectionTitleRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    paddingHorizontal: 16,
    marginBottom: 12,
  },
  sectionTitle: {
    fontSize: 18,
    fontWeight: '700',
  },
  cardCountText: {
    color: '#64748B',
    fontSize: 12,
  },
  gridContainer: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    paddingHorizontal: 12,
    justifyContent: 'space-between',
  },
  card: {
    width: Platform.OS === 'web' ? 'calc(50% - 12px)' : COLUMN_WIDTH,
    borderRadius: 16,
    borderWidth: 1,
    marginBottom: 16,
    overflow: 'hidden',
    shadowColor: '#000000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.05,
    shadowRadius: 4,
    elevation: 2,
  },
  cardImageContainer: {
    width: '100%',
    aspectRatio: 1.1,
    position: 'relative',
    backgroundColor: '#1E293B',
  },
  cardImage: {
    width: '100%',
    height: '100%',
    resizeMode: 'cover',
  },
  badgeWrapper: {
    position: 'absolute',
    top: 8,
    left: 8,
  },
  cardBadge: {
    flexDirection: 'row',
    alignItems: 'center',
    paddingVertical: 3,
    paddingHorizontal: 6,
    borderRadius: 6,
    borderWidth: 1,
  },
  badgeIcon: {
    marginRight: 4,
  },
  badgeText: {
    fontSize: 8,
    fontWeight: '800',
    letterSpacing: 0.5,
  },
  cardInfo: {
    padding: 12,
    gap: 6,
  },
  cardTitleText: {
    fontSize: 14,
    fontWeight: '600',
    lineHeight: 18,
    height: 36, // Force double-line consistency
  },
  cardMetadata: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
  },
  cardAuthorText: {
    color: '#64748B',
    fontSize: 11,
    flex: 1,
    marginRight: 4,
  },
  cardViewsText: {
    color: '#64748B',
    fontSize: 11,
  },
  noResultsContainer: {
    alignItems: 'center',
    justifyContent: 'center',
    paddingVertical: 60,
    paddingHorizontal: 40,
    gap: 12,
  },
  noResultsTitle: {
    color: '#64748B',
    fontWeight: '700',
    fontSize: 16,
    marginTop: 8,
  },
  noResultsDesc: {
    color: '#94A3B8',
    fontSize: 13,
    textAlign: 'center',
    lineHeight: 18,
  },
});
