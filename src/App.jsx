import { useState } from 'react'
import FloatingHearts from './components/FloatingHearts'
import PageTransition from './components/PageTransition'
import Page0PasswordLock from './components/pages/Page0PasswordLock'
import Page1LoadingLetter from './components/pages/Page1LoadingLetter'
import Page2HerGallery from './components/pages/Page2HerGallery'
import Page2Birthday from './components/pages/Page2Birthday'
import Page3Journey from './components/pages/Page3Journey'
import Page4Proposal from './components/pages/Page4Proposal'

const STEPS = [
  Page0PasswordLock,
  Page1LoadingLetter,
  Page2HerGallery,
  Page2Birthday,
  Page3Journey,
  Page4Proposal,
]

function App() {
  const [currentStep, setCurrentStep] = useState(0)

  const CurrentPage = STEPS[currentStep]

  return (
    <div className="relative min-h-screen">
      <FloatingHearts />

      <main className="relative z-10 flex min-h-screen w-full flex-col items-center justify-start px-3 py-8 sm:px-4 sm:py-12 lg:justify-center">
        <PageTransition stepKey={currentStep}>
          <CurrentPage
            onNext={
              currentStep < STEPS.length - 1
                ? () => setCurrentStep((s) => s + 1)
                : undefined
            }
          />
        </PageTransition>

        <div className="relative z-10 mt-8 flex gap-2">
          {STEPS.map((_, i) => (
            <div
              key={i}
              className={`h-1.5 rounded-full transition-all duration-500 ${
                i === currentStep
                  ? 'w-8 bg-blush-400'
                  : i < currentStep
                    ? 'w-4 bg-rose-soft'
                    : 'w-4 bg-wine-700'
              }`}
            />
          ))}
        </div>
      </main>
    </div>
  )
}

export default App
