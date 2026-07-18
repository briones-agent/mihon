import { popToNative, setNativeBackEnabled } from 'expo-brownfield';
import Constants from 'expo-constants';
import * as Device from 'expo-device';
import { Platform, Pressable, StyleSheet } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';

import { HintRow } from '@/components/hint-row';
import { ThemedText } from '@/components/themed-text';
import { ThemedView } from '@/components/themed-view';
import { BottomTabInset, MaxContentWidth, Spacing } from '@/constants/theme';

const MIHON_BLUE = '#2E84BF';

export default function HomeScreen() {
  return (
    <ThemedView style={styles.container}>
      <SafeAreaView style={styles.safeArea}>
        <ThemedView style={styles.heroSection}>
          <ThemedText type="title" style={styles.title}>
            Mihon × Expo
          </ThemedText>
          <ThemedText type="small" style={styles.subtitle}>
            This screen is React Native, rendered inside Mihon by
            expo-brownfield — shipped as a single fused AAR.
          </ThemedText>
        </ThemedView>

        <ThemedText type="code" style={styles.code}>
          runtime
        </ThemedText>

        <ThemedView type="backgroundElement" style={styles.stepContainer}>
          <HintRow
            title="Host app"
            hint={<ThemedText type="code">Mihon</ThemedText>}
          />
          <HintRow
            title="Expo SDK"
            hint={
              <ThemedText type="code">
                {Constants.expoConfig?.sdkVersion ?? 'unknown'}
              </ThemedText>
            }
          />
          <HintRow
            title="React Native"
            hint={
              <ThemedText type="code">
                {Platform.constants.reactNativeVersion.major}.
                {Platform.constants.reactNativeVersion.minor}.
                {Platform.constants.reactNativeVersion.patch}
              </ThemedText>
            }
          />
          <HintRow
            title="JS engine"
            hint={
              <ThemedText type="code">
                {(globalThis as { HermesInternal?: object }).HermesInternal
                  ? 'Hermes'
                  : 'JSC'}
              </ThemedText>
            }
          />
          <HintRow
            title="Device"
            hint={
              <ThemedText type="code">
                {Device.modelName ?? 'unknown'} · API {Device.platformApiLevel}
              </ThemedText>
            }
          />
        </ThemedView>

        <Pressable
          style={({ pressed }) => [styles.button, pressed && styles.buttonPressed]}
          onPress={() => {
            setNativeBackEnabled(true);
            popToNative();
          }}
        >
          <ThemedText style={styles.buttonLabel}>Back to Mihon</ThemedText>
        </Pressable>
      </SafeAreaView>
    </ThemedView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    justifyContent: 'center',
    flexDirection: 'row',
  },
  safeArea: {
    flex: 1,
    paddingHorizontal: Spacing.four,
    alignItems: 'center',
    gap: Spacing.three,
    paddingBottom: BottomTabInset + Spacing.three,
    maxWidth: MaxContentWidth,
  },
  heroSection: {
    alignItems: 'center',
    justifyContent: 'center',
    flex: 1,
    paddingHorizontal: Spacing.four,
    gap: Spacing.four,
  },
  title: {
    textAlign: 'center',
    color: MIHON_BLUE,
  },
  subtitle: {
    textAlign: 'center',
  },
  code: {
    textTransform: 'uppercase',
  },
  stepContainer: {
    gap: Spacing.three,
    alignSelf: 'stretch',
    paddingHorizontal: Spacing.three,
    paddingVertical: Spacing.four,
    borderRadius: Spacing.four,
  },
  button: {
    alignSelf: 'stretch',
    backgroundColor: MIHON_BLUE,
    borderRadius: Spacing.four,
    paddingVertical: Spacing.three,
    alignItems: 'center',
  },
  buttonPressed: {
    opacity: 0.8,
  },
  buttonLabel: {
    color: '#FFFFFF',
    fontWeight: '600',
  },
});
