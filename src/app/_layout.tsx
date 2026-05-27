import '@/global.css';

import { DarkTheme, DefaultTheme, ThemeProvider } from 'expo-router';
import { Drawer } from 'expo-router/drawer';
import { SymbolView } from 'expo-symbols';
import React from 'react';
import { ColorValue, useColorScheme } from 'react-native';

import { AnimatedSplashOverlay } from '@/components/animated-icon';
import { SearchHeader } from '@/components/search-header';

type DrawerIconProps = { color: ColorValue; focused: boolean };

function makeIcon(sfSymbol: string, androidSymbol: string) {
  return ({ color }: DrawerIconProps) => (
    <SymbolView
      name={{ ios: sfSymbol as any, android: androidSymbol as any, web: androidSymbol as any }}
      size={22}
      tintColor={color}
      weight="regular"
    />
  );
}

export default function DrawerLayout() {
  const colorScheme = useColorScheme();
  const isDark = colorScheme === 'dark';

  return (
    <ThemeProvider value={isDark ? DarkTheme : DefaultTheme}>
      <AnimatedSplashOverlay />
      <Drawer
        screenOptions={{
          drawerType: 'front',
          drawerStyle: {
            borderTopRightRadius: 0,
            borderBottomRightRadius: 0,
          },
          header: ({ navigation }) => (
            <SearchHeader onMenuPress={() => navigation.toggleDrawer()} />
          ),
        }}>
        <Drawer.Screen
          name="index"
          options={{
            drawerLabel: 'Home',
            title: 'Home',
            drawerIcon: makeIcon('house', 'home'),
          }}
        />
        <Drawer.Screen
          name="my-files"
          options={{
            drawerLabel: 'My Files',
            title: 'My Files',
            drawerIcon: makeIcon('folder', 'folder'),
          }}
        />
        <Drawer.Screen
          name="ai-note-taker"
          options={{
            drawerLabel: 'AI Note Taker',
            title: 'AI Note Taker',
            drawerIcon: makeIcon('note.text', 'edit_note'),
          }}
        />
        <Drawer.Screen
          name="settings"
          options={{
            drawerLabel: 'Settings',
            title: 'Settings',
            drawerIcon: makeIcon('gear', 'settings'),
          }}
        />
        <Drawer.Screen name="explore" options={{ drawerItemStyle: { display: 'none' } }} />
      </Drawer>
    </ThemeProvider>
  );
}
