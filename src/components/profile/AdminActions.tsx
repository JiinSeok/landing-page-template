'use client'

import Link from 'next/link'
import React from 'react'

const AdminActions: React.FC = () => {
  return (
    <div className="w-full mt-6">
      <h2 className="text-lg font-bold text-gray-800 mb-4">관리자 기능</h2>
      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
        <div className="w-full p-6 bg-gradient-to-r from-blue-50 to-white rounded-2xl shadow-lg border border-blue-100 transition-all duration-300 hover:shadow-xl hover:-translate-y-1">
          <Link href="/admin/dashboard" className="flex items-center gap-3">
            <div className="w-10 h-10 rounded-full bg-blue-500 flex items-center justify-center text-white shadow-md transition-transform duration-300 hover:scale-105">
              <svg
                xmlns="http://www.w3.org/2000/svg"
                className="h-5 w-5"
                viewBox="0 0 20 20"
                fill="currentColor"
              >
                <path d="M5 3a2 2 0 00-2 2v2a2 2 0 002 2h2a2 2 0 002-2V5a2 2 0 00-2-2H5zM5 11a2 2 0 00-2 2v2a2 2 0 002 2h2a2 2 0 002-2v-2a2 2 0 00-2-2H5zM11 5a2 2 0 012-2h2a2 2 0 012 2v2a2 2 0 01-2 2h-2a2 2 0 01-2-2V5zM11 13a2 2 0 012-2h2a2 2 0 012 2v2a2 2 0 01-2 2h-2a2 2 0 01-2-2v-2z" />
              </svg>
            </div>
            <div>
              <h3 className="font-medium text-gray-800">관리자 대시보드</h3>
              <p className="text-sm text-gray-500">사용자 및 시스템 관리</p>
            </div>
          </Link>
        </div>

        <div className="w-full p-6 bg-gradient-to-r from-blue-50 to-white rounded-2xl shadow-lg border border-blue-100 transition-all duration-300 hover:shadow-xl hover:-translate-y-1">
          <Link href="/admin/users" className="flex items-center gap-3">
            <div className="w-10 h-10 rounded-full bg-blue-500 flex items-center justify-center text-white shadow-md transition-transform duration-300 hover:scale-105">
              <svg
                xmlns="http://www.w3.org/2000/svg"
                className="h-5 w-5"
                viewBox="0 0 20 20"
                fill="currentColor"
              >
                <path d="M9 6a3 3 0 11-6 0 3 3 0 016 0zM17 6a3 3 0 11-6 0 3 3 0 016 0zM12.93 17c.046-.327.07-.66.07-1a6.97 6.97 0 00-1.5-4.33A5 5 0 0119 16v1h-6.07zM6 11a5 5 0 015 5v1H1v-1a5 5 0 015-5z" />
              </svg>
            </div>
            <div>
              <h3 className="font-medium text-gray-800">사용자 관리</h3>
              <p className="text-sm text-gray-500">사용자 계정 관리</p>
            </div>
          </Link>
        </div>
      </div>
    </div>
  )
}

export default AdminActions
