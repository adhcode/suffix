'use client'

import { atom, useAtom } from "jotai"

// Note: If you don't have jotai installed, run: npm install jotai
// Alternatively, you can replace this with a standard React useState hook later.
type Config = {
  selected: string | null
}

const configAtom = atom<Config>({
  selected: null,
})

export function useMail() {
  return useAtom(configAtom)
}
