import { Model } from '@nozbe/watermelondb';
import { field, date, readonly } from '@nozbe/watermelondb/decorators';

export default class Todo extends Model {
  static table = 'todos';

  @field('title') title!: string;
  @field('description') description!: string;
  @field('is_completed') isCompleted!: boolean;
  @field('synced_at') syncedAt!: number | string | null;
  @readonly @date('created_at') createdAt!: number;
  @readonly @date('updated_at') updatedAt!: number;
}
