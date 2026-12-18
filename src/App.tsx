import content from './data/content.json'
import { Navigation } from './components/Navigation'
import { Footer } from './components/Footer'
import { ProgressIndicator } from './components/ProgressIndicator'
import { SmoothScroll } from './components/SmoothScroll'
import { useTheme } from './hooks/useTheme'
import { Hero } from './components/Hero'
import { Timecode } from './components/Timecode'
import { SelectedWork } from './components/SelectedWork'
import { MotionGrain } from './components/MotionGrain'
import { Showreel } from './components/Showreel'
import { VerticalReels } from './components/VerticalReels'
import { CaseStudy } from './components/CaseStudy'
import { EditingTimeline } from './components/EditingTimeline'
import { Services } from './components/Services'
import { Process } from './components/Process'
import { About } from './components/About'
import { Audience } from './components/Audience'
import { SocialProof } from './components/SocialProof'
import { ContactForm } from './components/ContactForm'
import { SkipLink } from './components/SkipLink'
import { SeoMetadata } from './components/SeoMetadata'

function App() {
  const { theme, changeTheme } = useTheme()

  return (
    <SmoothScroll>
      <div id="top" className="app-shell">
        <SeoMetadata />
        <SkipLink />
        <MotionGrain />
        <ProgressIndicator />
        <Navigation theme={theme} onThemeChange={changeTheme} />
        <main
          id="main-content"
          aria-label={`${content.profile.name} portfolio setup`}
          className="setup-shell"
          tabIndex={-1}
        >
          <Hero />
          <SelectedWork />
          <Showreel />
          <VerticalReels />
          <CaseStudy />
          <EditingTimeline />
          <Process />
          <Services />
          <About />
          <Audience />
          <SocialProof />
          <ContactForm />
        </main>
        <Timecode />
        <Footer />
      </div>
    </SmoothScroll>
  )
}

export default App
