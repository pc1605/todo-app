import React, { useMemo } from 'react';
import { StyleSheet, View, BackHandler } from 'react-native';
import { Text, Button, Surface, useTheme, MD3Theme } from 'react-native-paper';
import MaterialDesignIcons from '@react-native-vector-icons/material-design-icons';

const SecurityBlockScreen = () => {
  const theme = useTheme();
  const styles = useMemo(() => createStyles(theme), [theme]);

  return (
    <View style={styles.container}>
      <Surface style={styles.surface} elevation={2}>
        <MaterialDesignIcons
          name="security"
          size={64}
          color={theme.colors.error}
        />

        <Text variant="headlineMedium" style={styles.title}>
          Security Alert
        </Text>

        <Text variant="bodyLarge" style={styles.message}>
          This device appears to be rooted or jailbroken. For security reasons,
          the Todo App cannot run on this device.
        </Text>

        <Button
          mode="contained"
          buttonColor={theme.colors.error}
          onPress={() => BackHandler.exitApp()}
          style={styles.button}
        >
          Exit Application
        </Button>
      </Surface>
    </View>
  );
};

const createStyles = ({ colors }: MD3Theme) =>
  StyleSheet.create({
    container: {
      flex: 1,
      justifyContent: 'center',
      padding: 20,
      backgroundColor: colors.background,
    },
    surface: {
      padding: 30,
      borderRadius: 20,
      alignItems: 'center',
    },
    title: {
      marginTop: 20,
      marginBottom: 10,
      fontWeight: 'bold',
      color: colors.error,
    },
    message: {
      textAlign: 'center',
      marginBottom: 30,
      color: colors.secondary,
    },
    button: {
      width: '100%',
    },
  });

export default SecurityBlockScreen;
