<script setup lang="ts">
import { ref, computed } from 'vue'
import { Copy, Check } from 'lucide-vue-next'
import { useClipboard } from '../../composables/useClipboard'
import AliceButton from '../Button/Button.vue'

defineOptions({ name: 'AliceCodeBlock' })

const props = withDefaults(
  defineProps<{
    code: string
    filename?: string
    language?: string
  }>(),
  {
    filename: 'code.vue',
    language: 'vue',
  }
)

const { copyToClipboard } = useClipboard()
const showCopiedIndicator = ref(false)

async function handleCopy() {
  if (showCopiedIndicator.value) return
  const success = await copyToClipboard(props.code, 'Código copiado exitosamente')
  if (success) {
    showCopiedIndicator.value = true
    setTimeout(() => {
      showCopiedIndicator.value = false
    }, 2000)
  }
}

// Light & robust Regex-based HTML/Vue/JS syntax highlighter
function indexToLetters(num: number): string {
  let res = ''
  let temp = num
  while (temp >= 0) {
    res = String.fromCharCode((temp % 26) + 65) + res
    temp = Math.floor(temp / 26) - 1
  }
  return res
}

function highlightScript(scriptContent: string): string {
  let res = scriptContent
  const tokens: string[] = []

  // Extract double/single quoted strings using pure alphabetical tokens
  res = res.replace(/(['"])(.*?)\1/g, (match: string) => {
    const token = `___STR_TOKEN_${indexToLetters(tokens.length)}___`
    tokens.push(`<span class="text-amber-300">${match}</span>`)
    return token
  })

  // Extract comments using pure alphabetical tokens
  res = res.replace(/(\/\/.*)/g, (match: string) => {
    const token = `___STR_TOKEN_${indexToLetters(tokens.length)}___`
    tokens.push(`<span class="text-slate-500 italic">${match}</span>`)
    return token
  })

  // Highlight numbers (decimals, digits) - DO THIS FIRST before any HTML tags are inserted
  res = res.replace(/\b(\d+)\b/g, '<span class="text-orange-400">$1</span>')

  // Highlight variable declarations (const x, let y, var z)
  res = res.replace(/\b(const|let|var)\s+([a-zA-Z_$][\w_$]*)\b/g, '$1 <span class="text-sky-300 font-semibold">$2</span>')

  // Highlight keywords
  const keywords = ['const', 'let', 'var', 'import', 'from', 'return', 'default', 'export', 'type', 'interface', 'as', 'setup', 'lang']
  keywords.forEach(kw => {
    const reg = new RegExp(`\\b(${kw})\\b`, 'g')
    res = res.replace(reg, '<span class="text-pink-400 font-medium">$1</span>')
  })

  // Highlight types / builtins
  const values = ['true', 'false', 'null', 'undefined', 'string', 'number', 'boolean', 'any']
  values.forEach(val => {
    const reg = new RegExp(`\\b(${val})\\b`, 'g')
    res = res.replace(reg, '<span class="text-violet-400">$1</span>')
  })

  // Highlight object keys (e.g. id: 1, title: '...')
  res = res.replace(/\b(\w+)(?=\s*:)/g, '<span class="text-teal-400">$1</span>')

  // Highlight function calls
  res = res.replace(/\b(\w+)(?=\s*\()/g, '<span class="text-sky-400">$1</span>')

  // Highlight Capitalized names (Classes/Components)
  res = res.replace(/\b([A-Z]\w*)\b/g, '<span class="text-indigo-300 font-semibold">$1</span>')

  // Restore tokens
  for (let i = 0; i < tokens.length; i++) {
    res = res.replace(`___STR_TOKEN_${indexToLetters(i)}___`, tokens[i])
  }

  return res
}

function highlightCode(rawCode: string): string {
  let escaped = rawCode
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')

  // If there are no script or template tags, treat the whole block as pure script/typescript
  if (!escaped.includes('&lt;script') && !escaped.includes('&lt;template')) {
    return highlightScript(escaped)
  }

  // Locate the script block
  const scriptRegex = /(&lt;script[\s\S]*?&gt;)([\s\S]*?)(&lt;\/script&gt;)/gi

  let scriptBlock = ''
  let hasScript = false

  if (scriptRegex.test(escaped)) {
    hasScript = true
    escaped = escaped.replace(scriptRegex, (match: string, tagHead: string, scriptBody: string, tagTail: string) => {
      // Highlight the script block body
      const highlightedBody = highlightScript(scriptBody)

      // Highlight the script tag itself as HTML
      const highlightedHead = tagHead.replace(/(&lt;script)([\s\S]*?)(&gt;)/gi, (m: string, h: string, b: string, t: string) => {
        const processedBody = b
          .replace(/(['"])(.*?)\1/g, '___VAL_START___$2___VAL_END___')
          .replace(/([\w:-]+)(?=\s*=\s*___VAL_START___)/g, '<span class="text-emerald-400">$1</span>')
          .replace(/___VAL_START___(.*?)___VAL_END___/g, '<span class="text-amber-300">"$1"</span>')
        return `<span class="text-sky-400">${h}</span>${processedBody}<span class="text-sky-400">${t}</span>`
      })

      const highlightedTail = `<span class="text-sky-400">${tagTail}</span>`

      scriptBlock = highlightedHead + highlightedBody + highlightedTail
      return '___ALICE_SCRIPT_BLOCK_PLACEHOLDER___'
    })
  }

  const htmlTokens: string[] = []
  // Extract HTML comments first to avoid tag parsing matching them
  escaped = escaped.replace(/(&lt;!--[\s\S]*?--&gt;)/g, (match: string) => {
    const token = `___HTML_COMMENT_${htmlTokens.length}___`
    htmlTokens.push(`<span class="text-slate-500 italic">${match}</span>`)
    return token
  })

  // Also process the rest of the template code (anything outside script)
  escaped = escaped.replace(/(&lt;\/?[a-zA-Z0-9_-]*)([\s\S]*?)(&gt;)/g, (match: string, tagHead: string, tagBody: string, tagTail: string) => {
    // If the match is a script tag, skip it since we already highlighted it!
    if (/script/gi.test(tagHead)) return match

    const isAliceComponent = /&lt;\/?[A-Z]/.test(tagHead)
    const tagClass = isAliceComponent ? 'text-indigo-400 font-semibold' : 'text-sky-400'
    const highlightedHead = `<span class="${tagClass}">${tagHead}</span>`
    const highlightedTail = `<span class="${tagClass}">${tagTail}</span>`

    const attrKeys: string[] = []
    const attrVals: string[] = []
    
    let processedBody = tagBody
      // Extract strings to avoid highlighting inside string values
      .replace(/(['"])(.*?)\1/g, (m: string) => {
        const idx = attrVals.length
        attrVals.push(m)
        return `___VAL_${idx}___`
      })
      
    // Highlight key attributes (e.g. sidebar-title=...)
    processedBody = processedBody.replace(/([\w:@#-]+)(?=\s*=\s*___VAL_\d+___)/g, (m: string) => {
      const idx = attrKeys.length
      attrKeys.push(`<span class="text-emerald-400">${m}</span>`)
      return `___KEY_${idx}___`
    })

    // Highlight shorthand slots/valueless attributes like #sidebar or disabled
    processedBody = processedBody.replace(/(?<=^|\s)([\w:@#-]+)(?=\s|$)/g, (m: string) => {
      if (m.startsWith('___VAL_') || m.startsWith('___KEY_')) return m
      return `<span class="text-emerald-400">${m}</span>`
    })

    // Restore keys
    processedBody = processedBody.replace(/___KEY_(\d+)___/g, (m: string, idx: string) => {
      return attrKeys[parseInt(idx)]
    })

    // Restore values
    processedBody = processedBody.replace(/___VAL_(\d+)___/g, (m: string, idx: string) => {
      return `<span class="text-amber-300">${attrVals[parseInt(idx)]}</span>`
    })

    return highlightedHead + processedBody + highlightedTail
  })

  // Restore HTML comments
  for (let i = 0; i < htmlTokens.length; i++) {
    escaped = escaped.replace(`___HTML_COMMENT_${i}___`, htmlTokens[i])
  }

  // Restore script block if present
  if (hasScript) {
    escaped = escaped.replace('___ALICE_SCRIPT_BLOCK_PLACEHOLDER___', scriptBlock)
  }

  return escaped
}

const highlightedHtml = computed(() => highlightCode(props.code))
const lineCount = computed(() => props.code.split('\n').length)
</script>

<template>
  <div class="dark select-text w-full">
    <div class="flex flex-col bg-slate-950 rounded-xl overflow-hidden border border-slate-800 shadow-inner w-full">
      <!-- Editor Header (IDE style) -->
      <div class="flex items-center justify-between px-4 py-2.5 bg-slate-900 border-b border-slate-800 select-none">
        <!-- Dots -->
        <div class="flex items-center gap-1.5 w-1/4">
          <span class="w-3 h-3 rounded-full bg-[#ff5f56]" />
          <span class="w-3 h-3 rounded-full bg-[#ffbd2e]" />
          <span class="w-3 h-3 rounded-full bg-[#27c93f]" />
        </div>

        <!-- Filename -->
        <div class="text-xs text-slate-400 font-mono select-none text-center flex-1">
          {{ filename }}
        </div>

        <!-- Action Button inside Header -->
        <div class="flex justify-end w-1/4">
          <AliceButton
            :variant="showCopiedIndicator ? 'success' : 'primary'"
            design="ghost-subtle"
            size="sm"
            radius="md"
            :icon="showCopiedIndicator ? Check : Copy"
            @click="handleCopy"
          >
            {{ showCopiedIndicator ? 'Copiado!' : 'Copiar' }}
          </AliceButton>
        </div>
      </div>

      <!-- Editor Content (Scrollable) -->
      <div class="flex font-mono text-sm leading-relaxed p-5 text-slate-100 overflow-x-auto custom-scrollbar">
        <!-- Line Numbers -->
        <div class="text-slate-600 text-right pr-4 select-none border-r border-slate-800/80 mr-4 shrink-0 font-mono">
          <div v-for="n in lineCount" :key="n">{{ n }}</div>
        </div>
        <!-- Code Block -->
        <pre class="flex-1 whitespace-pre m-0 font-mono text-slate-300 select-text" v-html="highlightedHtml"></pre>
      </div>
    </div>
  </div>
</template>
