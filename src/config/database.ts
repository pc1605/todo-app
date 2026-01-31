import { Database } from '@nozbe/watermelondb';
import SQLiteAdapter from '@nozbe/watermelondb/adapters/sqlite';

import { schema } from '../schema/database.schema';
import Todo from '../models/Todo';

const adapter = new SQLiteAdapter({
  schema,
  dbName: 'TodoApp',
  jsi: true,
  onSetUpError: error => {
    console.log('Database failed to load', error);
  },
});

export const database = new Database({
  adapter,
  modelClasses: [Todo],
});
