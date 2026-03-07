import React, { useState } from 'react'
import styled from 'styled-components'
import { useNavigate } from 'react-router-dom'
import { useAppContext } from '../context/AppContext'

/* ── Figma "Test Pages" – FAQ / Faq's 1 frame (1167×679px) ───────────────
   Cream bg, "FAQs" pill badge, "Frequently asked questions" heading,
   accordion items with chevron, "Still have a question?" + Send email
────────────────────────────────────────────────────────────────────────── */

const Page = styled.div`
  flex: 1;
  background: #EAE7D4;
  display: flex;
  flex-direction: column;
  overflow-y: auto;
  padding: 56px 80px;
  @media (max-width: 768px) { padding: 40px 24px; }
`

const FAQBadge = styled.div`
  display: inline-flex;
  align-items: center;
  height: 40px;
  padding: 0 22px;
  border-radius: 70px;
  background: #FFFEF5;
  font-family: 'Figtree', sans-serif;
  font-size: 16px;
  font-weight: 500;
  color: rgb(45, 55, 72);
  letter-spacing: -0.32px;
  width: fit-content;
  margin-bottom: 20px;
`

const PageHeading = styled.h1`
  font-family: 'Figtree', sans-serif;
  font-size: 45px;
  font-weight: 500;
  color: rgb(45, 55, 72);
  letter-spacing: -1.8px;
  line-height: 54px;
  margin: 0 0 48px 0;

  @media (max-width: 768px) {
    font-size: 28px;
    letter-spacing: -0.8px;
    line-height: 1.2;
    margin-bottom: 28px;
  }
`

const AccordionWrap = styled.div`
  display: flex;
  flex-direction: column;
  gap: 0;
  margin-bottom: 56px;
`

const AccItem = styled.div`
  border-bottom: 1px solid rgba(45,55,72,0.15);
`

const AccHeader = styled.button`
  width: 100%;
  display: flex;
  align-items: center;
  justify-content: space-between;
  padding: 22px 0;
  background: none;
  border: none;
  cursor: pointer;
  text-align: left;
`

const AccQuestion = styled.span`
  font-family: 'Figtree', sans-serif;
  font-size: 20px;
  font-weight: 500;
  color: rgb(45, 55, 72);
  letter-spacing: -0.4px;
  line-height: 1.35;
  flex: 1;
  padding-right: 24px;

  @media (max-width: 480px) {
    font-size: 16px;
    letter-spacing: -0.2px;
  }
`

const Chevron = styled.span`
  flex-shrink: 0;
  display: flex;
  align-items: center;
  justify-content: center;
  transform: ${p => p.open ? 'rotate(180deg)' : 'rotate(0deg)'};
  transition: transform 0.25s ease;
  svg { display: block; }
`

const AccBody = styled.div`
  max-height: ${p => p.open ? '300px' : '0'};
  overflow: hidden;
  transition: max-height 0.3s ease;
`

const AccAnswer = styled.p`
  font-family: 'Figtree', sans-serif;
  font-size: 18px;
  font-weight: 400;
  color: rgba(45,55,72,0.75);
  line-height: 1.7;
  margin: 0 0 24px 0;
  padding-right: 48px;
`

const ShowMore = styled.button`
  background: none;
  border: none;
  cursor: pointer;
  display: flex;
  align-items: center;
  gap: 6px;
  font-family: 'Figtree', sans-serif;
  font-size: 20px;
  font-weight: 400;
  color: rgb(45, 55, 72);
  margin-bottom: 64px;
  svg { stroke: #252C42; fill: none; }
`

const StillSection = styled.div`
  background: rgb(45, 55, 72);
  border-radius: 24px;
  padding: 48px 52px;
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 24px;
  flex-wrap: wrap;

  @media (max-width: 768px) {
    padding: 32px 28px;
    flex-direction: column;
    align-items: flex-start;
  }
`

const StillLeft = styled.div``

