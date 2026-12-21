import { useMessages } from 'next-intl'

export type SpaceCopy = (typeof import('../../messages/en.json'))['space']

// Use the active request's catalog on the server and the same messages on hydration.
export function useSpaceCopy(): SpaceCopy {
  return useMessages().space as SpaceCopy
}
