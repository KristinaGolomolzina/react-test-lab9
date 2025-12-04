import './Spinner.css'

const Spinner = ({ size = 'medium' }) => {
  return (
    // анимированный объект
    <div className={`spinner spinner--${size}`} data-testid="spinner"> 
      <div className="spinner__loader"></div>
    </div>
  )
}

export default Spinner