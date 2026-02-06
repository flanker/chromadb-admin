'use client'

import { Badge, Box } from '@mantine/core'
import { CodeHighlight } from '@mantine/code-highlight'

type Props = {
  code: string
  language: string
  startLine?: number
}

export default function CodeDisplay({ code, language, startLine = 1 }: Props) {
  return (
    <Box>
      <Badge variant="light" size="sm" mb="xs">
        {language}
      </Badge>
      <CodeHighlight
        code={code}
        language={language}
        withCopyButton
        copyLabel="Copy code"
        copiedLabel="Copied!"
        highlightOnClient
      />
    </Box>
  )
}
