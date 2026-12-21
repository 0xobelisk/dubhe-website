'use client'
import { useEffect, useRef } from 'react'
import { useSpaceCopy } from './copy'
import { mountSpace } from './mount-space.js'
import type { SpaceProps } from './Shared'

export function Interactions({ page, locale }: SpaceProps) {
  const copy = useSpaceCopy()
  const anchor = useRef<HTMLSpanElement>(null)
  useEffect(() => {
    const root = anchor.current?.closest('[data-space]')
    if (root) return mountSpace(root, page, copy)
  }, [page, locale, copy])
  return <span ref={anchor} hidden />
}
