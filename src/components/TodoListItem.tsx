import React, { useMemo } from 'react';
import { View, StyleSheet } from 'react-native';
import {
  Surface,
  Checkbox,
  Text,
  IconButton,
  useTheme,
  MD3Theme,
} from 'react-native-paper';
import { withObservables } from '@nozbe/watermelondb/react';
import Todo from '../models/Todo';

interface TodoListItemProps {
  todo: Todo;
  onToggle: (todo: Todo) => void;
  onDelete: (todo: Todo) => void;
  onEdit: (todo: Todo) => void;
}

const TodoListItem = ({
  todo,
  onToggle,
  onDelete,
  onEdit,
}: TodoListItemProps) => {
  const theme = useTheme();
  const styles = useMemo(() => createStyles(theme), [theme]);

  const descriptionPreview = todo.description
    ? todo.description.length > 30
      ? todo.description.substring(0, 30) + '...'
      : todo.description
    : null;

  return (
    <Surface style={styles.itemContainer} elevation={1}>
      <View style={styles.itemLeft}>
        <Checkbox
          status={todo.isCompleted ? 'checked' : 'unchecked'}
          onPress={() => onToggle(todo)}
        />
        <View style={styles.textContainer}>
          <Text
            variant="titleMedium"
            style={[styles.itemText, todo.isCompleted && styles.completedText]}
          >
            {todo.title}
          </Text>
          {descriptionPreview && (
            <Text variant="bodyMedium" style={styles.descriptionText}>
              {descriptionPreview}
            </Text>
          )}
          {!todo.syncedAt && (
            <Text variant="labelSmall" style={styles.syncText}>
              Wait for sync...
            </Text>
          )}
        </View>
      </View>
      <View style={styles.actionButtons}>
        <IconButton
          icon="pencil-outline"
          iconColor={theme.colors.primary}
          size={20}
          onPress={() => onEdit(todo)}
        />
        <IconButton
          icon="delete-outline"
          iconColor={theme.colors.error}
          size={20}
          onPress={() => onDelete(todo)}
        />
      </View>
    </Surface>
  );
};

const createStyles = ({ colors }: MD3Theme) =>
  StyleSheet.create({
    itemContainer: {
      flexDirection: 'row',
      alignItems: 'center',
      justifyContent: 'space-between',
      padding: 8,
      marginBottom: 10,
      borderRadius: 8,
      backgroundColor: 'white',
    },
    itemLeft: {
      flexDirection: 'row',
      alignItems: 'center',
      flex: 1,
    },
    textContainer: {
      marginLeft: 8,
      flex: 1,
    },
    itemText: {
      flexWrap: 'wrap',
    },
    completedText: {
      textDecorationLine: 'line-through',
      opacity: 0.6,
    },
    syncText: {
      color: colors.outline,
    },
    actionButtons: {
      flexDirection: 'row',
    },
    descriptionText: {
      color: colors.secondary,
    },
  });

const enhance = withObservables(['todo'], ({ todo }: { todo: Todo }) => ({
  todo: todo.observe(),
}));

export default enhance(TodoListItem);
