import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import './index.css'
import App from './App.jsx'
import UseRef from './Componet/UseRef.jsx'
import Form from './Componet/Form.jsx'

createRoot(document.getElementById('root')).render(
  <StrictMode>
    {/* <Form/> */}
  <UseRef/>
    <App />
  </StrictMode>,
)
