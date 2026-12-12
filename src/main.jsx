import React from 'react'
import ReactDOM from 'react-dom/client'
import Album from './pages/Album.jsx'
import './index.css'
 
ReactDOM.createRoot(document.getElementById('root')).render(
  <React.StrictMode>
    <a className="skip-link" href="#sobre">Pular para o conteúdo</a>
    <Album />
  </React.StrictMode>,
) 
