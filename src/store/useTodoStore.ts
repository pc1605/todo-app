import { create } from 'zustand';
import { Subscription } from 'rxjs';
import Todo from '../models/Todo';
import { database } from '../config/database';
import { todoService } from '../services/todoService';
import NetInfo from '@react-native-community/netinfo';

const TABLE_NAME = 'todos';

interface TodoState {
  todos: Todo[];
  isLoading: boolean;
  subscription: Subscription | null;

  initTodos: () => void;
  cleanup: () => void;
  syncWithServer: () => Promise<void>;
  hydrateTodos: () => Promise<void>;
  addTodo: (title: string, description: string) => Promise<void>;
  updateTodo: (todo: Todo, title: string, description: string) => Promise<void>;
  toggleTodo: (todo: Todo) => Promise<void>;
  deleteTodo: (todo: Todo) => Promise<void>;
}

export const useTodoStore = create<TodoState>((set, get) => ({
  todos: [],
  isLoading: true,
  subscription: null,

  initTodos: () => {
    if (get().subscription) return;

    set({ isLoading: true });

    const observable = database.get<Todo>(TABLE_NAME).query().observe();

    const subscription = observable.subscribe({
      next: todos => {
        set({ todos, isLoading: false });
      },
      error: err => {
        console.log('WatermelonDB Subscription Error:', err);
        set({ isLoading: false });
      },
    });

    set({ subscription });
  },

  cleanup: () => {
    const { subscription } = get();
    if (subscription) {
      subscription.unsubscribe();
      set({ subscription: null });
    }
  },

  syncWithServer: async () => {
    try {
      // const { todos } = get();
      const netInfo = await NetInfo.fetch();

      if (!netInfo.isConnected) {
        return;
      }

      // const unSyncedTodos = todos.filter(todo => !todo.syncedAt);
      // if (unSyncedTodos.length > 0) {
      //   set({ isLoading: true });
      // const data = await todoService.sync(unSyncedTodos);

      // if (data) {
      //   for (const todo of unSyncedTodos) {
      //     await database.write(async () => {
      //       await todo.update(t => {
      //         t.syncedAt = new Date().getTime();
      //       });
      //     });
      //   }
      // }
      // }

      console.log('Syncing with server...');
      // await get().hydrateTodos();
    } catch (error) {
      console.log('Sync failed:', error);
    } finally {
      set({ isLoading: false });
    }
  },

  hydrateTodos: async () => {
    try {
      console.log('Hydrating todos...');
      const netInfo = await NetInfo.fetch();
      if (!netInfo.isConnected) return;

      const serverTodos = await todoService.fetchAll();

      if (!Array.isArray(serverTodos)) return;

      await database.write(async () => {
        const todosCollection = database.get<Todo>(TABLE_NAME);

        const localTodos = await todosCollection.query().fetch();
        const localTodosMap = new Map(localTodos.map(t => [t.id, t]));

        const operations = [];

        for (const serverTodo of serverTodos) {
          const localTodo = localTodosMap.get(serverTodo.id);

          if (localTodo) {
            if (serverTodo.updatedAt > localTodo.updatedAt) {
              operations.push(
                localTodo.prepareUpdate(t => {
                  t.title = serverTodo.title;
                  t.description = serverTodo.description;
                  t.isCompleted = serverTodo.isCompleted;
                  t.syncedAt = new Date().getTime();
                }),
              );
            }
          } else {
            operations.push(
              todosCollection.prepareCreate(t => {
                t._raw.id = serverTodo.id;
                t.title = serverTodo.title;
                t.description = serverTodo.description || '';
                t.isCompleted = serverTodo.completed || false;
                t.syncedAt = new Date().getTime();
              }),
            );
          }
        }
        console.log('Operations:', operations);

        if (operations.length > 0) {
          await database.batch(...operations);
        }
      });
    } catch (error) {
      console.log('Hydration failed:', error);
    }
  },

  addTodo: async (title: string, description: string) => {
    try {
      await database.write(async () => {
        await database.get<Todo>(TABLE_NAME).create(todo => {
          todo.title = title;
          todo.description = description;
          todo.isCompleted = false;
        });
      });
    } catch (error) {
      console.log('Failed to add todo:', error);
    }
  },

  updateTodo: async (item: Todo, title: string, description: string) => {
    try {
      await database.write(async () => {
        await item.update(t => {
          t.title = title;
          t.description = description;
          t.syncedAt = null;
        });
      });
    } catch (error) {
      console.log('Failed to update todo:', error);
    }
  },

  toggleTodo: async (todo: Todo) => {
    try {
      await database.write(async () => {
        await todo.update(t => {
          t.isCompleted = !t.isCompleted;
          t.syncedAt = null;
        });
      });
    } catch (error) {
      console.log('Failed to toggle todo:', error);
    }
  },

  deleteTodo: async (todo: Todo) => {
    try {
      await database.write(async () => {
        await todo.markAsDeleted();
        todo.syncedAt = null;
      });
    } catch (error) {
      console.log('Failed to delete todo:', error);
    }
  },
}));
