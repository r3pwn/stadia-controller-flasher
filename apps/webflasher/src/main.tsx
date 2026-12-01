import React from 'react'
import ReactDOM from 'react-dom/client'
import '@stadia/react-ui/styles.css'
import '@stadia/react-ui/fonts.css'
import App from './App'
import './App.css'

ReactDOM.createRoot(document.getElementById('app-container') as HTMLElement).render(
  <React.StrictMode>
    <App />
  </React.StrictMode>,
)
