import {
  Tabs,
  TabList,
  TabTrigger,
  TabSlot,
  TabTriggerSlotProps,
} from 'expo-router/ui';
import { Pressable, useColorScheme, View, StyleSheet, Platform } from 'react-native';
import { Feather } from '@expo/vector-icons';
import { useApp } from '@/context/AppContext';
import { ThemedText } from './themed-text';
import { ThemedView } from './themed-view';
import { Colors, Spacing } from '@/constants/theme';

export default function AppTabs() {
  return (
    <Tabs style={{ flex: 1 }}>
      {/* Content Slot */}
      <TabSlot style={{ flex: 1 }} />
      
      {/* Bottom Navigation Tab List */}
      <TabList asChild>
        <CustomTabList>
          <TabTrigger name="home" href="/" asChild>
            <TabButton tabName="home" iconName="video">Feed</TabButton>
          </TabTrigger>
          <TabTrigger name="explore" href="/explore" asChild>
            <TabButton tabName="explore" iconName="compass">Explorar</TabButton>
          </TabTrigger>
          <TabTrigger name="alerts" href="/alerts" asChild>
            <TabButton tabName="alerts" iconName="bell">Alertas</TabButton>
          </TabTrigger>
          <TabTrigger name="profile" href="/profile" asChild>
            <TabButton tabName="profile" iconName="user">Perfil</TabButton>
          </TabTrigger>
        </CustomTabList>
      </TabList>
    </Tabs>
  );
}

interface CustomTabButtonProps extends TabTriggerSlotProps {
  tabName: 'home' | 'explore' | 'alerts' | 'profile';
  iconName: keyof typeof Feather.glyphMap;
  children: string;
}

export function TabButton({ children, isFocused, tabName, iconName, ...props }: CustomTabButtonProps) {
  const scheme = useColorScheme();
  const isDark = scheme === 'dark';
  const { unreadAlertsCount } = useApp();

  // Color logic matching mockup screenshots perfectly!
  // Mockup 3: Feed tab selected has a circular yellow filled background.
  // Mockup 1: Alerts/Explore tabs selected have a soft light blue filled pill background.
  const getTabStyle = () => {
    if (!isFocused) return styles.inactiveTab;
    
    if (tabName === 'home') {
      return [styles.activeFeedTab, { backgroundColor: '#FFE14D' }]; // Bright yellow
    }
    
    return [
      styles.activeOtherTab, 
      { backgroundColor: isDark ? '#1E293B' : '#E0E7FF' } // Lavender-blue pill
    ];
  };

  const getIconColor = () => {
    if (isFocused) {
      if (tabName === 'home') return '#000000'; // Black icon on yellow
      return '#1E40AF'; // Royal blue icon on soft blue
    }
    return isDark ? '#94A3B8' : '#64748B'; // Muted slate gray
  };

  const getTextColor = () => {
    if (isFocused) {
      if (tabName === 'home') return '#EAB308'; // Darker gold text
      return '#1E40AF';
    }
    return isDark ? '#94A3B8' : '#64748B';
  };

  return (
    <Pressable {...props} style={({ pressed }) => [styles.tabButtonPressable, pressed && styles.pressed]}>
      <View style={styles.buttonContent}>
        {/* Tab Icon and Highlight Container */}
        <View style={[styles.iconContainer, getTabStyle()]}>
          <Feather name={iconName} size={22} color={getIconColor()} />
          
          {/* Unread Alerts Badge (Red exclamation mark inside alerts tab if unread exist, matching mockup!) */}
          {tabName === 'alerts' && unreadAlertsCount > 0 && (
            <View style={styles.badge}>
              <ThemedText style={styles.badgeText}>!</ThemedText>
            </View>
          )}
        </View>
        
        {/* Tab Label */}
        <ThemedText 
          style={[
            styles.label, 
            { color: getTextColor(), fontWeight: isFocused ? '600' : '400' }
          ]}
        >
          {children}
        </ThemedText>
      </View>
    </Pressable>
  );
}

export function CustomTabList({ children }: { children: React.ReactNode }) {
  const scheme = useColorScheme();
  const isDark = scheme === 'dark';

  return (
    <ThemedView 
      style={[
        styles.tabBarContainer,
        { 
          borderTopColor: isDark ? '#1E293B' : '#E2E8F0',
          backgroundColor: isDark ? '#0B0F19' : '#FFFFFF'
        }
      ]}
    >
      <View style={styles.innerContainer}>
        {children}
      </View>
    </ThemedView>
  );
}

const styles = StyleSheet.create({
  tabBarContainer: {
    position: Platform.OS === 'web' ? 'fixed' : 'absolute',
    bottom: 0,
    left: 0,
    right: 0,
    width: '100%',
    height: 76,
    borderTopWidth: 1,
    shadowColor: '#000000',
    shadowOffset: { width: 0, height: -4 },
    shadowOpacity: 0.05,
    shadowRadius: 10,
    elevation: 8,
    zIndex: 100,
  },
  innerContainer: {
    flexDirection: 'row',
    height: '100%',
    width: '100%',
    maxWidth: 500,
    alignSelf: 'center',
    justifyContent: 'space-around',
    alignItems: 'center',
    paddingBottom: Platform.OS === 'ios' ? 12 : 4,
  },
  tabButtonPressable: {
    flex: 1,
    alignItems: 'center',
    justifyContent: 'center',
    height: '100%',
  },
  buttonContent: {
    alignItems: 'center',
    justifyContent: 'center',
  },
  iconContainer: {
    justifyContent: 'center',
    alignItems: 'center',
    position: 'relative',
  },
  inactiveTab: {
    width: 48,
    height: 32,
    borderRadius: 16,
    backgroundColor: 'transparent',
  },
  activeFeedTab: {
    width: 48,
    height: 48,
    borderRadius: 24, // Circular
    shadowColor: '#FFE14D',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.3,
    shadowRadius: 4,
    elevation: 4,
  },
  activeOtherTab: {
    width: 58,
    height: 32,
    borderRadius: 16, // Pill shape
  },
  pressed: {
    opacity: 0.7,
  },
  label: {
    fontSize: 11,
    marginTop: 4,
  },
  badge: {
    position: 'absolute',
    top: -2,
    right: -2,
    backgroundColor: '#EF4444', // Red badge
    width: 14,
    height: 14,
    borderRadius: 7,
    justifyContent: 'center',
    alignItems: 'center',
    borderWidth: 1.5,
    borderColor: '#FFFFFF',
  },
  badgeText: {
    color: '#FFFFFF',
    fontSize: 8,
    fontWeight: '900',
    textAlign: 'center',
    lineHeight: 10,
  },
});
