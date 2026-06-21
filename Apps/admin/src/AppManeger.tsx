// src/components/AppManager.tsx
import React, { useState, useEffect } from 'react';
import { App } from '../src/types'
import { getApps, deleteApp, updateApp, getCategories } from '../src/api';
import styles from './AppManager.module.css';

interface AppManagerProps {
  apps: App[];
  onAppsChange: () => void;
}

const AppManager: React.FC<AppManagerProps> = ({ apps, onAppsChange }) => {
  const [editingId, setEditingId] = useState<number | null>(null);
  const [editData, setEditData] = useState<Partial<App>>({});
  const [categories] = useState<string[]>(() => getCategories());

  const handleDelete = (id: number) => {
    if (window.confirm('Вы уверены, что хотите удалить это приложение?')) {
      deleteApp(id);
      onAppsChange();
    }
  };

  const startEdit = (app: App) => {
    setEditingId(app.id);
    setEditData(app);
  };

  const cancelEdit = () => {
    setEditingId(null);
    setEditData({});
  };

  const handleEditChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>) => {
    const { name, value } = e.target;
    setEditData(prev => ({
      ...prev,
      [name]: name === 'rating' ? parseFloat(value) || 0 : value,
    }));
  };

  const saveEdit = (id: number) => {
    if (editData.title && editData.category) {
      updateApp(id, editData);
      setEditingId(null);
      setEditData({});
      onAppsChange();
    }
  };

  return (
    <div className={styles.manager}>
      <h2 className={styles.title}>Управление приложениями</h2>
      <div className={styles.tableWrapper}>
        <table className={styles.table}>
          <thead>
            <tr>
              <th>ID</th>
              <th>Иконка</th>
              <th>Название</th>
              <th>Категория</th>
              <th>Рейтинг</th>
              <th>Действия</th>
            </tr>
          </thead>
          <tbody>
            {apps.map(app => (
              <tr key={app.id}>
                <td>{app.id}</td>
                <td>
                  <img src={app.icon} alt={app.title} className={styles.iconPreview} />
                </td>
                <td>
                  {editingId === app.id ? (
                    <input
                      type="text"
                      name="title"
                      value={editData.title || ''}
                      onChange={handleEditChange}
                      className={styles.editInput}
                    />
                  ) : (
                    app.title
                  )}
                </td>
                <td>
                  {editingId === app.id ? (
                    <input
                      type="text"
                      name="category"
                      value={editData.category || ''}
                      onChange={handleEditChange}
                      className={styles.editInput}
                      list="editCategories"
                    />
                  ) : (
                    app.category
                  )}
                </td>
                <td>
                  {editingId === app.id ? (
                    <input
                      type="number"
                      name="rating"
                      value={editData.rating || 0}
                      onChange={handleEditChange}
                      className={styles.editInput}
                      min="0"
                      max="5"
                      step="0.1"
                    />
                  ) : (
                    app.rating
                  )}
                </td>
                <td>
                  {editingId === app.id ? (
                    <div className={styles.actionButtons}>
                      <button onClick={() => saveEdit(app.id)} className={styles.saveButton}>
                        💾
                      </button>
                      <button onClick={cancelEdit} className={styles.cancelButton}>
                        ✕
                      </button>
                    </div>
                  ) : (
                    <div className={styles.actionButtons}>
                      <button onClick={() => startEdit(app)} className={styles.editButton}>
                        ✏️
                      </button>
                      <button onClick={() => handleDelete(app.id)} className={styles.deleteButton}>
                        🗑️
                      </button>
                    </div>
                  )}
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
      <datalist id="editCategories">
        {categories.filter(c => c !== 'all').map(cat => (
          <option key={cat} value={cat} />
        ))}
      </datalist>
    </div>
  );
};

export default AppManager;