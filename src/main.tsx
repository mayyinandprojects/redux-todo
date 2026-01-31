import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import { Provider } from 'react-redux' //add this, make sure to install redux
import { store } from './app/store' //add this npm install @reduxjs/toolkit
import './index.css'
import App from './App.tsx'

createRoot(document.getElementById('root')!).render(
  <StrictMode>
     <Provider store={store}>
    <App />
     </Provider>
  </StrictMode>,
)
