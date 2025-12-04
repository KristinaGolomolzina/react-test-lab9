import { BrowserRouter as Router } from 'react-router-dom';
import { Provider } from 'react-redux';
import { store } from './store/Store.js';
import 'bootstrap/dist/css/bootstrap.min.css'; // 7 тили Bootstrap
import './App.css';
import { ThemeProvider } from './components/ThemeContext.js';
import useLoginState from './hooks/useLoginState.js';

import { Suspense, lazy } from 'react'; // для оптимизации производительности
// Компонент‑обёртка, который отображает резервный интерфейс (fallback), 
// пока лениво загружаемый компонент не готов

// Ленивая загрузка компонентов
const Pattern = lazy(() => import('./components/Pattern.js'))
const LoginForm = lazy(() => import('./components/form/LoginForm.js'))

// Компонент-заглушка для загрузки
const Loader = () => (
  <div 
    className="min-vh-100 d-flex align-items-center justify-content-center"
    style={{
      background: 'linear-gradient(135deg, #667eea 0%, #764ba2 100%)'
    }}
  >
    <div className="text-center text-white">
      <div className="spinner-border mb-3" role="status">
        <span className="visually-hidden">Загрузка...</span>
      </div>
      <p>Загрузка приложения...</p>
    </div>
  </div>
)

function AppContent() {
  const { isLoggedIn, login, logout } = useLoginState();

  return (
    <div className="App">
      <Router>
        {/* Оборачиваем в Suspense для ленивой загрузки */}
        <Suspense fallback={<Loader />}>
          {isLoggedIn ? (
            // Если пользователь авторизован - лениво загружаем Pattern
            <Pattern onLogout={logout} />
          ) : (
            // Иначе лениво загружаем форму входа
            <div
              className="min-vh-100 d-flex align-items-center justify-content-center"
              style={{
                background: 'linear-gradient(135deg, #667eea 0%, #764ba2 100%)'
              }}
            >
              <LoginForm onLogin={login} />
            </div>
          )}
        </Suspense>
      </Router>
    </div>
  )
}

function App() {
  return (
    <Provider store={store}>
      <ThemeProvider>
        <AppContent />
      </ThemeProvider>
    </Provider>
  )
}

export default App