'use client'
import { useEffect, useRef } from 'react'
import { mountSpace } from './mount-space.js'
import type { SpaceProps } from './Shared'

export function Interactions({ page, locale }: SpaceProps) {
  const anchor = useRef<HTMLSpanElement>(null)
  useEffect(() => {
    const root = anchor.current?.closest('[data-space]')
    if (root) return mountSpace(root, page, locale === 'zh-CN')
  }, [page, locale])
  return <span ref={anchor} hidden />
}
