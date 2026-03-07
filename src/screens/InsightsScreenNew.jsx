import React from 'react'
import styled from 'styled-components'
import { useNavigate } from 'react-router-dom'
import { useAppContext } from '../context/AppContext'

/* ── Figma "Test Pages" – Insights screen ────────────────────────────────
   Split layout:
   LEFT panel (35%): dark navy rgb(45, 55, 72), cream quote text, star icon, Continue btn
   RIGHT panel (65%): cream #F2EFE0, chart title, descriptive text, bar chart
────────────────────────────────────────────────────────────────────────── */

const Container = styled.div`
  flex: 1; display: flex;
  background: #F2EFE0;
  overflow: hidden;

  @media (max-width: 768px) {
    flex-direction: column;
    overflow-y: auto;
  }
`

/* Dark left panel — full height on desktop, top card on mobile */
const LeftPanel = styled.div`
  width: 35.4%;
  min-width: 260px;
  max-width: 680px;
  background: rgb(45, 55, 72);
  display: flex;
  flex-direction: column;
  justify-content: flex-end;
  padding: 64px 56px;
  position: relative;

  @media (max-width: 768px) {
    width: 100%;
    max-width: 100%;
    min-width: unset;
    padding: 36px 24px 32px;
    justify-content: flex-start;
  }
`

const StarIcon = styled.div`
  width: 31px; height: 31px;
  margin-bottom: 12px;
  svg { fill: #98C4DE; }
`

const LeftQuote = styled.p`
  font-family: 'Figtree', sans-serif;
  font-size: 30px; font-weight: 500;
  color: #FFFEF5;
  letter-spacing: -1.2px;
  line-height: 1.2;
  margin-bottom: 48px;

  @media (max-width: 768px) {
    font-size: 20px;
    letter-spacing: -0.5px;
    margin-bottom: 28px;
  }
`

const ContinueBtn = styled.button`
  display: flex; align-items: center;
  height: 75px; padding: 0 0 0 32px;
  border-radius: 37.5px;
  background: #FFFEF5;
  border: none; cursor: pointer;
  font-family: 'Figtree', sans-serif;
  font-size: 24px; font-weight: 500;
  color: rgb(45, 55, 72); letter-spacing: -0.96px;
  gap: 0;
  transition: box-shadow 0.2s, transform 0.2s;
  align-self: flex-start;
  &:hover { box-shadow: 0 4px 18px rgba(0,0,0,0.18); transform: translateY(-1px); }

  @media (max-width: 480px) {
    font-size: 18px;
    height: 58px;
    padding: 0 0 0 24px;
    border-radius: 29px;
  }
`

const ArrowCircle = styled.div`
  width: 110px; height: 67px; border-radius: 33.5px;
  background: #98C4DE;
  margin-left: 16px;
  display: flex; align-items: center; justify-content: center;
  svg { stroke: #0A4A7A; stroke-width: 1.5; fill: none; }

  @media (max-width: 480px) {
    width: 72px;
    height: 50px;
    border-radius: 25px;
    margin-left: 10px;
  }
`

/* Right content area */
const RightPanel = styled.div`
  flex: 1;
  display: flex; flex-direction: column;
  padding: 64px 60px;
  overflow-y: auto;

  @media (max-width: 768px) {
    padding: 32px 24px 40px;
    overflow-y: visible;
  }
`

const ChartTitle = styled.h2`
  font-family: 'Figtree', sans-serif;
  font-size: 45px; font-weight: 500;
  color: rgb(45, 55, 72); letter-spacing: -1.8px; line-height: 1.2;
  margin-bottom: 20px;

  @media (max-width: 768px) {
    font-size: 26px;
    letter-spacing: -0.7px;
    margin-bottom: 12px;
  }
`

const ChartSubtitle = styled.p`
  font-family: 'Figtree', sans-serif;
  font-size: 24px; font-weight: 400;
  color: rgba(45,55,72,0.8);
  letter-spacing: -0.6px; line-height: 1.125;
  margin-bottom: 48px;
  max-width: 920px;

  @media (max-width: 768px) {
    font-size: 16px;
    margin-bottom: 24px;
  }
`

