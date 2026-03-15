import React from 'react'
import styled from 'styled-components'
import Sidebar from './Sidebar'

/* ── Figma-aligned Quiz Question Screen ──────────────────────────────────
   Layout: cream bg + dark-navy left sidebar + main content
   Progress bar: thin 8px bar, cream track, dark-blue fill
   Navigation: "← Previous" / "Next →" buttons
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

  &:disabled {
    opacity: 0.4;
    cursor: not-allowed;
  }
`

const SectionLabel = styled.div`
  font-family: 'Figtree', sans-serif;
  font-size: 16px;
  font-weight: 500;
  color: #0A4A7A;
  margin-bottom: 12px;
  letter-spacing: 0.3px;
`

const Question = styled.h2`
  font-family: 'Figtree', sans-serif;
  font-size: 45px;
  font-weight: 500;
  color: rgb(45, 55, 72);
  line-height: 1.2;
  letter-spacing: -1.8px;
  margin-bottom: 36px;
  max-width: 900px;

  @media (max-width: 768px) {
    font-size: 28px;
    letter-spacing: -0.8px;
    margin-bottom: 24px;
  }
`

const OptionsContainer = styled.div`
  display: flex;
  flex-direction: column;
  gap: 14px;
  max-width: 800px;
  margin-bottom: 24px;
`

const Option = styled.button`
  width: 100%;
  min-height: 64px;
  padding: 18px 28px;
  border-radius: 32px;
  border: 1.5px solid ${p => p.selected ? '#0A4A7A' : '#D8D2B8'};
  background: ${p => p.selected ? '#0A4A7A' : '#F2EFE0'};
  color: ${p => p.selected ? '#FFFEF5' : 'rgb(45, 55, 72)'};
  font-family: 'Figtree', sans-serif;
  font-size: 18px;
  font-weight: 500;
  text-align: left;
  cursor: pointer;
  transition: all 0.2s ease;
  letter-spacing: -0.36px;
  
  &:hover {
    border-color: #0A4A7A;
    transform: translateY(-1px);
    box-shadow: 0 4px 16px rgba(10, 74, 122, 0.12);
  }

  &:active {
    transform: translateY(0);
  }

  @media (max-width: 768px) {
    font-size: 16px;
    padding: 16px 24px;
    min-height: 56px;
  }
`

const CheckboxOption = styled(Option)`
  display: flex;
  align-items: center;
  gap: 14px;
`

const Checkbox = styled.div`
  width: 24px;
  height: 24px;
  border-radius: 6px;
  border: 2px solid ${p => p.checked ? '#FFFEF5' : 'rgba(45, 55, 72, 0.3)'};
  background: ${p => p.checked ? 'transparent' : 'transparent'};
  display: flex;
  align-items: center;
  justify-content: center;
  flex-shrink: 0;
  transition: all 0.2s ease;

  &:after {
    content: '✓';
    color: ${p => p.checked ? '#FFFEF5' : 'transparent'};
    font-size: 16px;
    font-weight: 700;
  }
`

const QuestionScreen = ({
  question,
  sectionTitle,
  currentQuestion,
  totalQuestions,
  selectedAnswer,
  onAnswerChange,
  onNext,
  onBack,
  sidebarStep = 2
}) => {
  const progress = (currentQuestion / totalQuestions) * 100

  const handleSingleChoice = (option) => {
    onAnswerChange(option)
    // Auto-proceed to next question after a brief delay for single-choice questions
    setTimeout(() => {
      onNext()
    }, 400)
  }

  const handleMultipleChoice = (option) => {
    if (!selectedAnswer) {
      onAnswerChange([option])
    } else {
      const isSelected = selectedAnswer.some(item => item.value === option.value)
      if (isSelected) {
        onAnswerChange(selectedAnswer.filter(item => item.value !== option.value))
      } else {
        onAnswerChange([...selectedAnswer, option])
      }
    }
  }

  const isAnswered = question.type === 'single' 
    ? selectedAnswer !== null && selectedAnswer !== undefined
    : selectedAnswer && selectedAnswer.length > 0

  return (
    <Container>
      <Sidebar currentStep={sidebarStep} />
      
      <Main>
        <ProgressTrack>
          <ProgressFill pct={progress} />
        </ProgressTrack>

        <TopNav>
          <NavBtn onClick={onBack}>
            <svg width="24" height="24" viewBox="0 0 24 24">
              <path d="M15 18l-6-6 6-6" strokeLinecap="round" strokeLinejoin="round"/>
            </svg>
            Previous
          </NavBtn>
          <NavBtn onClick={onNext} disabled={!isAnswered} hidden={!isAnswered}>
            Next
            <svg width="24" height="24" viewBox="0 0 24 24">
              <path d="M9 18l6-6-6-6" strokeLinecap="round" strokeLinejoin="round"/>
            </svg>
          </NavBtn>
        </TopNav>

        <SectionLabel>{sectionTitle}</SectionLabel>
        <Question>{question.question}</Question>

        <OptionsContainer>
          {question.type === 'single' ? (
            question.options.map((option, index) => (
              <Option
                key={index}
                selected={selectedAnswer?.value === option.value}
                onClick={() => handleSingleChoice(option)}
              >
                {option.label}
              </Option>
            ))
          ) : (
            question.options.map((option, index) => {
              const isChecked = selectedAnswer?.some(item => item.value === option.value) || false
              return (
                <CheckboxOption
                  key={index}
                  selected={isChecked}
                  onClick={() => handleMultipleChoice(option)}
                >
                  <Checkbox checked={isChecked} />
                  {option.label}
                </CheckboxOption>
              )
            })
          )}
        </OptionsContainer>
      </Main>
    </Container>
  )
}

export default QuestionScreen
