import Prism from 'prismjs'
import 'prismjs/components/prism-typescript'

type PrismToken =
  | string
  | { type: string; content: PrismToken | PrismToken[]; alias?: string | string[] }

/** Tokenize code into spans; never parses an HTML string. */
export function highlightedCode(code: string): DocumentFragment {
  const grammar = Prism.languages.typescript ?? Prism.languages.javascript
  if (!grammar) throw new Error('Prism TypeScript grammar is not loaded')
  const tokens = Prism.tokenize(code, grammar) as PrismToken[]
  const fragment = document.createDocumentFragment()
  appendTokens(fragment, tokens)
  return fragment
}

function appendTokens(parent: Element | DocumentFragment, input: PrismToken | PrismToken[]): void {
  if (typeof input === 'string') {
    parent.append(input)
    return
  }
  if (Array.isArray(input)) {
    for (const token of input) appendTokens(parent, token)
    return
  }
  const span = document.createElement('span')
  const alias = input.alias
    ? ` ${Array.isArray(input.alias) ? input.alias.join(' ') : input.alias}`
    : ''
  span.className = `token ${input.type}${alias}`
  appendTokens(span, input.content)
  parent.append(span)
}
