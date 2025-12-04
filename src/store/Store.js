import { configureStore } from '@reduxjs/toolkit';
import counterReducer from '../components/Counter';
import apiReducer from './apiSlice'; // управляет loading/error состояниями
import { postsApi } from '../api/postsApi';

// Создаем store
export const store = configureStore({
  reducer: {
    // Добавляем редюсер из RTK Query API
    [postsApi.reducerPath]: postsApi.reducer,
    counter: counterReducer, // Регистрируем текущее состояние счетчика
    api: apiReducer,
  },
  // синхронизирует кэш
  // автоматически перезапрашивает данные
  // управляет фоновыми обновлениями 
  middleware: (getDefaultMiddleware) =>
    getDefaultMiddleware()
      // middleware RTK Query для кэширования и инвалидации (обновляет кэш при изменениях)
      .concat(postsApi.middleware),
})
