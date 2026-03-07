import React from 'react'
import styled from 'styled-components'
import { useNavigate } from 'react-router-dom'
import { useAppContext } from '../context/AppContext'

/* ── Figma "Test Pages" – Welcome screen ──────────────────────────────────
   Background: organic dark-navy shape on cream #F2EFE0 base
   Title: Figtree Medium 45px, color #FFFEF5 on dark side
   Buttons: pill-shaped "Get Started" (cream fill) + "Resume" (outlined)
────────────────────────────────────────────────────────────────────────── */

const Container = styled.div`
  width: 100%;
  height: 100%;
  display: flex;
  align-items: center;
  justify-content: center;
  background: #F2EFE0;
  position: relative;
  overflow: hidden;
`

/* Organic dark blob – mimics the Figma left-side navy shape */
const BgShape = styled.div`
  position: absolute;
  inset: 0;
  background: rgb(45, 55, 72);
  clip-path: ellipse(68% 110% at 30% 50%);
  z-index: 0;

  @media (max-width: 768px) {
    clip-path: ellipse(120% 55% at 50% 0%);
  }
`

const Content = styled.div`
  text-align: center;
  z-index: 1;
  max-width: 860px;
  padding: 60px 40px;

  @media (max-width: 768px) {
    padding: 48px 24px 40px;
  }
`

const Title = styled.h1`
  font-family: 'Figtree', sans-serif;
  font-size: 45px;
  font-weight: 500;
  color: #FFFEF5;
  margin-bottom: 18px;
  line-height: 1.18;
  letter-spacing: -1.8px;

  @media (max-width: 768px) {
    font-size: 28px;
    letter-spacing: -0.8px;
  }
`

const Subtitle = styled.p`
  font-family: 'Figtree', sans-serif;
  font-size: 24px;
  font-weight: 400;
  color: rgba(255, 254, 245, 0.6);
  margin-bottom: 56px;
  letter-spacing: -0.6px;

  @media (max-width: 768px) {
    font-size: 16px;
  }
`

const ButtonGroup = styled.div`
  display: flex;
  gap: 20px;
  justify-content: center;
  align-items: center;

  @media (max-width: 640px) {
    flex-direction: column;
  }
`

const GetStartedButton = styled.button`
  display: flex;
  align-items: center;
  gap: 0;
  padding: 0 0 0 32px;
  height: 75px;
  border-radius: 37.5px;
  background: #F2EFE0;
  color: rgb(45, 55, 72);
  font-family: 'Figtree', sans-serif;
  font-size: 26px;
  font-weight: 500;
  letter-spacing: -0.26px;
  cursor: pointer;
  transition: all 0.25s ease;
  overflow: hidden;
  border: none;
  box-shadow: 0 4px 20px rgba(0,0,0,0.15);

  &:hover {
    box-shadow: 0 6px 28px rgba(0,0,0,0.22);
    transform: translateY(-2px);
  }

  @media (max-width: 480px) {
    font-size: 20px;
    height: 58px;
    padding-left: 24px;
    border-radius: 29px;
  }
`

const ArrowPill = styled.div`
  width: 94px;
  height: 67px;
  margin-left: 16px;
  background: rgb(45, 55, 72);
  border-radius: 33.5px;
  display: flex;
  align-items: center;
  justify-content: center;
  flex-shrink: 0;

  svg {
    width: 27px;
    height: 14px;
    stroke: #F2EFE0;
    stroke-width: 1.5;
    fill: none;
  }

  @media (max-width: 480px) {
    width: 68px;
    height: 50px;
    border-radius: 25px;
    margin-left: 12px;
  }
`

const ResumeButton = styled.button`
  display: flex;
  align-items: center;
  justify-content: center;
  height: 75px;
  padding: 0 44px;
  border-radius: 37.5px;
  background: transparent;
  color: #F2EFE0;
  font-family: 'Figtree', sans-serif;
  font-size: 26px;
  font-weight: 500;
  letter-spacing: -0.26px;
  border: 2px solid #F2EFE0;
  cursor: pointer;
  transition: all 0.25s ease;

  &:hover {
    background: rgba(242, 239, 224, 0.12);
  }

  @media (max-width: 480px) {
    font-size: 20px;
    height: 58px;
    padding: 0 28px;
    border-radius: 29px;
  }
`

const WelcomeNew = () => {
  const navigate = useNavigate()
  const { updateProgress } = useAppContext()

  const handleGetStarted = () => {
    updateProgress(1)
    navigate('/name')
  }

  return (
    <Container>
      <BgShape />
      <Content>
        <Title>
          Before we dive into your tobacco journey,<br />
          let's get to know you a little better...
        </Title>
        <Subtitle>just the basics, nothing too personal.</Subtitle>
        <ButtonGroup>
          <GetStartedButton onClick={handleGetStarted}>
            Get Started
            <ArrowPill>
              <svg viewBox="0 0 27 14">
                <line x1="0" y1="7" x2="20" y2="7" />
                <polyline points="14,1 20,7 14,13" />
              </svg>
            </ArrowPill>
          </GetStartedButton>
          <ResumeButton>Resume</ResumeButton>
        </ButtonGroup>
      </Content>
    </Container>
  )
}

export default WelcomeNew