const ChartWrap = styled.div`
  background: white;
  border-radius: 20px;
  padding: 36px 32px 24px;
  box-shadow: 0 2px 12px rgba(0,0,0,0.06);
  flex: 1;
  min-height: 300px;

  @media (max-width: 768px) {
    padding: 24px 16px 20px;
    min-height: 220px;
    overflow-x: auto;
  }
`

const ChartBars = styled.div`
  display: flex;
  align-items: flex-end;
  height: 220px;
  gap: 12px;
  padding: 0 8px;

  @media (max-width: 768px) {
    height: 160px;
    min-width: 340px;
  }
`

const BarGroup = styled.div`
  flex: 1;
  display: flex;
  flex-direction: column;
  align-items: center;
  gap: 8px;
  height: 100%;
  justify-content: flex-end;
`

const Bar = styled.div`
  width: 100%;
  border-radius: 6px 6px 0 0;
  height: ${p => p.h}%;
  background: ${p => p.color};
  transition: height 0.5s ease;
  position: relative;
`

const BarLabel = styled.div`
  font-family: 'Figtree', sans-serif;
  font-size: 13px; color: #718096;
  white-space: nowrap;
`

const Legend = styled.div`
  display: flex; gap: 32px;
  margin-top: 20px; flex-wrap: wrap;
`

const LegendItem = styled.div`
  display: flex; align-items: center; gap: 8px;
  font-family: 'Figtree', sans-serif;
  font-size: 15px; color: rgb(45, 55, 72);
`

const LegendDot = styled.div`
  width: 14px; height: 14px; border-radius: 3px;
  background: ${p => p.color};
`

const days = ['Day 1', 'Day 2', 'Day 3', 'Day 4', 'Day 5', 'Day 6', 'Day 7']
const trad  = [80, 70, 55, 45, 50, 60, 65]
const tcc   = [80, 65, 45, 30, 20, 12, 8]

const InsightsScreenNew = () => {
  const navigate = useNavigate()
  const { updateProgress } = useAppContext()

  const handleContinue = () => {
    updateProgress(6)
    navigate('/dashboard')
  }

  return (
    <Container>
      <LeftPanel>
        <StarIcon>
          <svg viewBox="0 0 31 31" width="31" height="31">
            <polygon points="15.5,2 19.5,12 30,12 21.5,18.5 24.5,29 15.5,22.5 6.5,29 9.5,18.5 1,12 11.5,12" />
          </svg>
        </StarIcon>
        <LeftQuote>
          It's easy to quit for a day.<br />
          But staying tobacco-free needs more than willpower
        </LeftQuote>
        <ContinueBtn onClick={handleContinue}>
          Continue
          <ArrowCircle>
            <svg width="27" height="14" viewBox="0 0 27 14">
              <line x1="0" y1="7" x2="20" y2="7" />
              <polyline points="14,1 20,7 14,13" />
            </svg>
          </ArrowCircle>
        </ContinueBtn>
      </LeftPanel>

      <RightPanel>
        <ChartTitle>Insights from our Internal Clinical Research</ChartTitle>
        <ChartSubtitle>
          While traditional methods (like nicotine gums, patches, or quitting cold turkey) may reduce
          cravings briefly, they often fail to prevent relapse — especially after the initial few days.
        </ChartSubtitle>

        <ChartWrap>
          <ChartBars>
            {days.map((d, i) => (
              <BarGroup key={d}>
                <Bar h={trad[i]} color="#CBD5E0" />
                <Bar h={tcc[i]} color="#0A4A7A" />
                <BarLabel>{d}</BarLabel>
              </BarGroup>
            ))}
          </ChartBars>
          <Legend>
            <LegendItem>
              <LegendDot color="#CBD5E0" />
              Traditional methods
            </LegendItem>
            <LegendItem>
              <LegendDot color="#0A4A7A" />
              Revoral's TCC
            </LegendItem>
          </Legend>
        </ChartWrap>
      </RightPanel>
    </Container>
  )
}

export default InsightsScreenNew
