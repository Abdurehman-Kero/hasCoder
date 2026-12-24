import { Fragment } from 'react'
import { motion } from 'framer-motion'

const KEYWORDS = new Set([
  'def', 'return', 'for', 'in', 'if', 'elif', 'else', 'while', 'import', 'from', 'and', 'or', 'not', 'True', 'False', 'None', 'range',
])
const BUILTINS = new Set(['print', 'len', 'input', 'int', 'str', 'float', 'list', 'sum', 'min', 'max'])

/** tiny Python highlighter — good enough for short teaching snippets */
function highlight(line: string) {
  const out: React.ReactNode[] = []
  const re = /(#.*$)|("[^"]*"|'[^']*')|(\b\d+(?:\.\d+)?\b)|([A-Za-z_]\w*)|(\s+|.)/g
  let m: RegExpExecArray | null
  let k = 0
  while ((m = re.exec(line))) {
    const [tok, comment, str, num, word] = m
    const key = k++
    if (comment) out.push(<span key={key} className="text-neutral-500 italic">{tok}</span>)
    else if (str) out.push(<span key={key} className="text-[#ffb066]">{tok}</span>)
    else if (num) out.push(<span key={key} className="text-[#7be0b0]">{tok}</span>)
    else if (word && KEYWORDS.has(word)) out.push(<span key={key} className="text-[#ff7b72]">{tok}</span>)
    else if (word && BUILTINS.has(word)) out.push(<span key={key} className="text-[#79c0ff]">{tok}</span>)
    else out.push(<Fragment key={key}>{tok}</Fragment>)
  }
  return out
}

interface Props {
  filename: string
  code: string
  output?: string
  className?: string
}

export default function CodeWindow({ filename, code, output, className = '' }: Props) {
  const lines = code.split('\n')
  return (
    <div className={`overflow-hidden rounded-2xl border border-navy/10 bg-navy-dark shadow-xl ${className}`}>
      <div className="flex items-center gap-2 border-b border-white/10 bg-white/5 px-4 py-3">
        {/* traffic lights in the Ethiopian flag colours */}
        <span className="h-3 w-3 rounded-full bg-[#e53935]" />
        <span className="h-3 w-3 rounded-full bg-secondary" />
        <span className="h-3 w-3 rounded-full bg-primary-light" />
        <span className="ml-3 font-mono text-xs text-neutral-400">{filename}</span>
      </div>
      <pre className="overflow-x-auto px-4 py-4 font-mono text-[13px] leading-6 text-neutral-200 sm:px-5 sm:text-sm" aria-label={`Python code: ${filename}`}>
        <code>
          {lines.map((line, i) => (
            <motion.div
              key={i}
              initial={{ opacity: 0, x: -8 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ delay: i * 0.06, duration: 0.3 }}
              className="flex"
            >
              <span className="mr-4 w-5 shrink-0 text-right text-neutral-600 select-none">{i + 1}</span>
              <span className="whitespace-pre">{highlight(line) || ' '}</span>
            </motion.div>
          ))}
        </code>
      </pre>
      {output && (
        <div className="border-t border-white/10 bg-navy-dark/60 px-4 py-3 font-mono text-[13px] whitespace-pre-line text-[#7be0b0] sm:px-5 sm:text-sm">
          <span className="mr-2 text-neutral-500 select-none">&gt;&gt;&gt;</span>
          {output}
          <span className="caret ml-1 inline-block h-4 w-2 translate-y-0.5 bg-[#7be0b0]" />
        </div>
      )}
    </div>
  )
}
