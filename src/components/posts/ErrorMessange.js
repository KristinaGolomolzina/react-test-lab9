import './ErrorMessage.css'

const ErrorMessage = ({ message = 'Произошла ошибка' }) => {
  return (
    <div className="error-message">
      <div className="error-message__icon">⚠️</div>
      <h3 className="error-message__title">Ошибка</h3>
      <p className="error-message__text">{message}</p>
    </div>
  );
};

export default ErrorMessage;