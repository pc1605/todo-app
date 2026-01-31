import React, { useEffect, useState } from 'react';
import { SafeAreaProvider } from 'react-native-safe-area-context';
import { PaperProvider } from 'react-native-paper';
import RNRestart from 'react-native-restart';
import { isDeviceSecurityCompromised } from '../utils/securityCheck';
import { setupErrorHandlers } from '../utils/errorHandler';
import ErrorBoundary from './ErrorBoundary';
import SecurityBlockScreen from '../screens/SecurityBlockScreen';
import CrashScreen from '../screens/CrashScreen';
import { useTodoStore } from '../store/useTodoStore';

interface RootContainerProps {
  children: React.ReactNode;
}

const RootContainer = ({ children }: RootContainerProps) => {
  const [isSecure, setIsSecure] = useState(true);
  const [crashError, setCrashError] = useState<Error | null>(null);

  const cleanup = () => {
    useTodoStore.getState().cleanup();
  };

  const handleRestart = () => {
    setCrashError(null);
    RNRestart.Restart();
  };

  useEffect(() => {
    setupErrorHandlers((error, isFatal) => {
      if (isFatal) {
        setCrashError(error);
      }
    });
    const securityCompromised = isDeviceSecurityCompromised();
    if (securityCompromised) {
      setIsSecure(false);
    }
    return () => {
      cleanup();
    };
  }, []);

  const renderContent = () => {
    if (!isSecure) {
      return <SecurityBlockScreen />;
    }

    if (crashError) {
      return <CrashScreen error={crashError} resetError={handleRestart} />;
    }

    return <ErrorBoundary>{children}</ErrorBoundary>;
  };

  return (
    <PaperProvider>
      <SafeAreaProvider>{renderContent()}</SafeAreaProvider>
    </PaperProvider>
  );
};

export default RootContainer;
