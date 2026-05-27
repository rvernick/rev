import { SymbolView } from 'expo-symbols';
import { Pressable, StyleSheet, TextInput, View } from 'react-native';
import { useSafeAreaInsets } from 'react-native-safe-area-context';

import { Spacing } from '@/constants/theme';
import { useTheme } from '@/hooks/use-theme';

type Props = {
  onMenuPress: () => void;
};

export function SearchHeader({ onMenuPress }: Props) {
  const insets = useSafeAreaInsets();
  const theme = useTheme();

  return (
    <View
      style={[
        styles.container,
        { paddingTop: insets.top + Spacing.two, backgroundColor: theme.background },
      ]}>
      <View style={[styles.searchBar, { backgroundColor: theme.backgroundElement }]}>
        <Pressable onPress={onMenuPress} style={styles.menuButton} hitSlop={8}>
          <SymbolView
            name={{ ios: 'line.3.horizontal' as any, android: 'menu' as any, web: 'menu' as any }}
            size={20}
            tintColor={theme.text}
            weight="regular"
          />
        </Pressable>
        <TextInput
          placeholder="Search…"
          placeholderTextColor={theme.textSecondary}
          style={[styles.input, { color: theme.text }]}
        />
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    paddingHorizontal: Spacing.three,
    paddingBottom: Spacing.two,
  },
  searchBar: {
    flexDirection: 'row',
    alignItems: 'center',
    borderRadius: Spacing.five,
    paddingHorizontal: Spacing.two,
    height: 44,
  },
  menuButton: {
    padding: Spacing.one,
    marginRight: Spacing.one,
  },
  input: {
    flex: 1,
    fontSize: 16,
  },
});