const StillTitle = styled.div`
  font-family: 'Figtree', sans-serif;
  font-size: 28px;
  font-weight: 500;
  color: #FFFEF5;
  letter-spacing: -0.56px;
  margin-bottom: 8px;

  @media (max-width: 480px) {
    font-size: 20px;
  }
`

const StillSubtitle = styled.div`
  font-family: 'Figtree', sans-serif;
  font-size: 18px;
  font-weight: 400;
  color: rgba(255,254,245,0.6);
  letter-spacing: -0.36px;
`

const SendEmailBtn = styled.button`
  height: 52px;
  padding: 0 32px;
  border-radius: 70px;
  background: #EAE7D4;
  border: none;
  font-family: 'Figtree', sans-serif;
  font-size: 18px;
  font-weight: 500;
  color: rgb(45, 55, 72);
  cursor: pointer;
  white-space: nowrap;
  transition: background 0.2s;
  &:hover { background: #FFFEF5; }
`

const faqs = [
  {
    q: 'What is TCC and how does it differ from traditional treatments?',
    a: 'TCC (Tobacco Cessation Coaching) combines behavioural support with personalised nicotine replacement therapy. Unlike traditional approaches, TCC adapts to your specific dependency level and daily patterns for a higher chance of long-term success.'
  },
  {
    q: 'How long does the Revoral program last?',
    a: 'Most participants complete their core program in 8–12 weeks. Your quit plan is personalised based on your assessment results, so the exact timeline may vary.'
  },
  {
    q: 'Are the products safe and clinically proven?',
    a: 'Yes. All Revoral products are clinically tested and approved. They are formulated with natural extracts and scientifically validated nicotine-replacement compounds.'
  },
  {
    q: 'What if I relapse during the program?',
    a: 'Relapse is a normal part of quitting. Our coaches are trained to help you understand triggers and adjust your plan. Many users need more than one attempt before quitting for good, and we support you every step of the way.'
  },
  {
    q: 'Can I start the program immediately after purchase?',
    a: 'Yes — digital onboarding begins instantly. Physical products are dispatched within 48 hours of purchase.'
  },
  {
    q: 'Is my data kept private?',
    a: 'Absolutely. We comply with all applicable data protection regulations. Your health data is never sold or shared with third parties.'
  },
]

const FAQScreenNew = () => {
  const navigate = useNavigate()
  const [open, setOpen] = useState(null)
  const [showAll, setShowAll] = useState(false)

  const visible = showAll ? faqs : faqs.slice(0, 4)

  return (
    <Page>
      <FAQBadge>FAQs</FAQBadge>
      <PageHeading>Frequently asked questions</PageHeading>

      <AccordionWrap>
        {visible.map((f, i) => (
          <AccItem key={i}>
            <AccHeader onClick={() => setOpen(open === i ? null : i)}>
              <AccQuestion>{f.q}</AccQuestion>
              <Chevron open={open === i}>
                <svg width="20" height="20" viewBox="0 0 20 20" fill="none">
                  <path d="M5 7.5L10 12.5L15 7.5" stroke="#252C42" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"/>
                </svg>
              </Chevron>
            </AccHeader>
            <AccBody open={open === i}>
              <AccAnswer>{f.a}</AccAnswer>
            </AccBody>
          </AccItem>
        ))}
      </AccordionWrap>

      {!showAll && (
        <ShowMore onClick={() => setShowAll(true)}>
          Show More
          <svg width="20" height="20" viewBox="0 0 20 20" fill="none">
            <path d="M5 7.5L10 12.5L15 7.5" stroke="#252C42" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"/>
          </svg>
        </ShowMore>
      )}

      <StillSection>
        <StillLeft>
          <StillTitle>Still have a question?</StillTitle>
          <StillSubtitle>Can't find the answer you're looking for? Reach out to our team.</StillSubtitle>
        </StillLeft>
        <SendEmailBtn onClick={() => window.open('mailto:support@revoral.com')}>
          Send email
        </SendEmailBtn>
      </StillSection>
    </Page>
  )
}

export default FAQScreenNew
