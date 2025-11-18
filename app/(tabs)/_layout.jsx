import { HapticTab } from '@/components/haptic-tab';
import { Colors } from '@/constants/theme';
import { useColorScheme } from '@/hooks/use-color-scheme';
import { FontAwesome, Ionicons, MaterialCommunityIcons } from '@expo/vector-icons';
import { BlurView } from 'expo-blur';
import { Tabs } from 'expo-router';
import React from 'react';
import { Platform, StyleSheet } from 'react-native';
import Animated, {
  useAnimatedStyle,
  useSharedValue,
  withSpring,
  withTiming,
} from 'react-native-reanimated';

export default function TabLayout() {
  const colorScheme = useColorScheme();
  const themeColors = Colors[colorScheme ?? 'light'];

  return (
    <Tabs
      screenOptions={{
        headerShown: true,
        tabBarShowLabel: true,
        tabBarActiveTintColor: themeColors.tint,
        tabBarInactiveTintColor: themeColors.text + '70',
        tabBarLabelStyle: {
          fontSize: 11,
          fontWeight: '600',
          marginBottom: 6,
          letterSpacing: -0.2,
        },
        headerTitleAlign: 'center',
        headerTitleStyle: {
          fontSize: 20,
          fontWeight: '700',
          color: themeColors.text,
        },
        headerStyle: {
          backgroundColor: themeColors.background,
          borderBottomColor: themeColors.text + '15',
          borderBottomWidth: 1,
          shadowColor: 'transparent',
        },
        // 🌈 Floating Glassmorphic Bar
        tabBarBackground: () => (
          <BlurView
            intensity={80}
            tint={colorScheme === 'dark' ? 'dark' : 'light'}
            style={StyleSheet.absoluteFill}
          />
        ),
        tabBarStyle: {
          position: 'absolute',
          bottom: 18,
          left: 20,
          right: 20,
          borderRadius: 26,
          height: 70,
          overflow: 'hidden',
          borderTopWidth: 0,
          elevation: 12,
          shadowColor: '#000',
          shadowOpacity: 0.1,
          shadowRadius: 10,
          shadowOffset: { width: 0, height: 5 },
          backgroundColor:
            Platform.OS === 'android'
              ? themeColors.background + 'E6'
              : 'transparent',
        },
        tabBarItemStyle: {
          paddingVertical: 6,
          marginHorizontal: 4,
        },
        tabBarButton: HapticTab,
      }}
    >
      {/* 🏠 HOME */}
      <Tabs.Screen
        name="index"
        options={{
          title: 'Home',
          headerShown: false,
          tabBarIcon: ({ color, focused }) => (
            <AnimatedIcon
              name={focused ? 'home' : 'home-outline'}
              type="Ionicons"
              focused={focused}
              color={color}
              activeColor={themeColors.tint}
            />
          ),
        }}
      />


      <Tabs.Screen
        name="menu"
        options={{
          headerTitle: 'Menu',
          headerShown: false,

          tabBarIcon: ({ color, focused }) => (
            <AnimatedIcon
              name={focused ? 'menu' : 'menu-outline'}
              type="Ionicons"
              focused={focused}
              color={color}
              activeColor={themeColors.tint}
            />
          ),
        }}
      />
        {/* ❤️ FAVORITE */}
      <Tabs.Screen
        name="favorite"
        options={{
          headerTitle: "Favorites",
          headerShown: false,
          tabBarIcon: ({ color, focused }) => (
            <AnimatedIcon
              name={focused ? "heart" : "heart-outline"}
              type="Ionicons"
              focused={focused}
              color={color}
              activeColor={themeColors.tint}
            />
          ),
        }}
      />
      {/* 💬 MESSAGES */}
      <Tabs.Screen
        name="contact"

        options={{
          headerShown: false,

          tabBarIcon: ({ color, focused }) => (
            <AnimatedIcon
              name={focused ? 'message-text' : 'message-text-outline'}
              type="MaterialCommunityIcons"
              focused={focused}
              color={color}
              activeColor={themeColors.tint}
            />
          ),
        }}
      />
    
      {/* 👤 PROFILE */}
      <Tabs.Screen
        name="profile"
        options={{
          headerTitle: 'Profile',
          headerShown: false,

          tabBarIcon: ({ color, focused }) => (
            <AnimatedIcon
              name={focused ? 'user-circle' : 'user-circle-o'}
              type="FontAwesome"
              focused={focused}
              color={color}
              activeColor={themeColors.tint}
            />
          ),
        }}
      />
    </Tabs>

  );
}

// 🎨 Reusable Animated Icon Component
function AnimatedIcon({ name, type, focused, color, activeColor }) {
  const scale = useSharedValue(focused ? 1.2 : 1);
  const glow = useSharedValue(focused ? 1 : 0);

  React.useEffect(() => {
    scale.value = withSpring(focused ? 1.25 : 1, { damping: 8 });
    glow.value = withTiming(focused ? 1 : 0, { duration: 300 });
  }, [focused]);

  const animatedStyle = useAnimatedStyle(() => ({
    transform: [{ scale: scale.value }],
    shadowOpacity: glow.value * 0.4,
    shadowRadius: glow.value * 6,
  }));

  const IconComponent =
    type === 'Ionicons'
      ? Ionicons
      : type === 'MaterialCommunityIcons'
        ? MaterialCommunityIcons
        : FontAwesome;

  return (
    <Animated.View style={[styles.iconContainer, animatedStyle]}>
      <IconComponent name={name} size={26} color={focused ? activeColor : color} />
    </Animated.View>
  );
}

const styles = StyleSheet.create({
  iconContainer: {
    padding: 8,
    alignItems: 'center',
    justifyContent: 'center',
  },
});
