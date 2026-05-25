import { DarkTheme, DefaultTheme, ThemeProvider } from 'expo-router';
import { Drawer } from 'expo-router/drawer';
import { useColorScheme } from 'react-native';

import { AnimatedSplashOverlay } from '@/components/animated-icon';

export default function DrawerLayout() {
  const colorScheme = useColorScheme();
  return (
    <ThemeProvider value={colorScheme === 'dark' ? DarkTheme : DefaultTheme}>
      <AnimatedSplashOverlay />
      <Drawer>
        <Drawer.Screen name="index" options={{ drawerLabel: 'Home', title: 'Home' }} />
        <Drawer.Screen name="my-files" options={{ drawerLabel: 'My Files', title: 'My Files' }} />
        <Drawer.Screen
          name="ai-note-taker"
          options={{ drawerLabel: 'AI Note Taker', title: 'AI Note Taker' }}
        />
        <Drawer.Screen name="settings" options={{ drawerLabel: 'Settings', title: 'Settings' }} />
        <Drawer.Screen name="explore" options={{ drawerItemStyle: { display: 'none' } }} />
      </Drawer>
    </ThemeProvider>
  );
}
