'use client'

import { useRef, useState } from 'react'

interface EditorProps {
  value: string
  onChange: (value: string) => void
}

export default function RichTextEditor({ value, onChange }: EditorProps) {
  const editorRef = useRef<HTMLDivElement>(null)
  const [showCodeModal, setShowCodeModal] = useState(false)
  const [showTableModal, setShowTableModal] = useState(false)
  const [codeInput, setCodeInput] = useState('')
  const [codeLanguage, setCodeLanguage] = useState('javascript')
  const [tableRows, setTableRows] = useState(3)
  const [tableCols, setTableCols] = useState(3)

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

  const insertLink = () => {
    const url = prompt('Enter URL:')
    if (url) {
      execCommand('createLink', url)
    }
  }

  const insertImage = () => {
    const url = prompt('Enter image URL:')
    if (url) {
      execCommand('insertImage', url)
    }
  }

  const insertCodeBlock = () => {
    if (codeInput.trim()) {
      const html = `<pre style="background-color: #1e293b; color: #e2e8f0; padding: 16px; border-radius: 8px; overflow-x: auto; font-family: 'Courier New', monospace; font-size: 14px; margin: 16px 0;"><code class="language-${codeLanguage}">${codeInput.replace(/</g, '&lt;').replace(/>/g, '&gt;')}</code></pre><p><br></p>`
      document.execCommand('insertHTML', false, html)
      if (editorRef.current) {
        onChange(editorRef.current.innerHTML)
      }
      setCodeInput('')
      setShowCodeModal(false)
    }
  }

  const insertTable = () => {
    let tableHTML = '<table style="width: 100%; border-collapse: collapse; margin: 16px 0;">'
    tableHTML += '<thead><tr>'
    for (let j = 0; j < tableCols; j++) {
      tableHTML += `<th style="border: 1px solid #e2e8f0; padding: 12px; background-color: #f8fafc; font-weight: 600; text-align: left;">Header ${j + 1}</th>`
    }
    tableHTML += '</tr></thead><tbody>'
    for (let i = 0; i < tableRows; i++) {
      tableHTML += '<tr>'
      for (let j = 0; j < tableCols; j++) {
        tableHTML += `<td style="border: 1px solid #e2e8f0; padding: 12px;">Cell ${i + 1}-${j + 1}</td>`
      }
      tableHTML += '</tr>'
    }
    tableHTML += '</tbody></table><p><br></p>'
    
    document.execCommand('insertHTML', false, tableHTML)
    if (editorRef.current) {
      onChange(editorRef.current.innerHTML)
    }
    setShowTableModal(false)
  }

  const insertQuote = () => {
    const html = `<blockquote style="border-left: 4px solid #6366f1; padding: 16px; margin: 16px 0; background-color: #f8fafc; font-style: italic;">Your quote here...</blockquote><p><br></p>`
    document.execCommand('insertHTML', false, html)
    if (editorRef.current) {
      onChange(editorRef.current.innerHTML)
    }
  }

  const insertHR = () => {
    document.execCommand('insertHTML', false, '<hr style="border: none; border-top: 2px solid #e2e8f0; margin: 24px 0;"><p><br></p>')
    if (editorRef.current) {
      onChange(editorRef.current.innerHTML)
    }
  }

  const insertCallout = (type: 'info' | 'warning' | 'success') => {
    const colors = {
      info: { bg: '#eff6ff', border: '#3b82f6', icon: 'ℹ️', text: '#1e40af' },
      warning: { bg: '#fffbeb', border: '#f59e0b', icon: '⚠️', text: '#92400e' },
      success: { bg: '#f0fdf4', border: '#22c55e', icon: '✅', text: '#166534' },
    }
    const c = colors[type]
    const html = `<div style="background-color: ${c.bg}; border-left: 4px solid ${c.border}; padding: 16px; margin: 16px 0; border-radius: 8px;"><span style="margin-right: 8px;">${c.icon}</span><span style="color: ${c.text};">Your ${type} message here...</span></div><p><br></p>`
    document.execCommand('insertHTML', false, html)
    if (editorRef.current) {
      onChange(editorRef.current.innerHTML)
    }
  }

  return (
    <div>
      {/* Code Modal */}
      {showCodeModal && (
        <div className="fixed inset-0 bg-black/50 flex items-center justify-center z-50 p-4">
          <div className="rounded-xl shadow-xl max-w-lg w-full p-6" style={{ backgroundColor: 'var(--bg-primary)' }}>
            <h3 className="text-lg font-bold mb-4" style={{ color: 'var(--text-primary)' }}>Insert Code Block</h3>
            <div className="mb-4">
              <label className="block text-sm font-medium mb-2" style={{ color: 'var(--text-primary)' }}>Language</label>
              <select value={codeLanguage} onChange={(e) => setCodeLanguage(e.target.value)}
                className="w-full px-4 py-2 border rounded-lg outline-none" style={{ backgroundColor: 'var(--bg-secondary)', borderColor: 'var(--border)', color: 'var(--text-primary)' }}>
                <option value="javascript">JavaScript</option>
                <option value="typescript">TypeScript</option>
                <option value="python">Python</option>
                <option value="html">HTML</option>
                <option value="css">CSS</option>
                <option value="bash">Bash</option>
                <option value="json">JSON</option>
                <option value="sql">SQL</option>
                <option value="php">PHP</option>
                <option value="java">Java</option>
                <option value="csharp">C#</option>
                <option value="cpp">C++</option>
              </select>
            </div>
            <div className="mb-4">
              <label className="block text-sm font-medium mb-2" style={{ color: 'var(--text-primary)' }}>Code</label>
              <textarea value={codeInput} onChange={(e) => setCodeInput(e.target.value)}
                className="w-full px-4 py-3 border rounded-lg outline-none font-mono text-sm" style={{ backgroundColor: '#1e293b', borderColor: 'var(--border)', color: '#e2e8f0' }}
                rows={10} placeholder="Paste your code here..." />
            </div>
            <div className="flex space-x-3">
              <button onClick={insertCodeBlock} className="flex-1 py-2 rounded-lg text-white font-medium" style={{ backgroundColor: 'var(--accent)' }}>Insert</button>
              <button onClick={() => setShowCodeModal(false)} className="flex-1 py-2 rounded-lg font-medium" style={{ backgroundColor: 'var(--bg-secondary)', color: 'var(--text-primary)' }}>Cancel</button>
            </div>
          </div>
        </div>
      )}

      {/* Table Modal */}
      {showTableModal && (
        <div className="fixed inset-0 bg-black/50 flex items-center justify-center z-50 p-4">
          <div className="rounded-xl shadow-xl max-w-sm w-full p-6" style={{ backgroundColor: 'var(--bg-primary)' }}>
            <h3 className="text-lg font-bold mb-4" style={{ color: 'var(--text-primary)' }}>Insert Table</h3>
            <div className="grid grid-cols-2 gap-4 mb-4">
              <div>
                <label className="block text-sm font-medium mb-2" style={{ color: 'var(--text-primary)' }}>Rows</label>
                <input type="number" min={1} max={20} value={tableRows} onChange={(e) => setTableRows(parseInt(e.target.value))}
                  className="w-full px-4 py-2 border rounded-lg outline-none" style={{ backgroundColor: 'var(--bg-secondary)', borderColor: 'var(--border)', color: 'var(--text-primary)' }} />
              </div>
              <div>
                <label className="block text-sm font-medium mb-2" style={{ color: 'var(--text-primary)' }}>Columns</label>
                <input type="number" min={1} max={10} value={tableCols} onChange={(e) => setTableCols(parseInt(e.target.value))}
                  className="w-full px-4 py-2 border rounded-lg outline-none" style={{ backgroundColor: 'var(--bg-secondary)', borderColor: 'var(--border)', color: 'var(--text-primary)' }} />
              </div>
            </div>
            <div className="flex space-x-3">
              <button onClick={insertTable} className="flex-1 py-2 rounded-lg text-white font-medium" style={{ backgroundColor: 'var(--accent)' }}>Insert</button>
              <button onClick={() => setShowTableModal(false)} className="flex-1 py-2 rounded-lg font-medium" style={{ backgroundColor: 'var(--bg-secondary)', color: 'var(--text-primary)' }}>Cancel</button>
            </div>
          </div>
        </div>
      )}

      {/* Toolbar */}
      <div className="border rounded-t-lg p-2 flex flex-wrap gap-1" style={{ backgroundColor: 'var(--bg-tertiary)', borderColor: 'var(--border)' }}>
        {/* Text Formatting */}
        <button type="button" onClick={() => execCommand('bold')} className="p-2 rounded hover:opacity-80 font-bold text-sm" title="Bold (Ctrl+B)" style={{ color: 'var(--text-primary)' }}>B</button>
        <button type="button" onClick={() => execCommand('italic')} className="p-2 rounded hover:opacity-80 italic text-sm" title="Italic (Ctrl+I)" style={{ color: 'var(--text-primary)' }}>I</button>
        <button type="button" onClick={() => execCommand('underline')} className="p-2 rounded hover:opacity-80 underline text-sm" title="Underline (Ctrl+U)" style={{ color: 'var(--text-primary)' }}>U</button>
        <button type="button" onClick={() => execCommand('strikeThrough')} className="p-2 rounded hover:opacity-80 line-through text-sm" title="Strikethrough" style={{ color: 'var(--text-primary)' }}>S</button>
        
        <div className="w-px mx-1" style={{ backgroundColor: 'var(--border)' }} />
        
        {/* Headings */}
        <button type="button" onClick={() => execCommand('formatBlock', 'h1')} className="p-2 rounded hover:opacity-80 text-xs font-bold" title="Heading 1" style={{ color: 'var(--text-primary)' }}>H1</button>
        <button type="button" onClick={() => execCommand('formatBlock', 'h2')} className="p-2 rounded hover:opacity-80 text-xs font-bold" title="Heading 2" style={{ color: 'var(--text-primary)' }}>H2</button>
        <button type="button" onClick={() => execCommand('formatBlock', 'h3')} className="p-2 rounded hover:opacity-80 text-xs font-bold" title="Heading 3" style={{ color: 'var(--text-primary)' }}>H3</button>
        <button type="button" onClick={() => execCommand('formatBlock', 'h4')} className="p-2 rounded hover:opacity-80 text-xs font-bold" title="Heading 4" style={{ color: 'var(--text-primary)' }}>H4</button>
        <button type="button" onClick={() => execCommand('formatBlock', 'p')} className="p-2 rounded hover:opacity-80 text-xs" title="Paragraph" style={{ color: 'var(--text-primary)' }}>P</button>
        
        <div className="w-px mx-1" style={{ backgroundColor: 'var(--border)' }} />
        
        {/* Lists */}
        <button type="button" onClick={() => execCommand('insertUnorderedList')} className="p-2 rounded hover:opacity-80" title="Bullet List" style={{ color: 'var(--text-primary)' }}>
          <svg className="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 6h16M4 12h16M4 18h16" /></svg>
        </button>
        <button type="button" onClick={() => execCommand('insertOrderedList')} className="p-2 rounded hover:opacity-80" title="Numbered List" style={{ color: 'var(--text-primary)' }}>
          <svg className="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 6h16M4 10h16M4 14h16M4 18h16" /></svg>
        </button>
        
        <div className="w-px mx-1" style={{ backgroundColor: 'var(--border)' }} />
        
        {/* Alignment */}
        <button type="button" onClick={() => execCommand('justifyLeft')} className="p-2 rounded hover:opacity-80" title="Align Left" style={{ color: 'var(--text-primary)' }}>
          <svg className="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 6h16M4 12h10M4 18h14" /></svg>
        </button>
        <button type="button" onClick={() => execCommand('justifyCenter')} className="p-2 rounded hover:opacity-80" title="Align Center" style={{ color: 'var(--text-primary)' }}>
          <svg className="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 6h16M7 12h10M5 18h14" /></svg>
        </button>
        <button type="button" onClick={() => execCommand('justifyRight')} className="p-2 rounded hover:opacity-80" title="Align Right" style={{ color: 'var(--text-primary)' }}>
          <svg className="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 6h16M10 12h10M6 18h14" /></svg>
        </button>
        
        <div className="w-px mx-1" style={{ backgroundColor: 'var(--border)' }} />
        
        {/* Insert Elements */}
        <button type="button" onClick={insertLink} className="p-2 rounded hover:opacity-80" title="Insert Link" style={{ color: 'var(--text-primary)' }}>
          <svg className="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13.828 10.172a4 4 0 00-5.656 0l-4 4a4 4 0 105.656 5.656l1.102-1.101m-.758-4.899a4 4 0 005.656 0l4-4a4 4 0 00-5.656-5.656l-1.1 1.1" /></svg>
        </button>
        <button type="button" onClick={insertImage} className="p-2 rounded hover:opacity-80" title="Insert Image" style={{ color: 'var(--text-primary)' }}>
          <svg className="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 16l4.586-4.586a2 2 0 012.828 0L16 16m-2-2l1.586-1.586a2 2 0 012.828 0L20 14m-6-6h.01M6 20h12a2 2 0 002-2V6a2 2 0 00-2-2H6a2 2 0 00-2 2v12a2 2 0 002 2z" /></svg>
        </button>
        
        <div className="w-px mx-1" style={{ backgroundColor: 'var(--border)' }} />
        
        {/* Code & Table */}
        <button type="button" onClick={() => setShowCodeModal(true)} className="p-2 rounded hover:opacity-80 text-xs font-mono" title="Insert Code Block" style={{ color: 'var(--text-primary)', backgroundColor: 'var(--bg-secondary)' }}>{'<>'}</button>
        <button type="button" onClick={() => setShowTableModal(true)} className="p-2 rounded hover:opacity-80" title="Insert Table" style={{ color: 'var(--text-primary)' }}>
          <svg className="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 10h18M3 14h18m-9-4v8m-7 0h14a2 2 0 002-2V8a2 2 0 00-2-2H5a2 2 0 00-2 2v8a2 2 0 002 2z" /></svg>
        </button>
        
        <div className="w-px mx-1" style={{ backgroundColor: 'var(--border)' }} />
        
        {/* Special Elements */}
        <button type="button" onClick={insertQuote} className="p-2 rounded hover:opacity-80 text-xs" title="Blockquote" style={{ color: 'var(--text-primary)' }}>&ldquo;</button>
        <button type="button" onClick={insertHR} className="p-2 rounded hover:opacity-80 text-xs" title="Horizontal Rule" style={{ color: 'var(--text-primary)' }}>—</button>
        
        <div className="w-px mx-1" style={{ backgroundColor: 'var(--border)' }} />
        
        {/* Callouts */}
        <button type="button" onClick={() => insertCallout('info')} className="p-2 rounded hover:opacity-80 text-xs" title="Info Callout" style={{ color: '#3b82f6' }}>ℹ️</button>
        <button type="button" onClick={() => insertCallout('warning')} className="p-2 rounded hover:opacity-80 text-xs" title="Warning Callout" style={{ color: '#f59e0b' }}>⚠️</button>
        <button type="button" onClick={() => insertCallout('success')} className="p-2 rounded hover:opacity-80 text-xs" title="Success Callout" style={{ color: '#22c55e' }}>✅</button>
        
        <div className="w-px mx-1" style={{ backgroundColor: 'var(--border)' }} />
        
        {/* Clear */}
        <button type="button" onClick={() => execCommand('removeFormat')} className="p-2 rounded hover:opacity-80 text-xs" title="Clear Formatting" style={{ color: '#ef4444' }}>Clear</button>
      </div>
      
      {/* Editor */}
      <div
        ref={editorRef}
        contentEditable
        onInput={handleInput}
        className="border border-t-0 rounded-b-lg p-4 min-h-[400px] focus:outline-none prose prose-sm max-w-none"
        style={{ 
          backgroundColor: 'var(--bg-primary)', 
          borderColor: 'var(--border)', 
          color: 'var(--text-primary)',
          minHeight: '400px'
        }}
        suppressContentEditableWarning
      />
    </div>
  )
}
