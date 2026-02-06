'use client'

import remarkGfm from 'remark-gfm'
import ReactMarkdown from 'react-markdown'
import { TypographyStylesProvider, Code } from '@mantine/core'
import { CodeHighlight } from '@mantine/code-highlight'

type Props = {
  content: string
}

export default function MarkdownDisplay({ content }: Props) {
  return (
    <TypographyStylesProvider>
      <ReactMarkdown
        remarkPlugins={[remarkGfm]}
        components={{
          code(props) {
            const { children, className, ...rest } = props
            const match = /language-(\w+)/.exec(className || '')
            const codeString = String(children).replace(/\n$/, '')
            const isInline = !match && !codeString.includes('\n')

            if (!isInline && match) {
              return <CodeHighlight code={codeString} language={match[1]} />
            }

            if (!isInline) {
              return <CodeHighlight code={codeString} language="text" />
            }

            return <Code {...rest}>{children}</Code>
          },
        }}
      >
        {content}
      </ReactMarkdown>
    </TypographyStylesProvider>
  )
}
