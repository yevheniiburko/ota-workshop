import * as Updates from 'expo-updates';
import { useEffect, useRef } from 'react';
import { Alert } from 'react-native';

/**
 * Watches EAS Update. When a downloaded update is pending, prompts to reload.
 * No-op in Expo Go / when updates are disabled.
 */
export function UpdateMonitor() {
  const { isUpdatePending, isUpdateAvailable } = Updates.useUpdates();
  const promptedRef = useRef(false);

  useEffect(() => {
    if (__DEV__ || !Updates.isEnabled) {
      return;
    }
    void Updates.checkForUpdateAsync().catch(() => {
      // ignore network / no-update errors in workshop builds
    });
  }, []);

  useEffect(() => {
    if (!isUpdateAvailable || __DEV__ || !Updates.isEnabled) {
      return;
    }
    void Updates.fetchUpdateAsync().catch(() => {});
  }, [isUpdateAvailable]);

  useEffect(() => {
    if (!isUpdatePending || promptedRef.current || __DEV__ || !Updates.isEnabled) {
      return;
    }

    promptedRef.current = true;
    Alert.alert('Update ready', 'Reload now to apply the update?', [
      {
        text: 'Later',
        style: 'cancel',
        onPress: () => {
          promptedRef.current = false;
        },
      },
      {
        text: 'Reload',
        onPress: () => {
          void Updates.reloadAsync();
        },
      },
    ]);
  }, [isUpdatePending]);

  return null;
}
