import { useState, useEffect, useRef, useMemo, useCallback } from 'react'
import './App.css'

function App() {
  // useState examples
  const [count, setCount] = useState(0)
  const [name, setName] = useState('')
  const [todos, setTodos] = useState([])
  const [newTodo, setNewTodo] = useState('')

  // useRef example
  const inputRef = useRef(null)
  const countRef = useRef(0)

  // useEffect examples
  useEffect(() => {
    document.title = `Count: ${count}`
  }, [count])

  useEffect(() => {
    console.log('Component mounted!')
    return () => console.log('Component will unmount!')
  }, [])

  // useMemo example - expensive calculation
  const expensiveValue = useMemo(() => {
    console.log('Calculating expensive value...')
    return count * 1000
  }, [count])

  // useCallback example
  const addTodo = useCallback(() => {
    if (newTodo.trim()) {
      setTodos(prev => [...prev, { id: Date.now(), text: newTodo, completed: false }])
      setNewTodo('')
    }
  }, [newTodo])

  const toggleTodo = useCallback((id) => {
    setTodos(prev => prev.map(todo =>
      todo.id === id ? { ...todo, completed: !todo.completed } : todo
    ))
  }, [])

  const incrementCount = () => {
    setCount(prev => prev + 1)
    countRef.current += 1
  }

  const focusInput = () => {
    inputRef.current.focus()
  }

  return (
    <div className="app">
      <h1>React Hooks Demo</h1>

      {/* useState Demo */}
      <section className="demo-section">
        <h2>useState Hook</h2>
        <div className="counter-section">
          <p>Count: {count}</p>
          <p>Ref Count: {countRef.current}</p>
          <p>Expensive Value (useMemo): {expensiveValue}</p>
          <button onClick={incrementCount}>Increment</button>
        </div>

        <div className="name-section">
          <h3>Name Input</h3>
          <input
            ref={inputRef}
            type="text"
            placeholder="Enter your name..."
            value={name}
            onChange={(e) => setName(e.target.value)}
          />
          {name && <p>Hello, {name}! 👋</p>}
          <button onClick={focusInput}>Focus Input (useRef)</button>
        </div>
      </section>

      {/* useState with Array */}
      <section className="demo-section">
        <h2>Todo List (useState with Array)</h2>
        <div className="todo-input">
          <input
            type="text"
            placeholder="Add a todo..."
            value={newTodo}
            onChange={(e) => setNewTodo(e.target.value)}
            onKeyPress={(e) => e.key === 'Enter' && addTodo()}
          />
          <button onClick={addTodo}>Add Todo</button>
        </div>

        <ul className="todo-list">
          {todos.map(todo => (
            <li key={todo.id} className={todo.completed ? 'completed' : ''}>
              <span onClick={() => toggleTodo(todo.id)} style={{ cursor: 'pointer' }}>
                {todo.completed ? '✅' : '⬜'} {todo.text}
              </span>
            </li>
          ))}
        </ul>
      </section>

      {/* useEffect Demo */}
      <section className="demo-section">
        <h2>useEffect Hook</h2>
        <p>Check the browser tab title - it updates with the count!</p>
        <p>Open browser console to see mount/unmount logs.</p>
      </section>

      {/* Custom Component */}
      <Timer />
    </div>
  )
}

// Custom Component with useEffect and useState
function Timer() {
  const [seconds, setSeconds] = useState(0)
  const [isRunning, setIsRunning] = useState(false)

  useEffect(() => {
    let interval = null
    if (isRunning) {
      interval = setInterval(() => {
        setSeconds(prev => prev + 1)
      }, 1000)
    } else if (!isRunning && seconds !== 0) {
      clearInterval(interval)
    }
    return () => clearInterval(interval)
  }, [isRunning, seconds])

  return (
    <section className="demo-section">
      <h2>Timer Component (Custom Hook-like)</h2>
      <div className="timer">
        <p>Seconds: {seconds}</p>
        <button onClick={() => setIsRunning(!isRunning)}>
          {isRunning ? 'Stop' : 'Start'}
        </button>
        <button onClick={() => { setSeconds(0); setIsRunning(false) }}>
          Reset
        </button>
      </div>
    </section>
  )
}

export default App
