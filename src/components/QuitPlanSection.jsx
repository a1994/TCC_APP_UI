import React from 'react'
import styled from 'styled-components'
import { calculateScore } from '../data/questionsData'

const QuitPlanSectionWrapper = styled.div`
  margin-top: 32px;
  background: transparent;
  border-radius: 0;
  padding: 0;
  box-shadow: none;
`

const SectionHeader = styled.div`
  display: flex;
  align-items: center;
  gap: 12px;
  margin-bottom: 24px;
  cursor: pointer;
  padding: 16px 0;
  border-bottom: 1px solid #E5E0CE;

  &:hover {
    opacity: 0.8;
  }
`

const SectionTitle = styled.h3`
  font-family: 'Figtree', sans-serif;
  font-size: 18px;
  font-weight: 600;
  color: rgb(45, 55, 72);
  margin: 0;
  letter-spacing: -0.36px;
`

const ToggleIcon = styled.div`
  width: 24px;
  height: 24px;
  display: flex;
  align-items: center;
  justify-content: center;
  font-size: 20px;
  transition: transform 0.3s ease;
  transform: ${p => p.expanded ? 'rotate(180deg)' : 'rotate(0deg)'};
  color: rgb(45, 55, 72);
`

const PlanContent = styled.div`
  display: ${p => p.show ? 'block' : 'none'};
`

const Subtitle = styled.p`
  font-family: 'Figtree', sans-serif;
  font-size: 14px;
  font-weight: 400;
  color: rgba(45, 55, 72, 0.75);
  line-height: 1.6;
  margin-bottom: 28px;
  letter-spacing: -0.28px;
`

const PlanCard = styled.div`
  background: #3A4A62;
  border: none;
  border-radius: 20px;
  padding: 32px;
  position: relative;
  box-shadow: 0 8px 32px rgba(10, 74, 122, 0.16);
`

const RecommendedBadge = styled.div`
  position: absolute;
  top: -12px;
  left: 28px;
  background: #0A4A7A;
  color: #FFFEF5;
  padding: 6px 14px;
  border-radius: 14px;
  font-family: 'Figtree', sans-serif;
  font-size: 11px;
  font-weight: 600;
  letter-spacing: 0.2px;
  display: flex;
  align-items: center;
  gap: 6px;

  &:before {
    content: '◆';
    font-size: 9px;
  }
`

const PlanHeader = styled.div`
  margin-bottom: 24px;
  padding-bottom: 24px;
  border-bottom: 1px solid rgba(255, 255, 255, 0.15);
`

const PlanTitle = styled.h2`
  font-family: 'Figtree', sans-serif;
  font-size: 28px;
  font-weight: 600;
  color: #FFFEF5;
  letter-spacing: -0.56px;
  margin: 0 0 8px 0;
`

const TierBadge = styled.div`
  display: inline-flex;
  align-items: center;
  gap: 8px;
  font-family: 'Figtree', sans-serif;
  font-size: 13px;
  font-weight: 500;
  color: #E67E22;
  letter-spacing: -0.26px;

  &:before {
    content: '●';
    font-size: 16px;
  }
`

const PlanDetails = styled.div`
  display: grid;
  grid-template-columns: 1fr 1fr;
  gap: 28px;
  margin-bottom: 28px;

  @media (max-width: 768px) {
    grid-template-columns: 1fr;
    gap: 18px;
  }
`

const DetailItem = styled.div`
  display: flex;
  flex-direction: column;
  gap: 6px;
`

const DetailLabel = styled.span`
  font-family: 'Figtree', sans-serif;
  font-size: 11px;
  font-weight: 600;
  color: rgba(255, 255, 255, 0.6);
  letter-spacing: 0.3px;
  text-transform: uppercase;
`

const DetailValue = styled.span`
  font-family: 'Figtree', sans-serif;
  font-size: 24px;
  font-weight: 600;
  color: #FFFEF5;
  letter-spacing: -0.48px;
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
  font-size: 15px;
  font-weight: 400;
  color: #FFFEF5;
  letter-spacing: -0.3px;
  line-height: 1.5;
`

const CheckIcon = styled.div`
  width: 20px;
  height: 20px;
  border-radius: 50%;
  background: rgba(152, 196, 222, 0.25);
  display: flex;
  align-items: center;
  justify-content: center;
  color: #98C4DE;
  font-size: 13px;
  font-weight: 700;
  flex-shrink: 0;
  margin-top: 2px;
`

const CTAButton = styled.button`
  display: inline-flex;
  align-items: center;
  gap: 8px;
  padding: 16px 36px;
  border-radius: 28px;
  background: #0A4A7A;
  border: none;
  color: #FFFEF5;
  font-family: 'Figtree', sans-serif;
  font-size: 16px;
  font-weight: 600;
  cursor: pointer;
  transition: all 0.2s ease;
  letter-spacing: -0.32px;
  margin-top: 28px;

  &:hover {
    background: #083d66;
    transform: translateY(-2px);
    box-shadow: 0 6px 20px rgba(10, 74, 122, 0.25);
  }
`

const QuitPlanSection = ({ expanded, onToggle, quizAnswers }) => {
  const score = calculateScore(quizAnswers)

  const getTier = (score) => {
    if (score <= 10) return 'mild'
    if (score <= 25) return 'moderate'
    return 'severe'
  }

  const tier = getTier(score)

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
    <QuitPlanSectionWrapper>
      <SectionHeader onClick={onToggle}>
        <SectionTitle>Your Quit Plan</SectionTitle>
        <ToggleIcon expanded={expanded}>▼</ToggleIcon>
      </SectionHeader>

      <PlanContent show={expanded}>
        <Subtitle>
          You show signs of {tier === 'mild' ? 'mild' : tier === 'moderate' ? 'moderate' : 'strong physical, emotional, and habitual'} tobacco dependence.
          {tier === 'mild' ? ' A brief intervention with professional support can help you quit successfully.' :
           tier === 'moderate' ? ' A structured approach with professional coaching is essential to break the habit.' :
           ' A long-term, structured approach is essential to break the cycle, reduce health risks, and avoid relapse.'}
        </Subtitle>

        <PlanCard>
          {isRecommended && <RecommendedBadge>Recommended</RecommendedBadge>}

          <PlanHeader>
            <PlanTitle>{plan.title}</PlanTitle>
            <TierBadge>{plan.dependencyLevel}</TierBadge>
          </PlanHeader>

          <PlanDetails>
            <DetailItem>
              <DetailLabel>Plan Duration</DetailLabel>
              <DetailValue>{plan.duration}</DetailValue>
            </DetailItem>
            <DetailItem>
              <DetailLabel>Investment</DetailLabel>
              <DetailValue>{plan.price}</DetailValue>
            </DetailItem>
          </PlanDetails>

          <IncludedFeatures>
            {plan.features.map((feature, index) => (
              <FeatureItem key={index}>
                <CheckIcon>✓</CheckIcon>
                {feature}
              </FeatureItem>
            ))}
          </IncludedFeatures>

          <CTAButton onClick={() => window.location.href = '/checkout'}>
            Get Started
            <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor">
              <path d="M9 18l6-6-6-6" strokeLinecap="round" strokeLinejoin="round" strokeWidth="2"/>
            </svg>
          </CTAButton>
        </PlanCard>
      </PlanContent>
    </QuitPlanSectionWrapper>
  )
}

export default QuitPlanSection
