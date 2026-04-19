export type SyncMode = 'success' | 'error' | 'conflict';

export function fetchSync(integrationId: string, mode: SyncMode = 'success'): Promise<{ status: string; message: string }> {
  const delay = 500 + Math.floor(Math.random() * 300);
  return new Promise((resolve, reject) => {
    setTimeout(() => {
      if (mode === 'error') {
        reject(new Error('Sync failed'));
      } else if (mode === 'conflict') {
        resolve({ status: 'conflict', message: 'Conflicts detected' });
      } else {
        resolve({ status: 'success', message: 'Sync complete' });
      }
    }, delay);
  });
}
