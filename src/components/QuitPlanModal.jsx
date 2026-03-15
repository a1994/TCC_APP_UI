import React from 'react'
import styled from 'styled-components'
import { calculateScore, getScoreInterpretation } from '../data/questionsData'

const ModalOverlay = styled.div`
  display: ${p => p.show ? 'block' : 'none'};
  position: fixed;
  top: 0;
  left: 0;
  right: 0;
  bottom: 0;
  background: rgba(0, 0, 0, 0.5);
  z-index: 999;
`

const ModalContent = styled.div`
  position: fixed;
  top: 50%;
  left: 50%;
  transform: translate(-50%, -50%);
  background: white;
  border-radius: 24px;
  max-width: 900px;
  width: 90%;
  max-height: 90vh;
  overflow-y: auto;
  z-index: 1000;
  box-shadow: 0 20px 60px rgba(0, 0, 0, 0.3);
`

const Header = styled.div`
  display: flex;
  justify-content: space-between;
  align-items: center;
  padding: 28px 36px;
  border-bottom: 1px solid #E5E0CE;
`

const HeaderTitle = styled.h2`
  font-family: 'Figtree', sans-serif;
  font-size: 28px;
  font-weight: 600;
  color: rgb(45, 55, 72);
  margin: 0;
  letter-spacing: -0.56px;
`

const CloseBtn = styled.button`
  background: none;
  border: none;
  font-size: 28px;
  cursor: pointer;
  color: rgb(45, 55, 72);
  padding: 0;
  width: 32px;
  height: 32px;
  display: flex;
  align-items: center;
  justify-content: center;

  &:hover {
    background: #F2EFE0;
    border-radius: 8px;
  }
`

const Body = styled.div`
  padding: 36px;
`

const Subtitle = styled.p`
  font-family: 'Figtree', sans-serif;
  font-size: 16px;
  font-weight: 400;
  color: rgb(45, 55, 72);
  line-height: 1.6;
  margin-bottom: 32px;
  letter-spacing: -0.3px;
`

const PlanCard = styled.div`
  background: ${p => p.tier === 'severe' ? '#2D3F57' : '#FFFFFF'};
  border: ${p => p.tier === 'severe' ? 'none' : '1px solid #E5E0CE'};
  border-radius: 20px;
  padding: 32px;
  position: relative;
  box-shadow: ${p => p.tier === 'severe' ? '0 8px 32px rgba(10, 74, 122, 0.16)' : 'none'};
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
  margin-bottom: 28px;
  padding-bottom: 24px;
  border-bottom: 1px solid ${p => p.tier === 'severe' ? 'rgba(255, 255, 255, 0.15)' : '#E5E0CE'};
`

const PlanTitle = styled.h3`
  font-family: 'Figtree', sans-serif;
  font-size: 32px;
  font-weight: 600;
  color: ${p => p.tier === 'severe' ? '#FFFEF5' : 'rgb(45, 55, 72)'};
  letter-spacing: -0.64px;
  margin: 0 0 8px 0;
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
  margin-bottom: 28px;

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
`

const QuitPlanModal = ({ show, onClose, quizAnswers }) => {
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
    <>
      <ModalOverlay show={show} onClick={onClose} />
      <ModalContent>
        <Header>
          <HeaderTitle>Your Quit Plan</HeaderTitle>
          <CloseBtn onClick={onClose}>×</CloseBtn>
        </Header>

        <Body>
          <Subtitle>
            You show signs of {tier === 'mild' ? 'mild' : tier === 'moderate' ? 'moderate' : 'strong physical, emotional, and habitual'} tobacco dependence.
            {tier === 'mild' ? ' A brief intervention with professional support can help you quit successfully.' :
             tier === 'moderate' ? ' A structured approach with professional coaching is essential to break the habit.' :
             ' A long-term, structured approach is essential to break the cycle, reduce health risks, and avoid relapse.'}
          </Subtitle>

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
        </Body>
      </ModalContent>
    </>
  )
}

export default QuitPlanModal
