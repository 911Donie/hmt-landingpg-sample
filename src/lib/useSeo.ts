import { useEffect } from 'react'
import { university } from '../data/site'

export function useSeo(title: string, description: string) {
  useEffect(() => {
    document.title = `${title} · ${university.name}`
    let meta = document.querySelector<HTMLMetaElement>('meta[name="description"]')
    if (!meta) {
      meta = document.createElement('meta')
      meta.name = 'description'
      document.head.appendChild(meta)
    }
    meta.content = description
  }, [title, description])
}
