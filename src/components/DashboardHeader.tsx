import React, { memo, useMemo } from 'react';
import { StyleSheet } from 'react-native';
import { Appbar, Chip, MD3Theme, useTheme } from 'react-native-paper';

interface DashboardHeaderProps {
  unsyncedCount: number;
}

const DashboardHeader = ({ unsyncedCount }: DashboardHeaderProps) => {
  const theme = useTheme();
  const styles = useMemo(() => createStyles(theme), [theme]);

  return (
    <Appbar.Header>
      <Appbar.Content title="My Tasks" titleStyle={styles.headerTitle} />
      <Chip
        icon={unsyncedCount > 0 ? 'cloud-upload' : 'cloud-check'}
        style={styles.syncChip}
        mode="outlined"
        textStyle={{
          color: unsyncedCount > 0 ? theme.colors.error : theme.colors.primary,
        }}
      >
        {unsyncedCount > 0 ? 'Syncing...' : 'Synced'}
      </Chip>
    </Appbar.Header>
  );
};

const createStyles = ({ colors }: MD3Theme) =>
  StyleSheet.create({
    headerTitle: {
      fontWeight: 'bold',
      color: colors.primary,
    },
    syncChip: {
      marginRight: 10,
    },
  });

export default memo(DashboardHeader);
