import React, { useMemo } from 'react';
import { StyleSheet, View } from 'react-native';
import { Text, Button, Card, useTheme, MD3Theme } from 'react-native-paper';
import MaterialDesignIcons from '@react-native-vector-icons/material-design-icons';

interface CrashScreenProps {
  error: Error;
  resetError: () => void;
}

const CrashScreen = ({ error, resetError }: CrashScreenProps) => {
  const theme = useTheme();
  const styles = useMemo(() => createStyles(theme), [theme]);

  return (
    <View
      style={[styles.container, { backgroundColor: theme.colors.background }]}
    >
      <Card style={styles.card}>
        <View style={styles.iconContainer}>
          <MaterialDesignIcons
            name="emoticon-sad-outline"
            size={80}
            color={theme.colors.secondary}
          />
        </View>

        <Text variant="headlineSmall" style={styles.title}>
          Oops! Something went wrong.
        </Text>

        <Text variant="bodyMedium" style={styles.message}>
          We encountered an unexpected error. Please try restarting the app.
        </Text>

        <Card.Content style={styles.errorContent}>
          <Text variant="labelSmall" style={styles.errorText}>
            Error Details:
          </Text>
          <Text variant="bodySmall" numberOfLines={3} style={styles.errorText}>
            {error?.toString() || 'Unknown Error'}
          </Text>
        </Card.Content>

        <Card.Actions style={styles.actions}>
          <Button
            mode="contained"
            onPress={resetError}
            icon="refresh"
            style={styles.button}
          >
            Refresh App
          </Button>
        </Card.Actions>
      </Card>
    </View>
  );
};

const createStyles = ({ colors }: MD3Theme) =>
  StyleSheet.create({
    container: {
      flex: 1,
      justifyContent: 'center',
      padding: 20,
    },
    card: {
      padding: 20,
      elevation: 4,
    },
    iconContainer: {
      alignItems: 'center',
      marginBottom: 20,
    },
    title: {
      textAlign: 'center',
      fontWeight: 'bold',
      marginBottom: 10,
    },
    message: {
      textAlign: 'center',
      marginBottom: 20,
      opacity: 0.7,
    },
    errorContent: {
      backgroundColor: colors.surface,
      padding: 10,
      borderRadius: 8,
      marginBottom: 20,
    },
    errorText: {
      color: colors.error,
      marginTop: 4,
    },
    actions: {
      justifyContent: 'center',
    },
    button: {
      width: '100%',
    },
  });

export default CrashScreen;
