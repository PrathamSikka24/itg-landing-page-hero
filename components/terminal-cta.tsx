"use client"

import { useState } from "react"
import { Check, Copy, Terminal } from "lucide-react"

export function TerminalCTA() {
  const [copied, setCopied] = useState(false)
  const command = "curl -sSL keploy.io/install | bash"

  const handleCopy = async () => {
    try {
      await navigator.clipboard.writeText(command)
      setCopied(true)
      setTimeout(() => setCopied(false), 2000)
    } catch {
      const textArea = document.createElement("textarea")
      textArea.value = command
      document.body.appendChild(textArea)
      textArea.select()
      document.execCommand("copy")
      document.body.removeChild(textArea)
      setCopied(true)
      setTimeout(() => setCopied(false), 2000)
    }
  }

  return (
    <div className="group relative w-full max-w-xl">
      <div className="relative flex items-center gap-3 rounded-lg border border-slate-200 bg-slate-900 px-4 py-3 shadow-lg">
        <Terminal className="h-4 w-4 shrink-0 text-green-400" aria-hidden="true" />
        <span className="text-sm text-green-400/70" aria-hidden="true">
          $
        </span>
        <code className="flex-1 truncate font-mono text-sm text-green-400">
          {command}
        </code>
        <button
          onClick={handleCopy}
          className="flex shrink-0 items-center gap-1.5 rounded-md border border-slate-700 bg-slate-800 px-2.5 py-1.5 text-xs text-slate-300 transition-all hover:border-orange-500/50 hover:text-white focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring"
          aria-label={copied ? "Copied to clipboard" : "Copy install command to clipboard"}
        >
          {copied ? (
            <>
              <Check className="h-3.5 w-3.5 text-emerald-400" />
              <span className="text-emerald-400">Copied</span>
            </>
          ) : (
            <>
              <Copy className="h-3.5 w-3.5" />
              <span>Copy</span>
            </>
          )}
        </button>
      </div>
    </div>
  )
}
