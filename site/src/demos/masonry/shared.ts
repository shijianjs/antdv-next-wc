import type {CSSProperties} from 'vue'
import type {MasonryItemType} from 'antdv-next/dist/masonry/MasonryItem'
import {create} from '../../dom'

export const basicHeights = [150, 50, 90, 70, 110, 150, 130, 80, 50, 90, 100, 150, 60, 50, 80]

/** Same Unsplash photos as the upstream antdv-next masonry demos. */
export const unsplashImages = [
  'https://images.unsplash.com/photo-1510001618818-4b4e3d86bf0f',
  'https://images.unsplash.com/photo-1507513319174-e556268bb244',
  'https://images.unsplash.com/photo-1474181487882-5abf3f0ba6c2',
  'https://images.unsplash.com/photo-1492778297155-7be4c83960c7',
  'https://images.unsplash.com/photo-1508062878650-88b52897f298',
  'https://images.unsplash.com/photo-1506158278516-d720e72406fc',
  'https://images.unsplash.com/photo-1552203274-e3c7bd771d26',
  'https://images.unsplash.com/photo-1528163186890-de9b86b54b51',
  'https://images.unsplash.com/photo-1727423304224-6d2fd99b864c',
  'https://images.unsplash.com/photo-1675090391405-432434e23595',
  'https://images.unsplash.com/photo-1554196967-97a8602084d9',
  'https://images.unsplash.com/photo-1491961865842-98f7befd1a60',
  'https://images.unsplash.com/photo-1721728613411-d56d2ddda959',
  'https://images.unsplash.com/photo-1731901245099-20ac7f85dbaa',
  'https://images.unsplash.com/photo-1617694455303-59af55af7e58',
  'https://images.unsplash.com/photo-1709198165282-1dab551df890',
]

export const specialPhoto = 'https://images.unsplash.com/photo-1491961865842-98f7befd1a60?w=523&auto=format'

/** Upstream renders Ant Design Cards; bounded items only carry inline style, so
 *  mirror the small-card look (white surface + 1px hairline). */
export function cardStyle(height: number, extra: CSSProperties = {}): CSSProperties {
  return {
    height: `${height}px`,
    boxSizing: 'border-box',
    borderRadius: 8,
    padding: 12,
    display: 'flex',
    alignItems: 'center',
    justifyContent: 'center',
    background: '#ffffff',
    border: '1px solid #f0f0f0',
    color: 'rgba(0, 0, 0, 0.88)',
    fontSize: 14,
    ...extra,
  }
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
      ...cardStyle(height),
      ...configure?.(index, height),
    },
  }))
}

export {create}
