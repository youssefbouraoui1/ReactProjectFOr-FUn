import { useState } from 'react'
import reactLogo from './assets/react.svg'
import viteLogo from '/vite.svg'
import './App.css'
import { DraggableList } from './pages/draggableList';
import { BrowserRouter as Router, Route, Routes } from 'react-router-dom';
import { ThemeContext } from './contexts/contexts';

function App() {

  const [theme, setTheme] = useState("light");

  const toggleTheme = () => {
    setTheme((prev) => (prev == "light" ? "dark" : "light"));
  }

  return (
    <ThemeContext.Provider value={{ theme, toggleTheme }}>
      <Router>
        <button onClick={toggleTheme}>click me to toggle theme</button>
        <Routes>

          <Route element={<DraggableList />} path='/drag' />
        </Routes>

      </Router>
    </ThemeContext.Provider>
  )
}

export default App
