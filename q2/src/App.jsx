import React, { createContext, useContext, useState } from 'react'
import './App.css'

// Step 1: Create a Context
const ThemeContext = createContext()

// Step 2: Create a Provider component (can be in App or separate)
function ThemeProvider({ children }) {
  const [theme, setTheme] = useState('light')

  const toggleTheme = () => {
    setTheme(theme === 'light' ? 'dark' : 'light')
  }

  // Apply theme to document
  React.useEffect(() => {
    document.documentElement.setAttribute('data-theme', theme)
  }, [theme])

  return (
    <ThemeContext.Provider value={{ theme, toggleTheme }}>
      {children}
    </ThemeContext.Provider>
  )
}

// Step 3: Create nested components that consume the context
function ParentComponent() {
  return (
    <div className="parent">
      <h2>Parent Component</h2>
      <p>This is the parent component.</p>
      <ChildComponent />
    </div>
  )
}

function ChildComponent() {
  // Step 4: Consume the context in the nested child
  const { theme, toggleTheme } = useContext(ThemeContext)

  return (
    <div className="child">
      <h3>Child Component</h3>
      <p>Current theme: <strong>{theme}</strong></p>
      <button onClick={toggleTheme}>
        Toggle to {theme === 'light' ? 'Dark' : 'Light'} Theme
      </button>
    </div>
  )
}

function App() {
  return (
    <ThemeProvider>
      <div className="app">
        <h1>React Context API Demo</h1>
        <p>This app demonstrates the use of React Context API:</p>
        <ul>
          <li>Creating a context</li>
          <li>Providing data from a parent component</li>
          <li>Consuming data in a nested child component</li>
        </ul>
        <ParentComponent />
      </div>
    </ThemeProvider>
  )
}

export default App
