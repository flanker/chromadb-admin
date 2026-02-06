'use client'

import { Text } from '@mantine/core'

import MarkdownDisplay from './MarkdownDisplay'
import CodeDisplay from './CodeDisplay'

import type { Record } from '@/lib/types'

type Props = {
  document: string
  metadata: Record['metadata']
}

export default function DocumentDisplay({ document, metadata }: Props) {
  if (!document || document.trim() === '') {
    return (
      <Text c="dimmed" fs="italic">
        No content
      </Text>
    )
  }

  const language = typeof metadata?.language === 'string' ? metadata.language : undefined
  const startLine = typeof metadata?.startLine === 'number' ? metadata.startLine : 1

  if (language) {
    return <CodeDisplay code={document} language={language} startLine={startLine} />
  }

  return <MarkdownDisplay content={document} />
}
