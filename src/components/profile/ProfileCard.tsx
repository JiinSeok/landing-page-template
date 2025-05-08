'use client'

import { ProfileCardProps, UserRole, UserStatus } from '@/types/userTypes'
import Image from 'next/image'
import React from 'react'

const ProfileCard: React.FC<ProfileCardProps> = ({ user, onLogout }) => {
  if (!user) return null

  return (
    <div className="w-full p-6 bg-gradient-to-r from-orange-50 to-white rounded-2xl shadow-lg border border-orange-100 transition-all duration-300 hover:shadow-xl hover:-translate-y-1">
      <div className="flex justify-between items-center flex-wrap gap-4">
        <div className="flex items-center gap-5">
          {user.profile_image_url ? (
            <div className="relative w-16 h-16">
              <Image
                src={user.profile_image_url}
                alt="Profile"
                fill
                className="rounded-full object-cover border-3 border-white shadow-md transition-transform duration-300 hover:scale-105"
              />
            </div>
          ) : (
            <div className="w-16 h-16 rounded-full bg-gray-700 flex items-center justify-center text-white text-2xl font-bold shadow-md">
              {user.name ? user.name.charAt(0).toUpperCase() : '?'}
            </div>
          )}
          <div className="flex flex-col gap-1">
            <p className="text-xl font-bold text-gray-800 tracking-tight m-0">
              {user.name || '사용자'}님 환영합니다
            </p>
            <p className="text-gray-500 text-sm m-0">
              {user.email || '이메일 정보 없음'}
            </p>
            <div className="flex items-center gap-2 mt-1">
              <span className="px-2 py-0.5 rounded-full text-xs font-medium bg-blue-100 text-blue-800">
                {user.role === UserRole.ADMIN ? '관리자' : '일반 사용자'}
              </span>
              <span
                className={`px-2 py-0.5 rounded-full text-xs font-medium ${
                  user.status === UserStatus.ACTIVE
                    ? 'bg-green-100 text-green-800'
                    : 'bg-red-100 text-red-800'
                }`}
              >
                {user.status === UserStatus.ACTIVE ? '활성' : '정지됨'}
              </span>
            </div>
          </div>
        </div>
        <button
          onClick={onLogout}
          className="flex items-center gap-2 bg-gray-700 hover:bg-gray-800 text-white px-4 py-2 rounded-lg shadow-md transition-all duration-300 hover:shadow-lg hover:-translate-y-1 active:translate-y-0 font-medium text-sm"
          aria-label="로그아웃"
        >
          로그아웃
        </button>
      </div>
    </div>
  )
}

export default ProfileCard
