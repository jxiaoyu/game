import { useCallback, useRef, useEffect } from 'react'
import { Howl } from 'howler'

type SoundName = 'click' | 'success' | 'stamp' | 'error'

// Using free public sound URLs. In production, replace with local assets.
const SOUND_URLS: Record<SoundName, string> = {
  click: 'https://cdn.freesound.org/previews/341/341695_5858296-lq.mp3',
  success: 'https://cdn.freesound.org/previews/270/270402_5123851-lq.mp3',
  stamp: 'https://cdn.freesound.org/previews/397/397354_4284968-lq.mp3',
  error: 'https://cdn.freesound.org/previews/142/142608_1840739-lq.mp3',
}

export function useSound(audioUnlocked: boolean) {
  const howlsRef = useRef<Partial<Record<SoundName, Howl>>>({})

  useEffect(() => {
    if (!audioUnlocked) return
    const names = Object.keys(SOUND_URLS) as SoundName[]
    names.forEach(name => {
      howlsRef.current[name] = new Howl({
        src: [SOUND_URLS[name]],
        volume: name === 'stamp' ? 0.7 : name === 'error' ? 0.4 : 0.5,
        preload: true,
      })
    })
    return () => {
      // Unload all Howl instances to free audio resources on unmount
      names.forEach(name => {
        howlsRef.current[name]?.unload()
        delete howlsRef.current[name]
      })
    }
  }, [audioUnlocked])

  const play = useCallback((name: SoundName) => {
    if (!audioUnlocked) return
    howlsRef.current[name]?.play()
  }, [audioUnlocked])

  return { play }
}
