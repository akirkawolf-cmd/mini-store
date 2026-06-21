// src/components/AddAppForm.tsx
import React, { useState } from 'react';
import { AppFormData } from '../types';
import styles from './AddAppForm.module.css';

interface AddAppFormProps {
  onAdd: (appData: AppFormData) => void;
  onCancel: () => void;
  categories: string[];
}

const AddAppForm: React.FC<AddAppFormProps> = ({ onAdd, onCancel, categories }) => {
  const [formData, setFormData] = useState<AppFormData>({
    title: '',
    category: '',
    description: '',
    icon: '',
    rating: 0,
  });

  const [errors, setErrors] = useState<Partial<Record<keyof AppFormData, string>>>({});

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>) => {
    const { name, value } = e.target;
    setFormData(prev => ({
      ...prev,
      [name]: name === 'rating' ? parseFloat(value) || 0 : value,
    }));
    // Очищаем ошибку для этого поля
    if (errors[name as keyof AppFormData]) {
      setErrors(prev => ({ ...prev, [name]: undefined }));
    }
  };

  const validate = (): boolean => {
    const newErrors: Partial<Record<keyof AppFormData, string>> = {};
    
    if (!formData.title.trim()) {
      newErrors.title = 'Название обязательно';
    }
    if (!formData.category.trim()) {
      newErrors.category = 'Категория обязательна';
    }
    if (!formData.description.trim()) {
      newErrors.description = 'Описание обязательно';
    }
    if (!formData.icon.trim()) {
      newErrors.icon = 'Ссылка на иконку обязательна';
    }
    if (formData.rating < 0 || formData.rating > 5) {
      newErrors.rating = 'Рейтинг должен быть от 0 до 5';
    }

    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (validate()) {
      onAdd(formData);
    }
  };

  return (
    <form onSubmit={handleSubmit} className={styles.form}>
      <h2 className={styles.title}>Добавить новое приложение</h2>
      
      <div className={styles.field}>
        <label className={styles.label}>Название *</label>
        <input
          type="text"
          name="title"
          value={formData.title}
          onChange={handleChange}
          className={`${styles.input} ${errors.title ? styles.error : ''}`}
          placeholder="Введите название приложения"
        />
        {errors.title && <span className={styles.errorText}>{errors.title}</span>}
      </div>

      <div className={styles.field}>
        <label className={styles.label}>Категория *</label>
        <div className={styles.categoryInput}>
          <input
            type="text"
            name="category"
            value={formData.category}
            onChange={handleChange}
            className={`${styles.input} ${errors.category ? styles.error : ''}`}
            placeholder="Введите новую категорию"
            list="categories"
          />
          <datalist id="categories">
            {categories.filter(c => c !== 'all').map(cat => (
              <option key={cat} value={cat} />
            ))}
          </datalist>
        </div>
        {errors.category && <span className={styles.errorText}>{errors.category}</span>}
      </div>

      <div className={styles.field}>
        <label className={styles.label}>Описание *</label>
        <textarea
          name="description"
          value={formData.description}
          onChange={handleChange}
          className={`${styles.textarea} ${errors.description ? styles.error : ''}`}
          placeholder="Введите описание приложения"
          rows={3}
        />
        {errors.description && <span className={styles.errorText}>{errors.description}</span>}
      </div>

      <div className={styles.field}>
        <label className={styles.label}>Ссылка на иконку *</label>
        <input
          type="url"
          name="icon"
          value={formData.icon}
          onChange={handleChange}
          className={`${styles.input} ${errors.icon ? styles.error : ''}`}
          placeholder="https://example.com/icon.png"
        />
        {errors.icon && <span className={styles.errorText}>{errors.icon}</span>}
      </div>

      <div className={styles.field}>
        <label className={styles.label}>Рейтинг (0-5)</label>
        <input
          type="number"
          name="rating"
          value={formData.rating}
          onChange={handleChange}
          className={`${styles.input} ${errors.rating ? styles.error : ''}`}
          placeholder="4.5"
          min="0"
          max="5"
          step="0.1"
        />
        {errors.rating && <span className={styles.errorText}>{errors.rating}</span>}
      </div>

      <div className={styles.actions}>
        <button type="button" onClick={onCancel} className={styles.cancelButton}>
          Отмена
        </button>
        <button type="submit" className={styles.submitButton}>
          Добавить
        </button>
      </div>
    </form>
  );
};

export default AddAppForm;