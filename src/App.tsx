import { MotionConfig } from 'framer-motion'
import { BrowserRouter } from 'react-router'
import { Layout } from './components/layout/Layout'
import { SmoothScroll } from './components/layout/SmoothScroll'

export default function App() {
  return (
    <MotionConfig reducedMotion="user">
      <BrowserRouter>
        <SmoothScroll />
        <Layout />
      </BrowserRouter>
    </MotionConfig>
  )
}
