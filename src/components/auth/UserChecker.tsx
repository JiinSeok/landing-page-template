'use client'

import { ROUTER } from '@/constants/router'
import { useUser } from '@/hooks/useUser'
import { UserRole, UserStatus } from '@/types/userTypes'
import { useRouter } from 'next/navigation'
import { useEffect } from 'react'

/**
 * Client component that checks if the user is authenticated and has the correct status
 * Uses React Query and the axios instance to fetch user data
 */
export default function UserChecker() {
  const router = useRouter()
  const { data: userData, error, isLoading } = useUser()

  useEffect(() => {
    if (!isLoading) {
      // If there's an error fetching user data, redirect to sign in
      if (error) {
        router.push(
          `/sign-in?callbackUrl=${encodeURIComponent(window.location.pathname)}`,
        )
        return
      }

      // If user data is available, check status and role
      if (userData) {
        if (
          userData.status === UserStatus.SUSPENDED &&
          userData.role === UserRole.USER
        ) {
          router.push(ROUTER.SuspendedAccount.path)
        }
      }
    }
  }, [userData, error, router, isLoading])

  return null // This component doesn't render anything
}
