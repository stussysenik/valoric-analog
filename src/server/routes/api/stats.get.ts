// Get generation statistics
import { defineEventHandler } from 'h3';
import { getStorage } from '@valoric/storage';

export default defineEventHandler(() => {
  const storage = getStorage();
  return storage.getStats();
});
