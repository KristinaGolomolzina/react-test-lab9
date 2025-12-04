import { render, screen, fireEvent } from "@testing-library/react";
import '@testing-library/jest-dom'
import Button from "./Button.js";

// Базовый тест на рендеринг
// проверка отображения кнопки на странице
test('кнопка рендеринга с дочерним текстом', () => {
    render(<Button>Test Button</Button>)
    const buttonElement = screen.getByText(/test button/i) //поиск эл-та по текстовому содержимому
    expect(buttonElement).toBeInTheDocument() // проверяет сущ-ние эл-та в DOM
})

// Тест на клик
test('вызывает onClick при нажатии', () => {
  const handleClick = jest.fn() //создаем тестовый объект, который запоминает сколько раз вызвали и с какими аргументами
  render(<Button onClick={handleClick}>Clickable</Button>)
  
  const button = screen.getByRole('button') // ищем кнопку по её роли
  fireEvent.click(button) // симулируем клик
  
  expect(handleClick).toHaveBeenCalledTimes(1) // проверка, что ф-ия вызывалась 1 раз
})

// Тест разных вариантов кнопки (проверка css классов)
test('применяет правильный класс вариантов', () => {
  // компонент использует variant="first" по умолчанию
  const { rerender } = render(<Button>Default Button</Button>);
  let button = screen.getByRole('button');
  // По умолчанию класс "first"
  expect(button).toHaveClass('first');
  
  // Тестируем variant="second"
  rerender(<Button variant="second">Secondary Button</Button>)
  button = screen.getByRole('button')
  expect(button).toHaveClass('second')
  
  // Тестируем variant="first" явно
  rerender(<Button variant="first">First Button</Button>)
  button = screen.getByRole('button')
  expect(button).toHaveClass('first')
  
  // Если передать variant="primary" - компонент использует "primary" как класс
  rerender(<Button variant="primary">Primary Button</Button>)
  button = screen.getByRole('button')
  expect(button).toHaveClass('primary')
  
  // Если передать variant="secondary" - компонент использует "secondary" как класс
  rerender(<Button variant="secondary">Secondary Button</Button>)
  button = screen.getByRole('button')
  expect(button).toHaveClass('secondary') 
})