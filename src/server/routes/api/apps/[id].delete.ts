// Delete an app
import { defineEventHandler, getRouterParam } from 'h3';
import { getStorage } from '@valoric/storage';

export default defineEventHandler((event) => {
  const id = getRouterParam(event, 'id');
  if (!id) return { error: 'No id provided' };

  const storage = getStorage();
  const deleted = storage.deleteApp(id);
  return { id, deleted };
});
