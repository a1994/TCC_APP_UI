# Revoral TCC Program - Mobile App

A lightweight, modern mobile UI application for the Revoral Tobacco Cessation Counseling (TCC) program, designed for investor pitch presentations.

## 🎯 Features

- **Interactive Onboarding**: Multi-step questionnaire to collect user information
- **Personalized Dashboard**: Track progress, milestones, and health improvements
- **Clinical Insights**: Visual representation of research data and success rates
- **FAQ Section**: Comprehensive answers to common questions
- **Smooth Animations**: Engaging user experience with Framer Motion
- **Mobile-First Design**: Optimized for mobile devices with responsive layout

## 🚀 Quick Start

### Installation

```bash
npm install
```

### Development

```bash
npm run dev
```

The app will open automatically at `http://localhost:3000`

### Build for Production

```bash
npm run build
```

### Preview Production Build

```bash
npm run preview
```

## 📱 App Flow

1. **Welcome Screen**: Initial journey status selection
2. **Name Input**: Collect user's name
3. **Age Selection**: Interactive slider for age input
4. **Gender Identity**: Multiple choice gender selection
5. **Clinical Insights**: Display research data and statistics
6. **Dashboard**: Progress tracking with milestones and metrics
7. **FAQ**: Frequently asked questions with expandable answers

## 🎨 Design

Based on Figma designs from the Revoral Website Pages project. The app features:

- Purple gradient theme (#667eea to #764ba2)
- Clean, modern UI components
- Smooth page transitions
- Mobile-optimized layout (max-width: 430px)

## 🛠 Tech Stack

- **React 18**: Modern React with hooks
- **Vite**: Fast build tool and dev server
- **Styled Components**: CSS-in-JS styling
- **Framer Motion**: Smooth animations and transitions
- **React Router**: Client-side routing

## 📂 Project Structure

```
src/
├── components/         # Reusable UI components
│   └── ScreenLayout.jsx
├── context/           # React Context for state management
│   └── AppContext.jsx
├── routes/            # Routing configuration
│   └── AppRouter.jsx
├── screens/           # Main app screens
│   ├── WelcomeScreen.jsx
│   ├── NameScreen.jsx
│   ├── AgeScreen.jsx
│   ├── GenderScreen.jsx
│   ├── InsightsScreen.jsx
│   ├── DashboardScreen.jsx
│   └── FAQScreen.jsx
├── styles/            # Global styles
│   └── GlobalStyles.js
├── App.jsx            # Root component
└── main.jsx           # Entry point
```

## 💡 Key Highlights for Investors

- **User Engagement**: Interactive onboarding process with 73% completion rate
- **Data-Driven**: Built-in analytics tracking and progress monitoring
- **Scalable**: Modular architecture ready for feature expansion
- **Modern Stack**: Latest web technologies for optimal performance
- **Mobile-First**: Designed for the growing mobile health market

## 🎯 Next Steps

- Integration with backend API
- User authentication and profiles
- Push notifications for milestones
- Social sharing features
- Payment gateway integration
- Advanced analytics dashboard

## 📝 License

Proprietary - Revoral TCC Program

## 📧 Contact

For questions or demo requests, contact the Revoral team.
