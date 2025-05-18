'use client'

/**
 * 앱 다운로드 버튼 컴포넌트
 *
 * 클라이언트 렌더링에 따라 href가 달라지는 앱 다운로드 버튼을 구현합니다.
 * iOS 기기에서는 App Store로, 그 외 기기에서는 Google Play Store로 연결됩니다.
 */
import { Button } from '@/components/ui/Button/Button'
import { useEffect, useState } from 'react'

interface AppDownloadButtonProps {
  label: string
  className?: string
  size?: 'default' | 'sm' | 'lg' | 'icon'
  variant?:
    | 'default'
    | 'destructive'
    | 'outline'
    | 'secondary'
    | 'ghost'
    | 'link'
}

export default function AppDownloadButton({
  label,
  className = 'bg-secondary text-secondary-foreground hover:bg-secondary/90 flex items-center gap-2',
  size = 'lg',
  variant = 'secondary',
}: AppDownloadButtonProps) {
  // 앱 스토어 URL 상태
  const [appStoreUrl, setAppStoreUrl] = useState(
    'https://play.google.com/store/apps/details?id=co.nexca.app',
  )

  // 클라이언트 사이드에서 브라우저 감지
  useEffect(() => {
    // iOS 기기 감지
    const isIOS =
      /iPad|iPhone|iPod/.test(navigator.userAgent) && !window.MediaStream

    if (isIOS) {
      setAppStoreUrl('https://apps.apple.com/app/nexca/id123456789')
    } else {
      setAppStoreUrl(
        'https://play.google.com/store/apps/details?id=co.nexca.app',
      )
    }
  }, [])

  return (
    <a
      href={appStoreUrl}
      target="_blank"
      rel="noopener noreferrer"
      aria-label={label}
    >
      <Button size={size} variant={variant} className={className}>
        <svg
          xmlns="http://www.w3.org/2000/svg"
          width="16"
          height="16"
          viewBox="0 0 24 24"
          fill="none"
          stroke="currentColor"
          strokeWidth="2"
          strokeLinecap="round"
          strokeLinejoin="round"
          className="lucide lucide-download"
          aria-hidden="true"
        >
          <path d="M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4"></path>
          <polyline points="7 10 12 15 17 10"></polyline>
          <line x1="12" y1="15" x2="12" y2="3"></line>
        </svg>
        {label}
      </Button>
    </a>
  )
}
