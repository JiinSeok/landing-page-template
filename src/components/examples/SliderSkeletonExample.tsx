import React, { useState, useEffect } from 'react'
import DemoShowcase from '@/components/ui/containers/SliderKit'

/**
 * SliderSkeletonExample
 * 
 * 이 컴포넌트는 SliderItemSkeleton을 사용하는 예시를 보여줍니다.
 * 데이터 로딩 중에는 스켈레톤을 표시하고, 로딩이 완료되면 실제 슬라이더 아이템을 표시합니다.
 */
export default function SliderSkeletonExample() {
  const [loading, setLoading] = useState(true)
  const [items, setItems] = useState<string[]>([])

  // 데이터 로딩을 시뮬레이션
  useEffect(() => {
    const timer = setTimeout(() => {
      setItems(['item1.jpg', 'item2.jpg', 'item3.jpg'])
      setLoading(false)
    }, 2000)

    return () => clearTimeout(timer)
  }, [])

  return (
    <DemoShowcase autoSlideInterval={5000}>
      <DemoShowcase.Header
        title="데모 슬라이더"
        description="슬라이더 스켈레톤 예시입니다."
      />
      <DemoShowcase.Slider>
        {loading ? (
          // 로딩 중에는 스켈레톤 표시 (3개)
          <>
            <DemoShowcase.SliderItemSkeleton />
            <DemoShowcase.SliderItemSkeleton />
            <DemoShowcase.SliderItemSkeleton />
          </>
        ) : (
          // 로딩 완료 후 실제 아이템 표시
          items.map((item, index) => (
            <DemoShowcase.SliderItem key={index}>
              <DemoShowcase.Image
                src={`/images/${item}`}
                alt={`슬라이더 이미지 ${index + 1}`}
              />
            </DemoShowcase.SliderItem>
          ))
        )}
      </DemoShowcase.Slider>
      <DemoShowcase.Indicators />
      <DemoShowcase.NavigationButtons />
    </DemoShowcase>
  )
}