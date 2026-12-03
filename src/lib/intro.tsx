import { createContext, useContext } from 'react'

export const IntroContext = createContext<{ ready: boolean }>({ ready: true })
export const useIntro = () => useContext(IntroContext)

export const ease = [0.16, 1, 0.3, 1] as const
export const easeQuart = [0.76, 0, 0.24, 1] as const
