import SiteChrome from '@/components/layout/SiteChrome'

export default function PublicLayout({ children }: { children: React.ReactNode }) {
  return <SiteChrome>{children}</SiteChrome>
}
