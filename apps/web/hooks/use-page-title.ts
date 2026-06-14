'use client'

import { useEffect } from 'react'

/**
 * Sets the browser tab title. Appends " – ThinkClip" suffix.
 * Pass null/undefined to reset to default "ThinkClip".
 */
export function usePageTitle(title: string | null | undefined) {
  useEffect(() => {
    document.title = title ? `${title} – ThinkClip` : 'ThinkClip'
    return () => { document.title = 'ThinkClip' }
  }, [title])
}
