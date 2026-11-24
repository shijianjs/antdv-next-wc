import { create } from '../../dom'
import type { DemoDefinition } from '../../docs/demo/types'

const code = `return create('antdwc-qrcode', element => {
  element.value = 'https://ant.design'
  element.status = 'loading'
  element.classes = {
    root: 'qr-semantic-root',
    cover: 'qr-semantic-cover',
  }
  element.styles = {
    root: { border: '1px solid #b7eb8f', borderRadius: '10px', padding: '10px', background: '#f6ffed' },
    cover: { color: '#389e0d', fontWeight: '600' },
  }
})`

/** Loading keeps the cover on screen so both semantic segments are visible. */
export const semanticQrCodeDemo: DemoDefinition = {
  component: 'qr-code',
  slug: '_semantic',
  title: '语义 DOM',
  description: 'root 与 cover 两段语义；loading 状态让覆盖层保持可见。',
  code,
  render: () => create('antdwc-qrcode', (element) => {
    element.value = 'https://ant.design'
    element.status = 'loading'
    element.classes = {
      root: 'qr-semantic-root',
      cover: 'qr-semantic-cover',
    }
    element.styles = {
      root: { border: '1px solid #b7eb8f', borderRadius: '10px', padding: '10px', background: '#f6ffed' },
      cover: { color: '#389e0d', fontWeight: '600' },
    }
  }),
}
