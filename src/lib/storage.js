const KEY = 'decision-labs-records-v1';
export const getRecords = () => { try { return JSON.parse(localStorage.getItem(KEY) || '[]'); } catch { return []; } };
export const saveRecord = record => { const records = getRecords(); records.unshift(record); localStorage.setItem(KEY, JSON.stringify(records.slice(0, 100))); };
export const updateRecord = (id, patch) => { const records = getRecords().map(item => item.id === id ? { ...item, ...patch } : item); localStorage.setItem(KEY, JSON.stringify(records)); };
