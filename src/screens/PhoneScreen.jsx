import React, { useState } from 'react'
import styled from 'styled-components'
import { useNavigate } from 'react-router-dom'
import { useAppContext } from '../context/AppContext'
import Sidebar from '../components/Sidebar'

/* ── Figma-aligned Phone Screen ──────────────────────────────────────────
   Layout: cream bg + dark-navy left sidebar + main content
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

const PhoneScreen = () => {
  const navigate = useNavigate()
  const { userData, updateUserData } = useAppContext()
  const [phone, setPhone] = useState(userData.phone || '')

  const handlePhoneChange = (e) => {
    const value = e.target.value.replace(/\D/g, '')
    if (value.length <= 10) {
      setPhone(value)
    }
  }

  const handleContinue = () => {
    if (phone.length === 10) {
      updateUserData({ phone })
      navigate('/age')
    }
  }

  const handleBack = () => {
    navigate('/name')
  }

  const progress = 30 // 3 of 10 steps

  return (
    <Container>
      <Sidebar currentStep={1} />
      
      <Main>
        <ProgressTrack>
          <ProgressFill pct={progress} />
        </ProgressTrack>

        <TopNav>
          <NavBtn onClick={handleBack}>
            <svg width="24" height="24" viewBox="0 0 24 24">
              <path d="M15 18l-6-6 6-6" strokeLinecap="round" strokeLinejoin="round"/>
            </svg>
            Previous
          </NavBtn>
          <NavBtn hidden>
            Next
            <svg width="24" height="24" viewBox="0 0 24 24">
              <path d="M9 18l6-6-6-6" strokeLinecap="round" strokeLinejoin="round"/>
            </svg>
          </NavBtn>
        </TopNav>

        <Question>What's your phone number?</Question>

        <InputRow>
          <Input
            type="tel"
            value={phone}
            onChange={handlePhoneChange}
            placeholder="Enter 10 digit number"
            maxLength={10}
          />
          <ArrowBtn 
            onClick={handleContinue}
            disabled={phone.length !== 10}
          >
            <svg width="24" height="24" viewBox="0 0 24 24">
              <path d="M5 12h14M12 5l7 7-7 7" strokeLinecap="round" strokeLinejoin="round"/>
            </svg>
          </ArrowBtn>
        </InputRow>
      </Main>
    </Container>
  )
}

export default PhoneScreen
