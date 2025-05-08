'use client'

import { UserStatsProps } from '@/types/userTypes'
import React from 'react'

const UserStats: React.FC<UserStatsProps> = () => {
  // 예시 데이터 - 실제로는 사용자 데이터에서 가져올 수 있습니다
  const stats = [
    { label: '최근 로그인', value: '2025-03-17 14:30' },
    { label: '총 접속일', value: '45일' },
    { label: '계정 생성일', value: '2024-12-01' },
  ]

  return (
    <div className="w-full mt-6">
      <h2 className="text-lg font-bold text-gray-800 mb-4">사용자 통계</h2>
      <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
        {stats.map((stat, index) => (
          <div
            key={index}
            className="w-full p-6 bg-gradient-to-r from-red-50 to-white rounded-2xl shadow-lg border border-red-100 transition-all duration-300 hover:shadow-xl hover:-translate-y-1"
          >
            <p className="text-sm text-gray-500 mb-1">{stat.label}</p>
            <p className="text-lg font-semibold text-gray-800">{stat.value}</p>
          </div>
        ))}
      </div>
    </div>
  )
}

export default UserStats
