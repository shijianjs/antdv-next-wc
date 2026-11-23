import type {CSSProperties} from 'vue'
import type {MasonryItemType} from 'antdv-next/dist/masonry/MasonryItem'
import {create} from '../../dom'

export const photoCode = `const photo = (height, from, to, label) => {
  const svg = '<svg xmlns="http://www.w3.org/2000/svg" width="523" height="' + height + '">' +
    '<defs><linearGradient id="g" x1="0" y1="0" x2="1" y2="1">' +
    '<stop offset="0" stop-color="' + from + '"/><stop offset="1" stop-color="' + to + '"/>' +
    '</linearGradient></defs><rect width="523" height="' + height + '" fill="url(#g)"/>' +
    '<text x="28" y="' + Math.round(height / 2) + '" fill="rgba(255,255,255,.92)" ' +
    'font-family="sans-serif" font-size="34" font-weight="600">' + label + '</text></svg>'
  return 'data:image/svg+xml;charset=utf-8,' + encodeURIComponent(svg)
}
`

export function photo(height: number, from: string, to: string, label: string): string {
  const svg =
    `<svg xmlns="http://www.w3.org/2000/svg" width="523" height="${height}">` +
    `<defs><linearGradient id="g" x1="0" y1="0" x2="1" y2="1">` +
    `<stop offset="0" stop-color="${from}"/><stop offset="1" stop-color="${to}"/>` +
    `</linearGradient></defs><rect width="523" height="${height}" fill="url(#g)"/>` +
    `<text x="28" y="${Math.round(height / 2)}" fill="rgba(255,255,255,.92)" ` +
    `font-family="sans-serif" font-size="34" font-weight="600">${label}</text></svg>`
  return `data:image/svg+xml;charset=utf-8,${encodeURIComponent(svg)}`
}

export const palette = [
  ['#364d79', '#1677ff'],
  ['#1677ff', '#13c2c2'],
  ['#13c2c2', '#52c41a'],
  ['#722ed1', '#eb2f96'],
  ['#fa8c16', '#faad14'],
] as const

export function tileStyle(height: number, index: number, image = ''): CSSProperties {
  const [from, to] = palette[index % palette.length]!
  const base: CSSProperties = {
    height: `${height}px`,
    boxSizing: 'border-box',
    borderRadius: 8,
    padding: 12,
    overflow: 'hidden',
    color: '#fff',
    fontWeight: 600,
    background: `linear-gradient(135deg, ${from}, ${to})`,
  }
  return image ? {...base, backgroundImage: `url("${image}")`, backgroundSize: 'cover', backgroundPosition: 'center'} : base
}

export function masonryItems(
  heights: number[],
  configure?: (index: number, height: number) => Record<string, unknown>,
): MasonryItemType[] {
  return heights.map((height, index) => ({
    key: `item-${index}`,
    data: height,
    children: String(index + 1),
    style: {
      ...tileStyle(height, index),
      ...configure?.(index, height),
    },
  }))
}

export const basicHeights = [150, 50, 90, 70, 110, 150, 130, 80, 50, 90, 100, 150, 60, 50, 80]

export {create}
