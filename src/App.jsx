import { Outlet } from 'react-router-dom'
import './App.css'

function App() {
  return (
    <>
      <header className="site-header">
        <div className="container">Contact Book</div>
      </header>
      <main className="container">
        <Outlet />
      </main>
    </>
  )
}

export default App
