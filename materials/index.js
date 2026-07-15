// Workshop material: copy over src/app/index.tsx, then:
//   eas update --channel preview --message "major ui via ota" -p android
//
// Obvious OTA: dark ink canvas, coral accent, new headline, status chip.

import { Platform, StyleSheet, Text, View } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';

import { BottomTabInset, MaxContentWidth, Spacing } from '@/constants/theme';

const COLORS = {
  ink: '#0B1220',
  mist: '#E8EEF7',
  coral: '#FF5A3C',
  coralDim: 'rgba(255, 90, 60, 0.18)',
  slate: '#9AA8BC',
};

export default function HomeScreen() {
  return (
    <View style={styles.canvas}>
      <SafeAreaView style={styles.safeArea}>
        <View style={styles.topBar}>
          <Text style={styles.brand}>OTA Workshop</Text>
          <View style={styles.chip}>
            <View style={styles.chipDot} />
            <Text style={styles.chipText}>live update</Text>
          </View>
        </View>

        <View style={styles.hero}>
          <Text style={styles.eyebrow}>delivered without a store rebuild</Text>
          <Text style={styles.title}>
            OTA{'\n'}LANDED
          </Text>
          <Text style={styles.subtitle}>
            Same native binary. New JS UI. If you see this screen, the update
            on your channel applied.
          </Text>
        </View>

        <View style={styles.panel}>
          <Text style={styles.panelLabel}>what changed</Text>
          <Text style={styles.panelLine}>• dark ink background</Text>
          <Text style={styles.panelLine}>• coral accent + live chip</Text>
          <Text style={styles.panelLine}>• new hero layout + copy</Text>
        </View>

        <View style={styles.footer}>
          <Text style={styles.footerHint}>
            {Platform.OS === 'android' ? 'Android' : Platform.OS} · channel
            preview
          </Text>
        </View>
      </SafeAreaView>
    </View>
  );
}

const styles = StyleSheet.create({
  canvas: {
    flex: 1,
    backgroundColor: COLORS.ink,
  },
  safeArea: {
    flex: 1,
    width: '100%',
    maxWidth: MaxContentWidth,
    alignSelf: 'center',
    paddingHorizontal: Spacing.four,
    paddingBottom: BottomTabInset + Spacing.three,
    gap: Spacing.four,
  },
  topBar: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    paddingTop: Spacing.three,
  },
  brand: {
    color: COLORS.mist,
    fontSize: 14,
    fontWeight: '700',
    letterSpacing: 1.2,
    textTransform: 'uppercase',
  },
  chip: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 6,
    backgroundColor: COLORS.coralDim,
    borderRadius: 999,
    paddingHorizontal: 12,
    paddingVertical: 6,
  },
  chipDot: {
    width: 7,
    height: 7,
    borderRadius: 4,
    backgroundColor: COLORS.coral,
  },
  chipText: {
    color: COLORS.coral,
    fontSize: 12,
    fontWeight: '700',
    textTransform: 'uppercase',
    letterSpacing: 0.8,
  },
  hero: {
    flex: 1,
    justifyContent: 'center',
    gap: Spacing.three,
  },
  eyebrow: {
    color: COLORS.coral,
    fontSize: 13,
    fontWeight: '600',
    letterSpacing: 0.6,
    textTransform: 'uppercase',
  },
  title: {
    color: COLORS.mist,
    fontSize: 56,
    fontWeight: '800',
    lineHeight: 58,
    letterSpacing: -1.5,
  },
  subtitle: {
    color: COLORS.slate,
    fontSize: 16,
    lineHeight: 24,
    maxWidth: 320,
  },
  panel: {
    borderRadius: 16,
    backgroundColor: 'rgba(232, 238, 247, 0.06)',
    borderWidth: 1,
    borderColor: 'rgba(232, 238, 247, 0.12)',
    padding: Spacing.four,
    gap: Spacing.two,
  },
  panelLabel: {
    color: COLORS.slate,
    fontSize: 11,
    fontWeight: '700',
    letterSpacing: 1.4,
    textTransform: 'uppercase',
    marginBottom: Spacing.one,
  },
  panelLine: {
    color: COLORS.mist,
    fontSize: 15,
    lineHeight: 22,
  },
  footer: {
    paddingTop: Spacing.two,
  },
  footerHint: {
    color: COLORS.slate,
    fontSize: 12,
    textTransform: 'uppercase',
    letterSpacing: 1,
  },
});
