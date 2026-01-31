import {
  setJSExceptionHandler,
  setNativeExceptionHandler,
} from 'react-native-exception-handler';
import { Alert } from 'react-native';

export const setupErrorHandlers = (
  onFatalError: (error: Error, isFatal: boolean) => void,
) => {
  setJSExceptionHandler((error, isFatal) => {
    console.log('JS Exception:', error, 'Fatal:', isFatal);
    if (isFatal) {
      onFatalError(error, isFatal);
    } else {
      Alert.alert('Unexpected Error', error.message ?? error.toString());
    }
  }, true);

  setNativeExceptionHandler(errorString => {
    console.log('Native Exception:', errorString);
  });
};
