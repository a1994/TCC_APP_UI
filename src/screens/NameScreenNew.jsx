import React, { useState } from 'react'
import styled from 'styled-components'
import { useNavigate } from 'react-router-dom'
import { useAppContext } from '../context/AppContext'

/* ── Figma "Test Pages" – Name screen ────────────────────────────────────
   Layout: cream bg + dark-navy left panel (organic shape) + main content
   Progress bar: thin 8px bar, cream track, dark-blue fill
   Input: pill-shaped cream field with arrow button inside (right)
   Nav: "← Previous" / "Next →" text links
────────────────────────────────────────────────────────────────────────── */

const Container = styled.div`
  flex: 1;
  display: flex;
  background: #F2EFE0;
  position: relative;
  overflow: hidden;
`

/* Organic left-panel shape */
const Sidebar = styled.div`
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

/* ── Main content area ── */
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

const ProgressTrack = styled.div`
  height: 8px;
  background: #EAE7D6;
  border-radius: 41px;
  width: 100%;
  max-width: 1174px;
  margin-bottom: 28px;
  overflow: hidden;
  border: 1px solid #DFD9C3;
`

const ProgressFill = styled.div`
  height: 100%;
  width: ${props => props.pct}%;
  background: #0A4A7A;
  border-radius: 41px;
  transition: width 0.4s ease;
`

const TopNav = styled.div`
  display: flex;
  justify-content: space-between;
  align-items: center;
  margin-bottom: 44px;
  max-width: 1174px;

  @media (max-width: 768px) {
    margin-bottom: 28px;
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
`

const Question = styled.h2`
  font-family: 'Figtree', sans-serif;
  font-size: 45px;
  font-weight: 500;
  color: rgb(45, 55, 72);
  line-height: 1.2;
  letter-spacing: -1.8px;
  margin-bottom: 36px;
  max-width: 800px;

  @media (max-width: 768px) {
    font-size: 28px;
    letter-spacing: -0.8px;
    margin-bottom: 24px;
  }
`

/* Pill-shaped input row */
const InputRow = styled.div`
  display: flex;
  align-items: center;
  height: 75px;
  background: #F2EFE0;
  border: 1px solid #D8D2B8;
  border-radius: 37.5px;
  padding: 0 4px 0 36px;
  max-width: 673px;
  gap: 8px;
  transition: border-color 0.2s;

  &:focus-within {
    border-color: #0A4A7A;
  }

  @media (max-width: 480px) {
    height: 62px;
    border-radius: 31px;
    padding: 0 4px 0 24px;
  }
`

const Input = styled.input`
  flex: 1;
  background: transparent;
  border: none;
  outline: none;
  font-family: 'Figtree', sans-serif;
  font-size: 28px;
  font-weight: 500;
  color: rgb(45, 55, 72);
  letter-spacing: -1.12px;

  &::placeholder {
    color: rgba(45, 55, 72, 0.38);
  }

  @media (max-width: 480px) {
    font-size: 20px;
    letter-spacing: -0.5px;
  }
`

const ArrowBtn = styled.button`
  width: 94px;
  height: 67px;
  border-radius: 33.5px;
  background: #0A4A7A;
  border: none;
  cursor: pointer;
  display: flex;
  align-items: center;
  justify-content: center;
  flex-shrink: 0;
  transition: background 0.2s;

  &:hover { background: #083d66; }
  &:disabled { background: #BEC8D0; cursor: not-allowed; }

  svg {
    stroke: #F2EFE0;
    stroke-width: 1.5;
    fill: none;
  }

  @media (max-width: 480px) {
    width: 56px;
    height: 54px;
    border-radius: 27px;
  }
`

const NameScreenNew = () => {
  const navigate = useNavigate()
  const { userData, updateUserData, updateProgress } = useAppContext()
  const [name, setName] = useState(userData.name || '')

  const steps = [
    { num: 1, label: 'Step 1', sub: 'About You' },
    { num: 2, label: 'Step 2', sub: 'Your Tobacco Story' },
    { num: 3, label: 'Step 3', sub: 'Your Quit Triggers' },
    { num: 4, label: 'Step 4', sub: 'Health Check' },
    { num: 5, label: 'Final Step', sub: 'Ready to Quit?' },
  ]

  const handleContinue = () => {
    if (name.trim()) {
      updateUserData('name', name)
      updateProgress(3)
      navigate('/phone')
    }
  }

  const handleKeyPress = (e) => {
    if (e.key === 'Enter' && name.trim()) {
      handleContinue()
    }
  }

  return (
    <Container>
      <Sidebar>
        <Logo>Revoral</Logo>
        <StepList>
          {steps.map((s) => (
            <StepItem key={s.num}>
              <StepCircle active={s.num === 1}>{s.num}</StepCircle>
              <StepCard active={s.num === 1}>
                <StepLabel active={s.num === 1}>{s.label}</StepLabel>
                <StepName active={s.num === 1}>{s.sub}</StepName>
              </StepCard>
            </StepItem>
          ))}
        </StepList>
      </Sidebar>

      <Main>
        <ProgressTrack>
          <ProgressFill pct={5} />
        </ProgressTrack>

        <TopNav>
          <NavBtn hidden onClick={() => navigate('/')}>
            <svg width="22" height="13" viewBox="0 0 22 13">
              <line x1="21.5" y1="6.5" x2="1.5" y2="6.5" />
              <polyline points="7.5,1 1.5,6.5 7.5,12" />
            </svg>
            Previous
          </NavBtn>
          <NavBtn onClick={handleContinue}>
            Next
            <svg width="22" height="13" viewBox="0 0 22 13">
              <line x1="0.5" y1="6.5" x2="20.5" y2="6.5" />
              <polyline points="14.5,1 20.5,6.5 14.5,12" />
            </svg>
          </NavBtn>
        </TopNav>

        <Question>
          Before we start,<br />can we get your name?
        </Question>

        <InputRow>
          <Input
            type="text"
            placeholder="your name here..."
            value={name}
            onChange={(e) => setName(e.target.value)}
            onKeyPress={handleKeyPress}
            autoFocus
          />
          <ArrowBtn
            disabled={!name.trim()}
            onClick={handleContinue}
          >
            <svg width="27" height="14" viewBox="0 0 27 14">
              <line x1="0" y1="7" x2="20" y2="7" />
              <polyline points="14,1 20,7 14,13" />
            </svg>
          </ArrowBtn>
        </InputRow>
      </Main>
    </Container>
  )
}

export default NameScreenNew
