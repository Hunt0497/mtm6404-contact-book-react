import React from 'react'
import ReactDOM from 'react-dom/client'
import { createBrowserRouter, RouterProvider } from 'react-router-dom'
import App from './App'
import Contacts from './routes/Contacts'
import Contact from './routes/Contact'
import ContactForm from './routes/ContactForm'
import './index.css'

const routes = [
  {
    path: '/',
    element: <App />,
    children: [
      { path: '/', element: <Contacts /> },
      { path: '/contacts/new', element: <ContactForm /> },
      { path: '/contacts/:id', element: <Contact key="details" /> },
      { path: '/contacts/:id/edit', element: <Contact key="edit" editing /> }
    ]
  }
]

const router = createBrowserRouter(routes, { basename: import.meta.env.BASE_URL })

ReactDOM.createRoot(document.getElementById('root')).render(
  <React.StrictMode>
    <RouterProvider router={router} />
  </React.StrictMode>
)
