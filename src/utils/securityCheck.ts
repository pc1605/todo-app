import JailMonkey from 'jail-monkey';
import { Platform } from 'react-native';

export const isDeviceSecurityCompromised = (): boolean => {
  const isJailBroken = JailMonkey.isJailBroken();
  const canMockLocation = JailMonkey.canMockLocation();
  const isOnExternalStorage =
    Platform.OS === 'android' ? JailMonkey.isOnExternalStorage() : false;

  const isHooked = JailMonkey.hookDetected();

  if (__DEV__) {
    console.log('[Security Check]', {
      isJailBroken,
      canMockLocation,
      isOnExternalStorage,
      isHooked,
    });
    return false;
  }

  return isJailBroken || canMockLocation || isOnExternalStorage || isHooked;
};
