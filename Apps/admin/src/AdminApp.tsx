// src/AdminApp.tsx
import React, { useState, useEffect } from 'react';
import { App } from './types';
import { getApps, addApp, getCategories } from './api';
import AddAppForm from './AddAppForm';
import AppManager from './AppManeger';
import styles from './AdminApp.module.css';

const AdminApp: React.FC = () => {
  const [apps, setApps] = useState<App[]>([]);
  const [showForm, setShowForm] = useState<boolean>(false);
  const [categories, setCategories] = useState<string[]>([]);

  const loadApps = () => {
    const loadedApps = getApps();
    setApps(loadedApps);
    setCategories(getCategories());
  };

  useEffect(() => {
    loadApps();
  }, []);

  const handleAddApp = (appData: Omit<App, 'id'>) => {
    addApp(appData);
    setShowForm(false);
    loadApps();
  };

  return (
    <div className={styles.page}>
      <header className={styles.header}>
        <div className={styles.headerContent}>
          <h1 className={styles.title}>Админ-панель MiniStore</h1>
          <div className={styles.headerActions}>
            <span className={styles.appCount}>Всего приложений: {apps.length}</span>
            <button
              onClick={() => setShowForm(!showForm)}
              className={styles.toggleButton}
            >
              {showForm ? '✕ Закрыть' : '+ Добавить приложение'}
            </button>
          </div>
        </div>
      </header>

      <div className={styles.content}>
        {showForm && (
          <AddAppForm
            onAdd={handleAddApp}
            onCancel={() => setShowForm(false)}
            categories={categories}
          />
        )}

        <AppManager apps={apps} onAppsChange={loadApps} />
      </div>
    </div>
  );
};

export default AdminApp;