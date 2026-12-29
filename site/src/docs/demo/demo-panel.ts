import { create } from '../../dom'
import { upstreamDemoUrl, type CatalogDemo, type CatalogEntry } from '../catalog'
import { highlightedCode } from './highlight'
import { runDemoCode } from './runner'
import type { DemoDefinition } from './types'
import './demo-panel.css'

/** A migrated demo is a card: preview first, highlighted playground second. */
export function demoPanel(entry: CatalogEntry, demo: DemoDefinition): HTMLElement {
  const preview = create('div', (element) => {
    element.className = 'demo-panel-preview'
    element.append(demo.render())
  })

  const codeView = create('pre', (element) => {
    element.className = 'demo-code-view'
    element.append(highlightedCode(demo.code))
  })

  const editor = create('textarea', (element) => {
    element.className = 'demo-code-editor'
    element.value = demo.code
    element.spellcheck = false
    element.wrap = 'off'
    element.setAttribute('aria-label', `${demo.title} 代码`)
  })
  editor.hidden = true

  const error = create('p', (element) => {
    element.className = 'demo-code-error'
    element.hidden = true
  })

  const codePanel = create('section', (element) => {
    element.className = 'demo-code-panel'
    element.hidden = true
    element.append(codeView, editor, error)
  })

  const editButton = toolButton('编辑')
  const runButton = toolButton('运行')
  const resetButton = toolButton('重置')
  runButton.hidden = true
  resetButton.hidden = true

  let editing = false

  const showCode = (): void => {
    codePanel.hidden = false
    codeButton.textContent = '收起代码'
  }

  const setEditing = (next: boolean): void => {
    editing = next
    showCode()
    codeView.hidden = next
    editor.hidden = !next
    runButton.hidden = !next
    resetButton.hidden = !next
    editButton.textContent = next ? '完成' : '编辑'
    if (next) {
      editor.focus()
      editor.setSelectionRange(0, 0)
      editor.scrollLeft = 0
      editor.scrollTop = 0
    }
  }

  const codeButton = create('antdwc-button', (element) => {
    element.type = 'text'
    element.size = 'small'
    element.className = 'demo-toolbar-button'
    element.append('查看代码')
    element.addEventListener('antdwc-click', () => {
      codePanel.hidden = !codePanel.hidden
      element.textContent = codePanel.hidden ? '查看代码' : '收起代码'
    })
  })

  editButton.addEventListener('antdwc-click', () => setEditing(!editing))

  runButton.addEventListener('antdwc-click', () => {
    try {
      const node = runDemoCode(editor.value)
      preview.replaceChildren(node)
      codeView.replaceChildren(highlightedCode(editor.value))
      error.hidden = true
      error.textContent = ''
    } catch (cause) {
      error.hidden = false
      error.textContent = cause instanceof Error ? `${cause.name}: ${cause.message}` : String(cause)
    }
  })

  resetButton.addEventListener('antdwc-click', () => {
    editor.value = demo.code
    preview.replaceChildren(demo.render())
    codeView.replaceChildren(highlightedCode(demo.code))
    error.hidden = true
    error.textContent = ''
  })

  const copyButton = toolButton('复制')
  copyButton.addEventListener('antdwc-click', () => {
    void navigator.clipboard.writeText(editor.value).then(() => {
      copyButton.textContent = '已复制'
      window.setTimeout(() => {
        copyButton.textContent = '复制'
      }, 1200)
    })
  })

  const toolbar = create('div', (element) => {
    element.className = 'demo-toolbar'
    element.append(codeButton, editButton, runButton, resetButton, copyButton)
  })

  return create('antdwc-card', (element) => {
    element.className = 'demo-panel'
    // Clip inside the card's own root so the rounded border stays intact
    // instead of being clipped by the host's border-radius.
    element.styles = {root: {overflow: 'hidden'}, body: {padding: 0}}
    element.append(
      preview,
      create('div', (meta) => {
        meta.className = 'demo-panel-meta'
        meta.append(
          create('span', (element) => {
            element.className = 'demo-panel-title'
            element.append(demo.title)
          }),
          create('p', (element) => {
            element.className = 'demo-panel-description'
            element.append(demo.description)
          }),
        )
      }),
      toolbar,
      codePanel,
    )
  })
}

function toolButton(label: string): HTMLElement {
  return create('antdwc-button', (element) => {
    element.type = 'text'
    element.size = 'small'
    element.className = 'demo-toolbar-button'
    element.append(label)
  })
}

/** Missing demos stay visible as a migration ledger instead of disappearing. */
export function migrationNotice(entry: CatalogEntry, missing: CatalogDemo[]): HTMLElement | null {
  if (!missing.length) return null
  const links = missing.map((demo) =>
    create('antdwc-typography-link', (element) => {
      element.href = upstreamDemoUrl(entry, demo)
      element.target = '_blank'
      element.rel = 'noreferrer'
      element.append(demo.label)
    }),
  )
  return create('div', (element) => {
    element.className = 'demo-migration'
    element.append(
      create('antdwc-alert', (element) => {
        element.type = 'warning'
        element.showIcon = true
        element.message = `${missing.length} 个官方演示尚未迁移`
        element.setAttribute(
          'description',
          String(
            `已迁移 ${entry.migratedDemos.length}/${entry.demoCount}。下面这些仍以 Vue SFC 为唯一实现，点开可看上游源码。`,
          ),
        )
      }),
    )
    element.append(
      create('details', (element) => {
        element.className = 'demo-migration-list'
        element.append(
          create('summary', (element) => {
            element.append(`查看 ${missing.length} 个未迁移演示`)
          }),
        )
        element.append(
          create('antdwc-flex', (element) => {
            element.gap = 'small'
            element.wrap = true
            element.className = 'demo-migration-links'
            element.append(...links)
          }),
        )
      }),
    )
  })
}
