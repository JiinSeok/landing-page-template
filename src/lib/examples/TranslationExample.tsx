'use client'

import { homePageT, t } from '@/lib/utils/translations'
import React from 'react'

/**
 * Example component demonstrating how to use direct JSON imports with translations
 *
 * This component shows two different approaches:
 * 1. Using the global translator with full paths
 * 2. Using namespace-specific translators with shorter paths
 */
export default function TranslationExample() {
  return (
    <div className="p-6 max-w-4xl mx-auto">
      <h1 className="text-2xl font-bold mb-4">Translation Example</h1>

      <div className="mb-8">
        <h2 className="text-xl font-semibold mb-2">Using global translator</h2>
        <div className="bg-card p-4 rounded-md">
          <h3 className="font-medium">{t('HomePage.title')}</h3>
          <p className="text-muted-foreground">{t('HomePage.description')}</p>
          <button className="mt-4 px-4 py-2 bg-primary text-white rounded-md">
            {t('HomePage.sections.cta.trial')}
          </button>
        </div>
      </div>

      <div className="mb-8">
        <h2 className="text-xl font-semibold mb-2">
          Using namespace-specific translator
        </h2>
        <div className="bg-card p-4 rounded-md">
          <h3 className="font-medium">{homePageT('title')}</h3>
          <p className="text-muted-foreground">{homePageT('description')}</p>
          <button className="mt-4 px-4 py-2 bg-primary text-white rounded-md">
            {homePageT('sections.cta.trial')}
          </button>
        </div>
      </div>

      <div className="text-sm text-muted-foreground">
        <p>
          This example demonstrates how to use translations directly imported
          from JSON files, without needing to use the useTranslations hook.
        </p>
      </div>
    </div>
  )
}
