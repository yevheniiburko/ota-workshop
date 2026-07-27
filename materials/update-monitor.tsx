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
    if (!Updates.isEnabled) {
      return;
    }
    void Updates.checkForUpdateAsync().catch(() => {
    });
  }, []);

  useEffect(() => {
    if (!isUpdateAvailable || !Updates.isEnabled) {
      return;
    }
    void Updates.fetchUpdateAsync().catch(() => {});
  }, [isUpdateAvailable]);

  useEffect(() => {
    if (!isUpdatePending || promptedRef.current ||  !Updates.isEnabled) {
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
