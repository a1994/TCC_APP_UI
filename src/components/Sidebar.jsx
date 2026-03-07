import React from 'react'
import styled from 'styled-components'

/* Organic left-panel shape matching screens 1-4 */
const SidebarContainer = styled.div`
  width: 29.2%;
  min-width: 220px;
  max-width: 340px;
  background: rgb(45, 55, 72);
  clip-path: polygon(0 0, 100% 0, 85% 50%, 100% 100%, 0 100%);
  padding: 48px 28px 48px 40px;
  display: flex;
  flex-direction: column;
  position: relative;
  z-index: 1;

  @media (max-width: 768px) {
    display: none;
  }
`

const Logo = styled.div`
  font-family: 'Figtree', sans-serif;
  font-size: 22px;
  font-weight: 700;
  color: #FFFEF5;
  margin-bottom: 52px;
`

const StepList = styled.ul`
  list-style: none;
  flex: 1;
  display: flex;
  flex-direction: column;
  gap: 0;
  padding: 0;
  margin: 0;
`

const StepItem = styled.li`
  display: flex;
  align-items: center;
  gap: 10px;
  position: relative;
  &:not(:last-child)::after {
    content: '';
    position: absolute;
    left: 13px;
    top: 32px;
    width: 2px;
    height: calc(100% - 4px);
    background: rgba(152,196,222,0.25);
    z-index: 0;
  }
`

const StepCircle = styled.div`
  width: 28px;
  height: 28px;
  border-radius: 50%;
  background: ${p => p.active ? 'rgba(152,196,222,0.25)' : 'rgba(152,196,222,0.10)'};
  border: 2px solid ${p => p.active ? '#98C4DE' : 'rgba(152,196,222,0.3)'};
  display: flex; align-items: center; justify-content: center;
  flex-shrink: 0;
  position: relative; z-index: 1;
  font-family: 'Figtree', sans-serif;
  font-size: 13px; font-weight: 600;
  color: ${p => p.active ? '#98C4DE' : 'rgba(152,196,222,0.45)'};
`

const StepCard = styled.div`
  flex: 1;
  background: ${p => p.active ? '#0A4A7A' : 'rgba(255,255,255,0.06)'};
  border-radius: 12px;
  padding: 10px 16px 12px;
  margin: 5px 0;
`

const StepLabel = styled.div`
  font-family: 'Figtree', sans-serif;
  font-size: 12px; font-weight: 500;
  color: ${p => p.active ? 'rgba(152,196,222,0.85)' : 'rgba(152,196,222,0.35)'};
  letter-spacing: 0.2px;
  margin-bottom: 2px;
`

const StepName = styled.div`
  font-family: 'Figtree', sans-serif;
  font-size: 18px; font-weight: 600;
  color: ${p => p.active ? '#FFFEF5' : 'rgba(255,254,245,0.35)'};
  letter-spacing: -0.3px;
  line-height: 1.2;
`

const Sidebar = ({ currentStep = 2 }) => {
  const steps = [
    { num: 1, label: 'Step 1', sub: 'About You' },
    { num: 2, label: 'Step 2', sub: 'Your Tobacco Story' },
    { num: 3, label: 'Step 3', sub: 'Your Quit Triggers' },
    { num: 4, label: 'Step 4', sub: 'Health Check' },
    { num: 5, label: 'Step 5', sub: 'Ready to Quit?' },
    { num: 6, label: 'Step 6', sub: 'Your Results' },
  ]

  return (
    <SidebarContainer>
      <Logo>Revoral</Logo>
      <StepList>
        {steps.map((step) => (
          <StepItem key={step.num}>
            <StepCircle active={step.num === currentStep}>{step.num}</StepCircle>
            <StepCard active={step.num === currentStep}>
              <StepLabel active={step.num === currentStep}>{step.label}</StepLabel>
              <StepName active={step.num === currentStep}>{step.sub}</StepName>
            </StepCard>
          </StepItem>
        ))}
      </StepList>
    </SidebarContainer>
  )
}

export default Sidebar
