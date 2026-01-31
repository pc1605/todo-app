import React, { useEffect, useMemo, useState } from 'react';
import {
  View,
  StyleSheet,
  FlatList,
  RefreshControl,
  AppState,
} from 'react-native';
import { Text, FAB, useTheme, MD3Theme } from 'react-native-paper';
import { useTodoStore } from '../store/useTodoStore';
import Todo from '../models/Todo';
import TodoListItem from '../components/TodoListItem';
import AddTodoModal from '../components/AddTodoModal';
import DashboardHeader from '../components/DashboardHeader';

const DashboardScreen = () => {
  const [modalVisible, setModalVisible] = useState(false);
  const [editingTodo, setEditingTodo] = useState<Todo | null>(null);

  const {
    todos,
    initTodos,
    syncWithServer,
    toggleTodo,
    deleteTodo,
    isLoading,
  } = useTodoStore();

  const theme = useTheme();
  const styles = useMemo(() => createStyles(theme), [theme]);

  const unsyncedCount = todos.filter(t => !t.syncedAt).length;

  const placeHolderText = useMemo(() => {
    if (isLoading) return 'Loading...';
    if (todos.length === 0) return 'No tasks yet. Add one!';
    return '';
  }, [isLoading, todos.length]);

  useEffect(() => {
    initTodos();

    syncWithServer();

    const subscription = AppState.addEventListener('change', nextAppState => {
      if (nextAppState === 'active') {
        syncWithServer();
      }
    });

    return () => {
      subscription.remove();
    };
  }, [initTodos, syncWithServer]);

  const handleEdit = (todo: Todo) => {
    setEditingTodo(todo);
    setModalVisible(true);
  };

  const handleAdd = () => {
    setEditingTodo(null);
    setModalVisible(true);
  };

  const renderItem = ({ item }: { item: Todo }) => (
    <TodoListItem
      todo={item}
      onToggle={toggleTodo}
      onDelete={deleteTodo}
      onEdit={handleEdit}
    />
  );

  return (
    <View style={styles.container}>
      {/* Refactored Header Component */}
      <DashboardHeader unsyncedCount={unsyncedCount} />

      <FlatList
        data={todos}
        renderItem={renderItem}
        keyExtractor={item => item.id}
        contentContainerStyle={styles.listContent}
        refreshControl={
          <RefreshControl refreshing={isLoading} onRefresh={syncWithServer} />
        }
        ListEmptyComponent={
          <View style={styles.emptyContainer}>
            <Text variant="bodyLarge" style={styles.placeHolderText}>
              {placeHolderText}
            </Text>
          </View>
        }
      />

      <FAB
        icon="plus"
        style={styles.fab}
        color={theme.colors.onPrimaryContainer}
        onPress={handleAdd}
      />

      <AddTodoModal
        visible={modalVisible}
        onDismiss={() => setModalVisible(false)}
        todoToEdit={editingTodo}
      />
    </View>
  );
};

const createStyles = ({ colors }: MD3Theme) =>
  StyleSheet.create({
    container: {
      flex: 1,
      backgroundColor: colors.background,
    },
    listContent: {
      padding: 16,
      paddingBottom: 80,
    },
    fab: {
      position: 'absolute',
      margin: 16,
      right: 0,
      bottom: 0,
      backgroundColor: colors.primaryContainer,
    },
    emptyContainer: {
      alignItems: 'center',
      marginTop: 50,
    },
    placeHolderText: {
      fontWeight: 'bold',
      color: colors.secondary,
    },
  });

export default DashboardScreen;
