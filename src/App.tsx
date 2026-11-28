import { MotionConfig } from 'framer-motion'
import { CartProvider } from './context/CartContext'
import { SmoothScroll } from './components/SmoothScroll'
import { EmberCanvas } from './components/EmberCanvas'
import { CustomCursor } from './components/CustomCursor'
import { Preloader } from './components/Preloader'
import { SectionRail } from './components/SectionRail'
import { Navbar } from './components/Navbar'
import { Hero } from './components/Hero'
import { VelocityTicker } from './components/VelocityTicker'
import { HeritageManifesto } from './components/HeritageManifesto'
import { MenuExperience } from './components/MenuExperience'
import { OrderCartDrawer } from './components/OrderCartDrawer'
import { HorizontalGallery } from './components/HorizontalGallery'
import { InstagramWall } from './components/InstagramWall'
import { ReviewsAndFacilities } from './components/ReviewsAndFacilities'
import { ReservationConcierge } from './components/ReservationConcierge'
import { FloatingBar } from './components/FloatingBar'
import { Footer } from './components/Footer'

export default function App() {
  return (
    <MotionConfig reducedMotion="user">
      <CartProvider>
        <SmoothScroll>
          <div className="relative min-h-screen bg-charcoal text-parchment">
            <EmberCanvas />
            <CustomCursor />
            <Preloader />
            <SectionRail />
            <Navbar />
            <OrderCartDrawer />

            <main>
              <Hero />
              <VelocityTicker />
              <HeritageManifesto />
              <MenuExperience />
              <HorizontalGallery />
              <InstagramWall />
              <ReviewsAndFacilities />
              <ReservationConcierge />
            </main>

            <Footer />
            <FloatingBar />
          </div>
        </SmoothScroll>
      </CartProvider>
    </MotionConfig>
  )
}
