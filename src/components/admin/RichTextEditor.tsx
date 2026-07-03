'use client'

import { useRef, useState } from 'react'

interface RichTextEditorProps {
  value: string
  onChange: (value: string) => void
  placeholder?: string
}

export default function RichTextEditor({ value, onChange, placeholder = 'Write your content...' }: RichTextEditorProps) {
  const editorRef = useRef<HTMLDivElement>(null)
  const [isFullscreen, setIsFullscreen] = useState(false)

  const execCommand = (command: string, value?: string) => {
    document.execCommand(command, false, value)
    if (editorRef.current) {
      onChange(editorRef.current.innerHTML)
    }
  }

  const handleInput = () => {
    if (editorRef.current) {
      onChange(editorRef.current.innerHTML)
    }
  }

  const toolbarButtons = [
    { label: 'B', command: 'bold', title: 'Bold' },
    { label: 'I', command: 'italic', title: 'Italic' },
    { label: 'U', command: 'underline', title: 'Underline' },
    { label: 'S', command: 'strikeThrough', title: 'Strikethrough' },
    { label: 'H1', command: 'formatBlock', value: 'h1', title: 'Heading 1' },
    { label: 'H2', command: 'formatBlock', value: 'h2', title: 'Heading 2' },
    { label: 'H3', command: 'formatBlock', value: 'h3', title: 'Heading 3' },
    { label: '¶', command: 'formatBlock', value: 'p', title: 'Paragraph' },
    { label: '•', command: 'insertUnorderedList', title: 'Bullet List' },
    { label: '1.', command: 'insertOrderedList', title: 'Numbered List' },
    { label: '❝', command: 'formatBlock', value: 'blockquote', title: 'Quote' },
    { label: '</>', command: 'formatBlock', value: 'pre', title: 'Code Block' },
    { label: '🔗', command: 'createLink', title: 'Link' },
    { label: '—', command: 'insertHorizontalRule', title: 'Horizontal Rule' },
  ]

  const handleLink = () => {
    const url = prompt('Enter URL:')
    if (url) execCommand('createLink', url)
  }

  return (
    <div className={`bg-slate-900 border border-slate-600 rounded-lg overflow-hidden ${isFullscreen ? 'fixed inset-4 z-50' : ''}`}>
      <div className="flex flex-wrap gap-1 p-2 border-b border-slate-700 bg-slate-800">
        {toolbarButtons.map((btn) => (
          <button
            key={btn.label}
            type="button"
            onClick={() => btn.command === 'createLink' ? handleLink() : execCommand(btn.command, btn.value)}
            title={btn.title}
            className="px-3 py-1.5 text-sm font-medium text-slate-300 hover:bg-slate-700 hover:text-white rounded transition-colors"
          >
            {btn.label}
          </button>
        ))}
        <div className="ml-auto">
          <button
            type="button"
            onClick={() => setIsFullscreen(!isFullscreen)}
            className="px-3 py-1.5 text-sm text-slate-400 hover:text-white"
          >
            {isFullscreen ? '⊡' : '⊞'}
          </button>
        </div>
      </div>

      <div
        ref={editorRef}
        contentEditable
        onInput={handleInput}
        dangerouslySetInnerHTML={{ __html: value }}
        data-placeholder={placeholder}
        className="prose prose-invert max-w-none p-6 min-h-[300px] focus:outline-none text-slate-200 [&:empty]:before:content-[attr(data-placeholder)] [&:empty]:before:text-slate-500"
      />
    </div>
  )
}
