import { useGetPostsQuery } from "../../api/postsApi";
import Spinner from "./Spinner";
import ErrorMessage from "./ErrorMessange";
import './PostsList.css'

const PostsList = () => {
  // Используем хук из RTK Query
  const { 
    data: posts, 
    isLoading, 
    isError, 
    error,
    isFetching 
  } = useGetPostsQuery()

  // Состояние загрузки - показываем спиннер
  // первый запрос
  if (isLoading) {
    return (
      <div className="posts-loading">
        <Spinner size="large" />
        <p>Загружаем посты...</p>
      </div>
    );
  }

  // Состояние ошибки - показываем сообщение об ошибке
  // ошибка сети или сервера
  if (isError) {
    return (
      <ErrorMessage 
        message={`Ошибка загрузки: ${error?.error || 'Неизвестная ошибка'}`}
      />
    );
  }

  // Успешная загрузка - показываем данные
  return (
    <div className="posts-list">
      {/* Индикатор фонового обновления данных */}
      {isFetching && (
        <div className="posts-fetching">
          <Spinner size="small" />
          <span>Обновляем данные...</span>
        </div>
      )}
      
      <h2>Список постов</h2>
      
      {posts && posts.length > 0 ? (
        <div className="posts-grid">
          {posts.map((post) => (
            <div key={post.id} className="post-card">
              <h3 className="post-title">{post.title}</h3>
              <p className="post-body">{post.body}</p>
              <div className="post-meta">
                <span>ID: {post.id}</span>
                <span>User: {post.username}</span>
              </div>
            </div>
          ))}
        </div>
      ) : (
        <p className="no-posts">Постов не найдено</p>
      )}
    </div>
  );
};

export default PostsList;