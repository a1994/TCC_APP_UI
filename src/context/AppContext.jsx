import React, { createContext, useContext, useState } from 'react'

const AppContext = createContext()

export const useAppContext = () => {
  const context = useContext(AppContext)
  if (!context) {
    throw new Error('useAppContext must be used within AppProvider')
  }
  return context
}

export const AppProvider = ({ children }) => {
  const [userData, setUserData] = useState({
    name: '',
    phone: '',
    age: '',
    gender: '',
    startedJourney: null
  })

  const [quizAnswers, setQuizAnswers] = useState({})
  const [currentStep, setCurrentStep] = useState(0)

  const updateUserData = (field, value) => {
    setUserData(prev => ({
      ...prev,
      [field]: value
    }))
  }

  const nextStep = () => {
    setCurrentStep(prev => prev + 1)
  }

  const previousStep = () => {
    setCurrentStep(prev => Math.max(0, prev - 1))
  }

  const updateProgress = (step) => {
    setCurrentStep(step)
  }

  const updateQuizAnswer = (questionId, answer) => {
    setQuizAnswers(prev => ({
      ...prev,
      [questionId]: answer
    }))
  }

  const resetQuiz = () => {
    setQuizAnswers({})
  }

  const value = {
    userData,
    updateUserData,
    currentStep,
    nextStep,
    previousStep,
    setCurrentStep,
    updateProgress,
    quizAnswers,
    updateQuizAnswer,
    resetQuiz
  }

  return <AppContext.Provider value={value}>{children}</AppContext.Provider>
}
