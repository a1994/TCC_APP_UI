import React, { useState } from 'react'
import styled from 'styled-components'
import { useNavigate } from 'react-router-dom'
import { useAppContext } from '../context/AppContext'

/* ── Figma "Test Pages" – Age screen ─────────────────────────────────────
   Progress bar: ~11% (127px of 1174px)
   "How old are you?" 45px Figtree Medium
   Age shown in large display; +/− stepper buttons
   "Next" button: cream pill with blue arrow-circle inside
────────────────────────────────────────────────────────────────────────── */

const Container = styled.div`
  flex: 1;
  display: flex;
  background: #F2EFE0;
  position: relative;
  overflow: hidden;
`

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

  @media (max-width: 768px) { display: none; }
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
  /* connector line between circles */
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
  position: relative;
  z-index: 1;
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
  background: #EDE9D5;
  border-radius: 41px;
  max-width: 1174px;
  margin-bottom: 28px;
  border: 1px solid #DFD9C3;
  overflow: hidden;
`

const ProgressFill = styled.div`
  height: 100%;
  width: ${p => p.pct}%;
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
  display: flex; align-items: center; gap: 8px;
  font-family: 'Figtree', sans-serif;
  font-size: 18px; font-weight: 500;
  color: rgb(45, 55, 72); background: none; border: none; cursor: pointer;
  letter-spacing: -0.54px;
  svg { stroke: #0A4A7A; stroke-width: 1; fill: none; }
`

const Question = styled.h2`
  font-family: 'Figtree', sans-serif;
  font-size: 45px; font-weight: 500;
  color: rgb(45, 55, 72);
  letter-spacing: -1.8px; line-height: 1.2;
  margin-bottom: 40px;

  @media (max-width: 768px) {
    font-size: 28px;
    letter-spacing: -0.8px;
    margin-bottom: 24px;
  }
`

const AgeDisplay = styled.div`
  font-family: 'Figtree', sans-serif;
  font-size: 80px;
  font-weight: 500;
  color: rgb(45, 55, 72);
  letter-spacing: -3px;
  margin-bottom: 32px;

  @media (max-width: 768px) {
    font-size: 56px;
    letter-spacing: -2px;
    margin-bottom: 20px;
  }
`

/* Slider wrapper */
const SliderWrapper = styled.div`
  position: relative;
  max-width: 700px;
  margin-bottom: 44px;
  height: 44px;
  display: flex;
  align-items: center;

  @media (max-width: 768px) {
    max-width: 100%;
    margin-bottom: 36px;
  }
`

const RangeInput = styled.input`
  -webkit-appearance: none;
  appearance: none;
  width: 100%;
  height: 4px;
  border-radius: 2px;
  background: linear-gradient(
    to right,
    #0A4A7A 0%,
    #0A4A7A ${p => p.pct}%,
    #DDD8C4 ${p => p.pct}%,
    #DDD8C4 100%
  );
  outline: none;
  cursor: pointer;

  &::-webkit-slider-thumb {
    -webkit-appearance: none;
    appearance: none;
    width: 44px;
    height: 44px;
    border-radius: 50%;
    background: #0A4A7A;
    cursor: grab;
    box-shadow: 0 2px 8px rgba(10,74,122,0.35);
    border: none;
  }

  &::-moz-range-thumb {
    width: 44px;
    height: 44px;
    border-radius: 50%;
    background: #0A4A7A;
    cursor: grab;
    border: none;
    box-shadow: 0 2px 8px rgba(10,74,122,0.35);
  }
`

/* Number label centered exactly on the thumb.
   calc corrects for the thumb radius (22px) so the label
   stays perfectly on the circle at both extremes. */
const ThumbLabel = styled.div`
  position: absolute;
  left: calc(${p => p.pct}% - ${p => (p.pct / 100) * 44 - 22}px);
  top: 50%;
  transform: translateY(-50%);
  width: 44px;
  height: 44px;
  border-radius: 50%;
  display: flex;
  align-items: center;
  justify-content: center;
  pointer-events: none;
  z-index: 2;
  background: #0A4A7A;
  box-shadow: 0 2px 8px rgba(10,74,122,0.35);
  font-family: 'Figtree', sans-serif;
  font-size: 16px;
  font-weight: 600;
  color: #FFFEF5;
  line-height: 1;
  text-align: center;
`

const NextBtn = styled.button`
  display: inline-flex; align-items: center;
  width: fit-content;
  height: 75px; padding: 0 4px 0 32px;
  border-radius: 37.5px;
  background: #0A4A7A;
  border: none;
  cursor: pointer;
  font-family: 'Figtree', sans-serif;
  font-size: 24px; font-weight: 500;
  color: #FBFAF2;
  letter-spacing: -0.96px;
  gap: 0;
  transition: opacity 0.2s, transform 0.2s;
  &:hover { opacity: 0.9; transform: translateY(-1px); }

  @media (max-width: 480px) {
    font-size: 18px;
    height: 58px;
    padding: 0 4px 0 24px;
    border-radius: 29px;
  }
`

const ArrowCircle = styled.div`
  width: 110px; height: 67px;
  border-radius: 33.5px;
  background: #98C4DE;
  margin-left: 16px;
  display: flex; align-items: center; justify-content: center;
  flex-shrink: 0;
  svg { stroke: #0A4A7A; stroke-width: 1.5; fill: none; }

  @media (max-width: 480px) {
    width: 72px;
    height: 50px;
    border-radius: 25px;
    margin-left: 10px;
  }
`

const MIN_AGE = 18
const MAX_AGE = 100

const AgeScreenNew = () => {
  const navigate = useNavigate()
  const { userData, updateUserData, updateProgress } = useAppContext()
  const [age, setAge] = useState(Number(userData.age) || 28)

  const steps = [
    { num: 1, label: 'Step 1', sub: 'About You' },
    { num: 2, label: 'Step 2', sub: 'Your Tobacco Story' },
    { num: 3, label: 'Step 3', sub: 'Your Quit Triggers' },
    { num: 4, label: 'Step 4', sub: 'Health Check' },
    { num: 5, label: 'Final Step', sub: 'Ready to Quit?' },
  ]

  const handleContinue = () => {
    updateUserData('age', age)
    updateProgress(4)
    navigate('/gender')
  }

  const agePct = ((age - MIN_AGE) / (MAX_AGE - MIN_AGE)) * 100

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
          <ProgressFill pct={11} />
        </ProgressTrack>

        <TopNav>
          <NavBtn onClick={() => navigate('/name')}>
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

        <Question>How old are you?</Question>

        <AgeDisplay>{age}</AgeDisplay>

        <SliderWrapper>
          <RangeInput
            type="range"
            min={MIN_AGE}
            max={MAX_AGE}
            value={age}
            pct={agePct}
            onChange={e => setAge(Number(e.target.value))}
          />
        </SliderWrapper>

        <NextBtn onClick={handleContinue}>
          Next
          <ArrowCircle>
            <svg width="27" height="14" viewBox="0 0 27 14">
              <line x1="0" y1="7" x2="20" y2="7" />
              <polyline points="14,1 20,7 14,13" />
            </svg>
          </ArrowCircle>
        </NextBtn>
      </Main>
    </Container>
  )
}

export default AgeScreenNew
