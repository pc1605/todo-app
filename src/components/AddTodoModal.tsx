import React, { useEffect, useMemo, useState } from 'react';
import { StyleSheet, View } from 'react-native';
import {
  Modal,
  Portal,
  Text,
  Button,
  TextInput,
  useTheme,
  MD3Theme,
} from 'react-native-paper';
import { useTodoStore } from '../store/useTodoStore';
import Todo from '../models/Todo';

interface AddTodoModalProps {
  visible: boolean;
  onDismiss: () => void;
  todoToEdit?: Todo | null;
}

const AddTodoModal = ({
  visible,
  onDismiss,
  todoToEdit,
}: AddTodoModalProps) => {
  const theme = useTheme();

  const [title, setTitle] = useState('');
  const [description, setDescription] = useState('');
  const [loading, setLoading] = useState(false);
  const styles = useMemo(() => createStyles(theme), [theme]);

  const addTodo = useTodoStore(state => state.addTodo);
  const updateTodo = useTodoStore(state => state.updateTodo);

  const handleSubmit = async () => {
    if (!title.trim()) return;

    setLoading(true);
    try {
      if (todoToEdit) {
        await updateTodo(todoToEdit, title.trim(), description.trim());
      } else {
        await addTodo(title.trim(), description.trim());
      }

      handleClose();
    } catch (error) {
      console.log('Failed to save todo', error);
    } finally {
      setLoading(false);
    }
  };

  const handleClose = () => {
    setTitle('');
    setDescription('');
    onDismiss();
  };

  useEffect(() => {
    if (todoToEdit) {
      setTitle(todoToEdit.title);
      setDescription(todoToEdit.description || '');
    } else {
      setTitle('');
      setDescription('');
    }
  }, [todoToEdit, visible]);

  return (
    <Portal>
      <Modal
        visible={visible}
        onDismiss={handleClose}
        contentContainerStyle={styles.container}
      >
        <Text variant="headlineSmall" style={styles.title}>
          {todoToEdit ? 'Edit Task' : 'New Task'}
        </Text>

        <TextInput
          label="Title"
          value={title}
          onChangeText={setTitle}
          mode="outlined"
          style={styles.input}
          autoFocus
        />

        <TextInput
          label="Description (Optional)"
          value={description}
          onChangeText={setDescription}
          mode="outlined"
          style={styles.input}
          multiline
          numberOfLines={3}
        />

        <View style={styles.actions}>
          <Button
            onPress={handleClose}
            disabled={loading}
            style={styles.button}
          >
            Cancel
          </Button>
          <Button
            mode="contained"
            onPress={handleSubmit}
            loading={loading}
            disabled={!title.trim() || loading}
            style={styles.button}
          >
            {todoToEdit ? 'Update' : 'Add'}
          </Button>
        </View>
      </Modal>
    </Portal>
  );
};

const createStyles = ({ colors }: MD3Theme) =>
  StyleSheet.create({
    container: {
      margin: 20,
      padding: 20,
      borderRadius: 8,
      backgroundColor: colors.background,
    },
    title: {
      marginBottom: 15,
      fontWeight: 'bold',
    },
    input: {
      marginBottom: 15,
    },
    actions: {
      flexDirection: 'row',
      justifyContent: 'flex-end',
      gap: 10,
      marginTop: 10,
    },
    button: {
      minWidth: 80,
    },
  });

export default AddTodoModal;
