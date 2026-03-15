import React from 'react'
import styled from 'styled-components'
import Sidebar from './Sidebar'

/* ── Figma-aligned Section Title Screen ──────────────────────────────────
   Layout: cream bg + dark-navy left sidebar + centered content
   Navigation: "← Previous" / "Continue →" buttons
────────────────────────────────────────────────────────────────────────── */

const Container = styled.div`
  flex: 1;
  display: flex;
  background: #F2EFE0;
  position: relative;
  overflow: hidden;
`

const Main = styled.div`
  flex: 1;
  display: flex;
  flex-direction: column;
  padding: 0 8% 0 6%;
  justify-content: center;
  overflow-y: auto;

  @media (max-width: 768px) {
    padding: 32px 24px 40px;
    justify-content: flex-start;
  }
`

const TopNav = styled.div`
  display: flex;
  justify-content: space-between;
  align-items: center;
  margin-bottom: 60px;
  max-width: 1174px;

  @media (max-width: 768px) {
    margin-bottom: 40px;
  }
`

const NavBtn = styled.button`
  display: flex;
  align-items: center;
  gap: 8px;
  font-family: 'Figtree', sans-serif;
  font-size: 18px;
  font-weight: 500;
  color: rgb(45, 55, 72);
  background: none;
  border: none;
  cursor: pointer;
  letter-spacing: -0.54px;
  opacity: ${props => props.hidden ? 0 : 1};
  pointer-events: ${props => props.hidden ? 'none' : 'auto'};

  svg {
    stroke: #0A4A7A;
    stroke-width: 1;
    fill: none;
  }

  &:disabled {
    opacity: 0.4;
    cursor: not-allowed;
  }
`

const ContentWrapper = styled.div`
  max-width: 900px;
`

const SectionNumber = styled.div`
  font-family: 'Figtree', sans-serif;
  font-size: 16px;
  font-weight: 500;
  color: #0A4A7A;
  margin-bottom: 12px;
  letter-spacing: 0.8px;
  text-transform: uppercase;
`

const SectionTitle = styled.h1`
  font-family: 'Figtree', sans-serif;
  font-size: 52px;
  font-weight: 600;
  color: rgb(45, 55, 72);
  margin-bottom: 24px;
  letter-spacing: -2px;
  line-height: 1.1;

  @media (max-width: 768px) {
    font-size: 36px;
    letter-spacing: -1.2px;
  }
`

const SectionDescription = styled.p`
  font-family: 'Figtree', sans-serif;
  font-size: 20px;
  font-weight: 400;
  color: rgba(45, 55, 72, 0.75);
  line-height: 1.6;
  margin-bottom: 48px;
  letter-spacing: -0.4px;

  @media (max-width: 768px) {
    font-size: 18px;
    margin-bottom: 32px;
  }
`

const ContinueButton = styled.button`
  width: 220px;
  height: 64px;
  border-radius: 32px;
  border: none;
  background: #0A4A7A;
  color: #FFFEF5;
  font-family: 'Figtree', sans-serif;
  font-size: 18px;
  font-weight: 600;
  cursor: pointer;
  transition: all 0.2s ease;
  letter-spacing: -0.36px;
  margin: 0 auto;
  display: block;

  &:hover {
    background: #083d66;
    transform: translateY(-2px);
    box-shadow: 0 6px 20px rgba(10, 74, 122, 0.25);
  }

  &:active {
    transform: translateY(0);
  }

  @media (max-width: 768px) {
    width: 180px;
    height: 56px;
    font-size: 16px;
  }
`

const SectionTitleScreen = ({
  sectionNumber,
  title,
  description,
  onContinue,
  onBack,
  sidebarStep = 2
}) => {
  return (
    <Container>
      <Sidebar currentStep={sidebarStep} />
      
      <Main>
        <TopNav>
          <NavBtn onClick={onBack}>
            <svg width="24" height="24" viewBox="0 0 24 24">
              <path d="M15 18l-6-6 6-6" strokeLinecap="round" strokeLinejoin="round"/>
            </svg>
            Previous
          </NavBtn>
          <NavBtn hidden />
        </TopNav>

        <ContentWrapper>
          <SectionNumber>Section {sectionNumber}</SectionNumber>
          <SectionTitle>{title}</SectionTitle>
          {description && <SectionDescription>{description}</SectionDescription>}
          <ContinueButton onClick={onContinue}>Continue</ContinueButton>
        </ContentWrapper>
      </Main>
    </Container>
  )
}

export default SectionTitleScreen
