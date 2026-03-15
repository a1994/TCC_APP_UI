import React, { useState } from 'react'
import styled from 'styled-components'
import { useNavigate } from 'react-router-dom'
import { useAppContext } from '../context/AppContext'
import { calculateScore } from '../data/questionsData'

/* ── Figma-aligned Your Quit Plan Screen ──────────────────────────────────
   Personalized quit plan based on score
   Three tiers: Mild (0-10), Moderate (11-25), Severe (26+)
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

const Main = styled.div`
  flex: 1;
  display: flex;
  flex-direction: column;
  padding: 48px 8% 48px 6%;
  justify-content: flex-start;
  overflow-y: auto;

  @media (max-width: 768px) {
    padding: 32px 24px 40px;
  }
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

  svg {
    stroke: #0A4A7A;
    stroke-width: 1;
    fill: none;
  }
`

const PageTitle = styled.h1`
  font-family: 'Figtree', sans-serif;
  font-size: 45px;
  font-weight: 500;
  color: rgb(45, 55, 72);
  letter-spacing: -1.8px;
  line-height: 1.2;
  margin-bottom: 16px;
  max-width: 900px;

  @media (max-width: 768px) {
    font-size: 28px;
    letter-spacing: -0.8px;
    margin-bottom: 12px;
  }
`

const Subtitle = styled.p`
  font-family: 'Figtree', sans-serif;
  font-size: 16px;
  font-weight: 400;
  color: rgb(45, 55, 72);
  line-height: 1.6;
  margin-bottom: 40px;
  max-width: 800px;
  letter-spacing: -0.3px;

  @media (max-width: 768px) {
    font-size: 14px;
    margin-bottom: 28px;
  }
`

const TabsContainer = styled.div`
  display: flex;
  gap: 12px;
  margin-bottom: 32px;
  max-width: 600px;

  @media (max-width: 768px) {
    gap: 8px;
    margin-bottom: 24px;
  }
`

const TabBtn = styled.button`
  padding: 12px 28px;
  border-radius: 24px;
  border: ${p => p.active ? 'none' : '1px solid #D8D2B8'};
  background: ${p => p.active ? '#0A4A7A' : '#F2EFE0'};
  color: ${p => p.active ? '#FFFEF5' : 'rgb(45, 55, 72)'};
  font-family: 'Figtree', sans-serif;
  font-size: 16px;
  font-weight: 500;
  cursor: pointer;
  transition: all 0.2s ease;
  letter-spacing: -0.32px;

  &:hover {
    background: ${p => p.active ? '#083d66' : 'rgba(10, 74, 122, 0.06)'};
  }

  @media (max-width: 768px) {
    font-size: 14px;
    padding: 10px 20px;
  }
`

const PlanCard = styled.div`
  background: ${p => p.tier === 'severe' ? '#2D3F57' : p.tier === 'moderate' ? '#FFFFFF' : '#FFFFFF'};
  border: ${p => p.tier === 'severe' ? 'none' : '1px solid #E5E0CE'};
  border-radius: 24px;
  padding: 36px;
  max-width: 900px;
  position: relative;
  box-shadow: ${p => p.tier === 'severe' ? '0 8px 32px rgba(10, 74, 122, 0.16)' : '0 2px 8px rgba(0, 0, 0, 0.04)'};

  @media (max-width: 768px) {
    padding: 24px;
    border-radius: 16px;
  }
`

const RecommendedBadge = styled.div`
  position: absolute;
  top: -12px;
  left: 28px;
  background: #0A4A7A;
  color: #FFFEF5;
  padding: 6px 16px;
  border-radius: 16px;
  font-family: 'Figtree', sans-serif;
  font-size: 12px;
  font-weight: 600;
  letter-spacing: 0.2px;
  display: flex;
  align-items: center;
  gap: 6px;

  &:before {
    content: '◆';
    font-size: 10px;
  }
`

const PlanHeader = styled.div`
  margin-bottom: 32px;
  padding-bottom: 28px;
  border-bottom: 1px solid ${p => p.tier === 'severe' ? 'rgba(255, 255, 255, 0.15)' : '#E5E0CE'};
`

const PlanTitle = styled.h2`
  font-family: 'Figtree', sans-serif;
  font-size: 36px;
  font-weight: 600;
  color: ${p => p.tier === 'severe' ? '#FFFEF5' : 'rgb(45, 55, 72)'};
  letter-spacing: -0.72px;
  margin-bottom: 8px;

  @media (max-width: 768px) {
    font-size: 24px;
    letter-spacing: -0.4px;
  }
`

const TierBadge = styled.div`
  display: inline-flex;
  align-items: center;
  gap: 8px;
  font-family: 'Figtree', sans-serif;
  font-size: 14px;
  font-weight: 500;
  color: ${p => {
    if (p.tier === 'mild') return '#27AE60';
    if (p.tier === 'moderate') return '#E67E22';
    return '#C0392B';
  }};
  letter-spacing: -0.28px;

  &:before {
    content: '●';
    font-size: 18px;
  }
`

const PlanDetails = styled.div`
  display: grid;
  grid-template-columns: 1fr 1fr;
  gap: 32px;
  margin-bottom: 32px;

  @media (max-width: 768px) {
    grid-template-columns: 1fr;
    gap: 20px;
  }
`

const DetailItem = styled.div`
  display: flex;
  flex-direction: column;
  gap: 4px;
`

const DetailLabel = styled.span`
  font-family: 'Figtree', sans-serif;
  font-size: 13px;
  font-weight: 500;
  color: ${p => p.tier === 'severe' ? 'rgba(255, 255, 255, 0.65)' : 'rgba(45, 55, 72, 0.6)'};
  letter-spacing: 0.2px;
  text-transform: uppercase;
`

const DetailValue = styled.span`
  font-family: 'Figtree', sans-serif;
  font-size: 24px;
  font-weight: 600;
  color: ${p => p.tier === 'severe' ? '#FFFEF5' : 'rgb(45, 55, 72)'};
  letter-spacing: -0.48px;
`

const PriceValue = styled(DetailValue)`
  font-size: 32px;
`

const IncludedFeatures = styled.div`
  display: flex;
  flex-direction: column;
  gap: 14px;
`

const FeatureItem = styled.div`
  display: flex;
  align-items: flex-start;
  gap: 14px;
  font-family: 'Figtree', sans-serif;
  font-size: 16px;
  font-weight: 400;
  color: ${p => p.tier === 'severe' ? '#FFFEF5' : 'rgb(45, 55, 72)'};
  letter-spacing: -0.32px;
  line-height: 1.5;

  @media (max-width: 768px) {
    font-size: 14px;
    gap: 12px;
  }
`

const CheckIcon = styled.div`
  width: 24px;
  height: 24px;
  border-radius: 50%;
  background: ${p => p.tier === 'severe' ? 'rgba(152, 196, 222, 0.25)' : '#E8F3E8'};
  display: flex;
  align-items: center;
  justify-content: center;
  color: ${p => p.tier === 'severe' ? '#98C4DE' : '#27AE60'};
  font-size: 16px;
  font-weight: 700;
  flex-shrink: 0;
  margin-top: 2px;
`

const CTAButton = styled.button`
  display: inline-flex;
  align-items: center;
  gap: 8px;
  padding: 16px 40px;
  border-radius: 28px;
  background: #0A4A7A;
  border: none;
  color: #FFFEF5;
  font-family: 'Figtree', sans-serif;
  font-size: 18px;
  font-weight: 600;
  cursor: pointer;
  transition: all 0.2s ease;
  letter-spacing: -0.36px;
  margin-top: 28px;

  &:hover {
    background: #083d66;
    transform: translateY(-2px);
    box-shadow: 0 6px 20px rgba(10, 74, 122, 0.25);
  }

  @media (max-width: 768px) {
    font-size: 16px;
    padding: 14px 32px;
  }
`

const YourQuitPlanScreen = () => {
  const navigate = useNavigate()
  const { quizAnswers } = useAppContext()
  const [selectedTab, setSelectedTab] = useState('yourPlan')

  // Calculate total score from quiz answers
  const score = calculateScore(quizAnswers)

  // Determine tier based on score
  const getTier = (score) => {
    if (score <= 10) return 'mild'
    if (score <= 25) return 'moderate'
    return 'severe'
  }

  const tier = getTier(score)

  // Plan data based on tier
  const planData = {
    mild: {
      title: '1 Month Quit Plan',
      dependencyLevel: 'Mild Dependence',
      duration: '1 Month',
      price: '₹1,899',
      sessions: '4 Live Sessions',
      modules: '12 Guided Quit Modules',
      features: [
        '4 Live Sessions with Quit Coach (one every week)',
        '12 Guided Quit Modules',
        'Revoral Q-Puff® Mouthwash tester pack',
        '50 Professional Distraction Techniques',
        'Mild Affirmation Sheet',
        'Daily Tracking Reports',
        '1-Month Custom Lifestyle & Diet Plan',
        'Exercise & NFT Video Toolkit'
      ]
    },
    moderate: {
      title: '2 Months Quit Plan',
      dependencyLevel: 'Moderate Dependence',
      duration: '2 Months',
      price: '₹2,499',
      sessions: '8 Live Sessions',
      modules: '24 Guided Quit Modules',
      features: [
        '8 Live Sessions with Quit Coach (one every week)',
        '24 Guided Quit Modules',
        'Revoral Q-Puff® Mouthwash',
        '100+ Distraction Strategies',
        'Moderate Affirmation Sheet',
        'Daily Tracking Reports',
        '2-Month Custom Lifestyle & Diet Plan',
        'Exercise & NFT Library'
      ]
    },
    severe: {
      title: '3 Months Quit Plan',
      dependencyLevel: 'Severe Dependence',
      duration: '3 Months',
      price: '₹3,499',
      sessions: '12 Live Sessions',
      modules: '36 Intensive Quit Modules',
      features: [
        '12 Live Sessions with Quit Coach (one every week)',
        '36 Intensive Quit Modules',
        'Revoral Q-Puff® Mouthwash',
        '150+ Distraction & Habit Rewiring Tools',
        'Advanced Affirmation & Mindset Sheets',
        'Daily Reports + Weekly Reviews',
        '3-Month Lifestyle, Diet & Oral Detox Plan',
        'Full Access to All Exercise + NFT Videos'
      ]
    }
  }

  const plan = planData[tier]
  const isRecommended = tier === 'severe'

  return (
    <Container>
      <Sidebar>
        <Logo>Revoral</Logo>
      </Sidebar>

      <Main>
        <TopNav>
          <NavBtn onClick={() => navigate('/dashboard')}>
            <svg width="24" height="24" viewBox="0 0 24 24">
              <path d="M15 18l-6-6 6-6" strokeLinecap="round" strokeLinejoin="round"/>
            </svg>
            Back
          </NavBtn>
        </TopNav>

        <PageTitle>Your Quit Plan</PageTitle>
        <Subtitle>
          You show signs of {tier === 'mild' ? 'mild' : tier === 'moderate' ? 'moderate' : 'strong physical, emotional, and habitual'} tobacco dependence. 
          {tier === 'mild' ? ' A brief intervention with professional support can help you quit successfully.' : 
           tier === 'moderate' ? ' A structured approach with professional coaching is essential to break the habit.' :
           ' A long-term, structured approach is essential to break the cycle, reduce health risks, and avoid relapse.'}
        </Subtitle>

        <TabsContainer>
          <TabBtn 
            active={selectedTab === 'yourPlan'}
            onClick={() => setSelectedTab('yourPlan')}
          >
            Your Quit Plan
          </TabBtn>
          <TabBtn 
            active={selectedTab === 'roadmap'}
            onClick={() => setSelectedTab('roadmap')}
          >
            Progress Roadmap
          </TabBtn>
        </TabsContainer>

        {selectedTab === 'yourPlan' && (
          <PlanCard tier={tier}>
            {isRecommended && <RecommendedBadge>Recommended</RecommendedBadge>}
            
            <PlanHeader tier={tier}>
              <PlanTitle tier={tier}>{plan.title}</PlanTitle>
              <TierBadge tier={tier}>{plan.dependencyLevel}</TierBadge>
            </PlanHeader>

            <PlanDetails>
              <DetailItem>
                <DetailLabel tier={tier}>Plan Duration</DetailLabel>
                <DetailValue tier={tier}>{plan.duration}</DetailValue>
              </DetailItem>
              <DetailItem>
                <DetailLabel tier={tier}>Investment</DetailLabel>
                <PriceValue tier={tier}>{plan.price}</PriceValue>
              </DetailItem>
            </PlanDetails>

            <IncludedFeatures>
              {plan.features.map((feature, index) => (
                <FeatureItem key={index} tier={tier}>
                  <CheckIcon tier={tier}>✓</CheckIcon>
                  {feature}
                </FeatureItem>
              ))}
            </IncludedFeatures>

            <CTAButton onClick={() => window.location.href = '/checkout'}>
              Get Started
              <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor">
                <path d="M9 18l6-6-6-6" strokeLinecap="round" strokeLinejoin="round" strokeWidth="2"/>
              </svg>
            </CTAButton>
          </PlanCard>
        )}
      </Main>
    </Container>
  )
}

export default YourQuitPlanScreen
