import { createApi, fakeBaseQuery } from "@reduxjs/toolkit/query/react";
import mockAPI from "./mockServer";

// Создаем API для работы с постами (отзывами)
export const postsApi = createApi({
  reducerPath: 'postsApi',
  // имитируем ответы без реальных HTTP‑запросов с помощью fakeBaseQuery()
  // baseQuery обрабатывает HTTP‑запрос, связан с кэшем RTK Query
  baseQuery: fakeBaseQuery(),
  tagTypes: ['Post'], // список тегов для управления кэшем
  endpoints: (builder) => ({
    getPosts: builder.query({
      // Используем mockAPI (собственная функция запроса)
      queryFn: async () => {
        try {
          const result = await mockAPI.getFeedback();
          
          // Преобразуем feedbacks в posts формат
          const posts = result.data.map(feedback => ({
            id: feedback.id,
            username: feedback.name,
            title: `Пост ${feedback.id}`,
            body: feedback.content || feedback.message || 'Содержимое поста',
          }))
          
          return { data: posts };
        } catch (error) {
          return { error: { status: 'CUSTOM_ERROR', error: error.message } };
        }
      },
      keepUnusedDataFor: 60, // контроль времени жизни кэша
    }),
  })
})

export const { useGetPostsQuery, useAddPostMutation } = postsApi