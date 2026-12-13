'use client'
import { useState } from 'react'
import { Check, Copy } from 'lucide-react'
import { profile } from '@/content/profile'
export default function CopyEmail() {
  const [state, set] = useState('Copy email')
  return (
    <button
      className="btn"
      onClick={async () => {
        try {
          await navigator.clipboard.writeText(profile.email)
          set('Copied')
        } catch {
          set('Select email to copy')
        }
        setTimeout(() => set('Copy email'), 2600)
      }}
    >
      {state === 'Copied' ? <Check /> : <Copy />}
      <span aria-live="polite">{state}</span>
    </button>
  )
}
