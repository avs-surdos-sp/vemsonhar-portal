'use client'

import AccessibilityBar from './AccessibilityBar'
import Header from './Header'
import Footer from './Footer'
import BackToTop from '@/components/shared/BackToTop'

export default function SiteChrome({ children }: { children: React.ReactNode }) {
  return (
    <>
      <AccessibilityBar />
      <Header />
      {/* 152px = barra acessibilidade (56px) + header (96px) */}
      <div id="main-content" className="flex-1 pt-[152px]">
        {children}
      </div>
      <Footer />
      <BackToTop />
    </>
  )
}
