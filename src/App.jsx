import React, { useState } from 'react'
import { BrowserRouter as Router } from 'react-router-dom'
import styled from 'styled-components'
import GlobalStyles from './styles/GlobalStyles'
import AppRouter from './routes/AppRouter'
import { AppProvider } from './context/AppContext'

const AppContainer = styled.div`
  width: 100vw;
  height: 100vh;
  display: flex;
  background: rgb(45, 55, 72);
  position: relative;
  overflow: hidden;

  @media (max-width: 768px) {
    height: 100dvh;
    flex-direction: column;
    overflow: auto;
  }
`

function App() {
  return (
    <AppProvider>
      <Router>
        <GlobalStyles />
        <AppContainer>
          <AppRouter />
        </AppContainer>
      </Router>
    </AppProvider>
  )
}

export default App
