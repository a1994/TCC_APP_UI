import React, { useState, useEffect } from 'react'
import { useNavigate } from 'react-router-dom'
import { useAppContext } from '../context/AppContext'
import QuestionScreen from '../components/QuestionScreen'
import SectionTitleScreen from '../components/SectionTitleScreen'
import { questionsData } from '../data/questionsData'

const QuizFlow = () => {
  const navigate = useNavigate()
  const { quizAnswers, updateQuizAnswer } = useAppContext()
  
  // States to track current section and question within that section
  const [currentSectionKey, setCurrentSectionKey] = useState('section2')
  const [currentQuestionIndex, setCurrentQuestionIndex] = useState(0)
  const [showSectionTitle, setShowSectionTitle] = useState(true)

  const sectionKeys = ['section2', 'section3', 'section4', 'section5']
  const currentSectionIndex = sectionKeys.indexOf(currentSectionKey)
  const currentSection = questionsData[currentSectionKey]
  const currentQuestion = currentSection.questions[currentQuestionIndex]

  // Calculate overall progress (question X of Y)
  const getTotalProgress = () => {
    let totalQuestions = 0
    let completedQuestions = 0
    
    sectionKeys.forEach((key) => {
      const section = questionsData[key]
      totalQuestions += section.questions.length
      
      if (key === currentSectionKey) {
        completedQuestions += currentQuestionIndex
      } else if (sectionKeys.indexOf(key) < currentSectionIndex) {
        completedQuestions += section.questions.length
      }
    })
    
    return {
      current: completedQuestions + (showSectionTitle ? 0 : 1),
      total: totalQuestions
    }
  }

  const selectedAnswer = currentQuestion ? quizAnswers[currentQuestion.id] || null : null

  const handleSectionContinue = () => {
    setShowSectionTitle(false)
  }

  const handleSectionBack = () => {
    if (currentSectionIndex === 0) {
      // First section - go back to gender screen
      navigate('/gender')
    } else {
      // Go to previous section's last question
      const prevSectionKey = sectionKeys[currentSectionIndex - 1]
      const prevSection = questionsData[prevSectionKey]
      setCurrentSectionKey(prevSectionKey)
      setCurrentQuestionIndex(prevSection.questions.length - 1)
      setShowSectionTitle(false)
    }
  }

  const handleAnswerChange = (answer) => {
    updateQuizAnswer(currentQuestion.id, answer)
  }

  const handleNext = () => {
    const isLastQuestionInSection = currentQuestionIndex === currentSection.questions.length - 1
    
    if (isLastQuestionInSection) {
      // Check if this is the last section
      if (currentSectionIndex === sectionKeys.length - 1) {
        // Last question of last section - go to dashboard
        navigate('/dashboard')
      } else {
        // Move to next section
        setCurrentSectionKey(sectionKeys[currentSectionIndex + 1])
        setCurrentQuestionIndex(0)
        setShowSectionTitle(true)
      }
    } else {
      // Move to next question in same section
      setCurrentQuestionIndex(prev => prev + 1)
    }
  }

  const handleBack = () => {
    if (currentQuestionIndex > 0) {
      // Go to previous question in same section
      setCurrentQuestionIndex(prev => prev - 1)
    } else {
      // First question of section - show section title screen
      setShowSectionTitle(true)
    }
  }

  const progress = getTotalProgress()

  // Map section keys to sidebar steps (section2=Step2, section3=Step3, etc.)
  const getSidebarStep = () => {
    const sectionMap = {
      'section2': 2,
      'section3': 3,
      'section4': 4,
      'section5': 5
    }
    return sectionMap[currentSectionKey] || 2
  }

  // Show section title screen
  if (showSectionTitle) {
    return (
      <SectionTitleScreen
        sectionNumber={currentSectionIndex + 1}
        title={currentSection.title}
        description={currentSection.description}
        onContinue={handleSectionContinue}
        onBack={handleSectionBack}
        sidebarStep={getSidebarStep()}
      />
    )
  }

  // Show question screen
  return (
    <QuestionScreen
      question={currentQuestion}
      sectionTitle={currentSection.title}
      currentQuestion={progress.current}
      totalQuestions={progress.total}
      selectedAnswer={selectedAnswer}
      onAnswerChange={handleAnswerChange}
      onNext={handleNext}
      onBack={handleBack}
      sidebarStep={getSidebarStep()}
    />
  )
}

export default QuizFlow
