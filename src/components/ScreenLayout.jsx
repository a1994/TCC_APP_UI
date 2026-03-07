import React from 'react'
import styled from 'styled-components'
import { motion } from 'framer-motion'

const Container = styled.div`
  min-height: 100vh;
  background: #f7fafc;
  display: flex;
  flex-direction: column;
`

const Sidebar = styled.div`
  width: 280px;
  background: linear-gradient(180deg, rgb(45, 55, 72) 0%, #1a202c 100%);
  padding: 2rem 1.5rem;
  color: white;
  position: fixed;
  height: 100vh;
  left: -280px;
  
  @media (max-width: 768px) {
    display: none;
  }
`

const MainContent = styled.div`
  flex: 1;
  padding: 2rem;
  max-width: 600px;
  margin: 0 auto;
  width: 100%;
`

const ProgressBar = styled.div`
  height: 4px;
  background: #e2e8f0;
  width: 100%;
  position: relative;
  margin-bottom: 2rem;
`

const ProgressFill = styled(motion.div)`
  height: 100%;
  background: linear-gradient(90deg, #667eea 0%, #764ba2 100%);
`

const StepIndicator = styled.div`
  display: flex;
  justify-content: space-between;
  align-items: center;
  margin-bottom: 1rem;
  font-size: 0.85rem;
  color: #718096;
`

const ContentArea = styled.div`
  background: white;
  border-radius: 16px;
  padding: 2rem;
  box-shadow: 0 2px 10px rgba(0, 0, 0, 0.05);
  min-height: 400px;
`

const ScreenLayout = ({ children, step, totalSteps }) => {
  const progress = step ? (step / totalSteps) * 100 : 0

  return (
    <Container>
      <MainContent>
        {step && totalSteps && (
          <>
            <StepIndicator>
              <span>Step {step} of {totalSteps}</span>
              <span>{Math.round(progress)}%</span>
            </StepIndicator>
            <ProgressBar>
              <ProgressFill
                initial={{ width: 0 }}
                animate={{ width: `${progress}%` }}
                transition={{ duration: 0.5 }}
              />
            </ProgressBar>
          </>
        )}
        <ContentArea>
          {children}
        </ContentArea>
      </MainContent>
    </Container>
  )
}

export default ScreenLayout
