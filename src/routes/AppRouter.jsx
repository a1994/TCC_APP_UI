import React from 'react'
import { Routes, Route } from 'react-router-dom'
import WelcomeNew from '../screens/WelcomeNew'
import NameScreenNew from '../screens/NameScreenNew'
import PhoneScreen from '../screens/PhoneScreen'
import AgeScreenNew from '../screens/AgeScreenNew'
import GenderScreenNew from '../screens/GenderScreenNew'
import QuizFlow from '../screens/QuizFlow'
import InsightsScreenNew from '../screens/InsightsScreenNew'
import DashboardScreenNew from '../screens/DashboardScreenNew'
import FAQScreenNew from '../screens/FAQScreenNew'

const AppRouter = () => {
  return (
    <Routes>
      <Route path="/" element={<WelcomeNew />} />
      <Route path="/name" element={<NameScreenNew />} />
      <Route path="/phone" element={<PhoneScreen />} />
      <Route path="/age" element={<AgeScreenNew />} />
      <Route path="/gender" element={<GenderScreenNew />} />
      <Route path="/quiz" element={<QuizFlow />} />
      <Route path="/insights" element={<InsightsScreenNew />} />
      <Route path="/dashboard" element={<DashboardScreenNew />} />
      <Route path="/faq" element={<FAQScreenNew />} />
    </Routes>
  )
}

export default AppRouter
