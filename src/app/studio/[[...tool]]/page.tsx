'use client'

import { useEffect, useState } from 'react'
import { NextStudio } from 'next-sanity/studio'
import { sanityConfig } from '@/sanity/config'

export default function StudioPage() {
  const [mounted, setMounted] = useState(false)

  useEffect(() => {
    // O Studio depende do navegador e só deve montar após a hidratação.
    // eslint-disable-next-line react-hooks/set-state-in-effect
    setMounted(true)
  }, [])

  if (!mounted) return null

  return <NextStudio config={sanityConfig} />
}
