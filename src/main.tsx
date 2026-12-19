import React from 'react'
import { createRoot } from 'react-dom/client'
import App from './App.tsx'
import { ImmersiveIntro } from './ui/ImmersiveIntro'
import './index.css'
import './styles/tokens.css'
import './styles/editorial.css'
import './styles/chronicle-atlas.css'
import './styles/museum-typography.css'
import './styles/shader-optics-chrome.css'
import './styles/obsidian-glass-cinema.css'

createRoot(document.getElementById('root')!).render(
  <React.StrictMode>
    <App />
    <ImmersiveIntro />
  </React.StrictMode>
)
