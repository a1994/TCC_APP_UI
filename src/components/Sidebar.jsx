import React from 'react'
import styled from 'styled-components'

const SidebarContainer = styled.div`
  width: 280px;
  height: 100vh;
  background: #2D3748;
  display: flex;
  flex-direction: column;
  padding: 40px 20px;
  
  @media (max-width: 768px) {
    width: 100%;
    height: 80px;
    flex-direction: row;
    padding: 20px;
    justify-content: space-between;
    align-items: center;
  }
`

const Logo = styled.div`
  font-size: 24px;
  font-weight: 700;
  color: #FFFCF3;
  margin-bottom: 40px;
  
  @media (max-width: 768px) {
    margin-bottom: 0;
  }
`

const NavList = styled.ul`
  list-style: none;
  flex: 1;
  
  @media (max-width: 768px) {
    display: none;
  }
`

const NavItem = styled.li`
  padding: 16px 20px;
  margin-bottom: 8px;
  border-radius: 12px;
  cursor: pointer;
  transition: all 0.3s ease;
  font-size: 16px;
  font-weight: ${props => props.active ? '600' : '400'};
  color: ${props => props.active ? '#FFFCF3' : 'rgba(255, 252, 243, 0.6)'};
  background: ${props => props.active ? 'rgba(255, 252, 243, 0.08)' : 'transparent'};
  
  &:hover {
    background: rgba(255, 252, 243, 0.08);
    color: #FFFCF3;
  }
`

const ProgressSection = styled.div`
  margin-top: auto;
  padding-top: 20px;
  border-top: 1px solid rgba(255, 252, 243, 0.1);
  
  @media (max-width: 768px) {
    display: none;
  }
`

const ProgressText = styled.div`
  font-size: 14px;
  color: rgba(255, 252, 243, 0.6);
  margin-bottom: 8px;
`

const ProgressBar = styled.div`
  width: 100%;
  height: 8px;
  background: rgba(255, 252, 243, 0.1);
  border-radius: 4px;
  overflow: hidden;
  
  &::after {
    content: '';
    display: block;
    width: ${props => props.progress}%;
    height: 100%;
    background: linear-gradient(90deg, #3B82F6 0%, #60A5FA 100%);
    border-radius: 4px;
    transition: width 0.3s ease;
  }
`

const Sidebar = ({ currentStep, totalSteps }) => {
  const navItems = [
    { id: 1, label: 'Start Quiz', active: currentStep === 1 },
    { id: 2, label: 'Basic Info', active: currentStep === 2 },
    { id: 3, label: 'Age', active: currentStep === 3 },
    { id: 4, label: 'Gender', active: currentStep === 4 },
    { id: 5, label: 'Insights', active: currentStep === 5 },
    { id: 6, label: 'Results', active: currentStep === 6 },
    { id: 7, label: 'FAQs', active: currentStep === 7 },
  ]
  
  const progress = Math.round((currentStep / totalSteps) * 100)
  
  return (
    <SidebarContainer>
      <Logo>Revoral</Logo>
      <NavList>
        {navItems.map((item) => (
          <NavItem key={item.id} active={item.active}>
            {item.label}
          </NavItem>
        ))}
      </NavList>
      <ProgressSection>
        <ProgressText>Progress: {progress}%</ProgressText>
        <ProgressBar progress={progress} />
      </ProgressSection>
    </SidebarContainer>
  )
}

export default Sidebar
