import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'

import { GifsApp } from './GifsApp'
// import { MyCounterApp } from './counter/components/myCounterApp'1

import './index.css'


createRoot(document.getElementById('root')!).render(
  <StrictMode>
    <GifsApp />
    {/* <MyCounterApp/> */}
  </StrictMode>,
)
