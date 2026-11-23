import { create, slot } from '../../dom'
import type { DemoDefinition } from '../../docs/demo/types'
import './input-demo.css'

const parts = ['root', 'prefix', 'input', 'suffix', 'count', 'clear'] as const

const code = `const parts = ['root', 'prefix', 'input', 'suffix', 'count', 'clear']
const legend = () =>
  create('antdwc-flex', row => {
    row.wrap = true
    row.gap = 'small'
    for (const part of parts) {
      row.append(create('span', chip => {
        chip.className = 'input-demo-legend-chip'
        chip.append(
          create('span', dot => {
            dot.className = 'input-demo-swatch input-demo-swatch-' + part
          }),
          part,
        )
      }))
    }
  })

const input = create('antdwc-input', element => {
  element.defaultValue = 'Hello, Antdv-Next'
  element.showCount = true
  element.allowClear = true
  element.className = 'input-demo-control'
  element.styles = {
    root: { outline: '2px solid #1677ff', outlineOffset: '1px' },
    prefix: { color: '#52c41a' },
    input: { backgroundColor: '#fffbe6' },
    suffix: { color: '#13c2c2' },
    count: { color: '#eb2f96' },
    clear: { color: '#722ed1' },
  }
  element.append(
    slot('prefix', create('span', glyph => {
      glyph.className = 'input-demo-glyph'
      glyph.append('@')
    })),
    slot('suffix', create('span', glyph => {
      glyph.className = 'input-demo-glyph'
      glyph.append('i')
    })),
  )
})

return create('antdwc-flex', element => {
  element.vertical = true
  element.gap = 'large'
  element.append(legend(), input)
})`

/** Semantic map: each named node is outlined and listed above the input. */
export const semanticInputDemo: DemoDefinition = {
  component: 'input',
  slug: '_semantic',
  title: '语义化结构',
  description: 'root / prefix / input / suffix / count / clear 六个语义节点用 styles 高亮。',
  code,
  render: () => {
    const legend = () =>
      create('antdwc-flex', (row) => {
        row.wrap = true
        row.gap = 'small'
        for (const part of parts) {
          row.append(
            create('span', (chip) => {
              chip.className = 'input-demo-legend-chip'
              chip.append(
                create('span', (dot) => {
                  dot.className = `input-demo-swatch input-demo-swatch-${part}`
                }),
                part,
              )
            }),
          )
        }
      })
    const input = create('antdwc-input', (element) => {
      element.defaultValue = 'Hello, Antdv-Next'
      element.showCount = true
      element.allowClear = true
      element.className = 'input-demo-control'
      element.styles = {
        root: { outline: '2px solid #1677ff', outlineOffset: '1px' },
        prefix: { color: '#52c41a' },
        input: { backgroundColor: '#fffbe6' },
        suffix: { color: '#13c2c2' },
        count: { color: '#eb2f96' },
        clear: { color: '#722ed1' },
      }
      element.append(
        slot(
          'prefix',
          create('span', (glyph) => {
            glyph.className = 'input-demo-glyph'
            glyph.append('@')
          }),
        ),
        slot(
          'suffix',
          create('span', (glyph) => {
            glyph.className = 'input-demo-glyph'
            glyph.append('i')
          }),
        ),
      )
    })
    return create('antdwc-flex', (element) => {
      element.vertical = true
      element.gap = 'large'
      element.append(legend(), input)
    })
  },
}

const textareaCode = `const parts = ['root', 'textarea', 'count']
const legend = () => create('antdwc-flex', row => {
  row.wrap = true
  row.gap = 'small'
  for (const part of parts) {
    row.append(create('span', chip => {
      chip.className = 'input-demo-legend-chip'
      chip.append(create('span', dot => {
        dot.className = 'input-demo-swatch input-demo-swatch-' + part
      }), part)
    }))
  }
})

return create('antdwc-flex', element => {
  element.vertical = true
  element.gap = 'large'
  element.append(legend(), create('antdwc-textarea', textarea => {
    textarea.defaultValue = 'Hello, Antdv-Next'
    textarea.maxlength = 100
    textarea.showCount = true
    textarea.className = 'input-demo-textarea'
    textarea.styles = {
      root: { outline: '2px solid #1677ff', outlineOffset: '1px' },
      textarea: { backgroundColor: '#fffbe6' },
      count: { color: '#eb2f96' },
    }
  }))
})`

/** TextArea keeps its own semantic names: root, textarea, count. */
export const semanticTextareaInputDemo: DemoDefinition = {
  component: 'input',
  slug: '_semantic-textarea',
  title: 'TextArea 语义化结构',
  description: 'TextArea 只有 root / textarea / count 三个语义节点。',
  code: textareaCode,
  render: () => {
    const textareaParts = ['root', 'textarea', 'count'] as const
    const legend = () =>
      create('antdwc-flex', (row) => {
        row.wrap = true
        row.gap = 'small'
        for (const part of textareaParts) {
          row.append(
            create('span', (chip) => {
              chip.className = 'input-demo-legend-chip'
              chip.append(
                create('span', (dot) => {
                  dot.className = `input-demo-swatch input-demo-swatch-${part}`
                }),
                part,
              )
            }),
          )
        }
      })
    return create('antdwc-flex', (element) => {
      element.vertical = true
      element.gap = 'large'
      element.append(
        legend(),
        create('antdwc-textarea', (textarea) => {
          textarea.defaultValue = 'Hello, Antdv-Next'
          textarea.maxlength = 100
          textarea.showCount = true
          textarea.className = 'input-demo-textarea'
          textarea.styles = {
            root: { outline: '2px solid #1677ff', outlineOffset: '1px' },
            textarea: { backgroundColor: '#fffbe6' },
            count: { color: '#eb2f96' },
          }
        }),
      )
    })
  },
}

const searchCode = `const parts = ['root', 'prefix', 'input', 'suffix', 'count', 'button']
const legend = () => create('antdwc-flex', row => {
  row.wrap = true
  row.gap = 'small'
  for (const part of parts) {
    row.append(create('span', chip => {
      chip.className = 'input-demo-legend-chip'
      chip.append(create('span', dot => {
        dot.className = 'input-demo-swatch input-demo-swatch-' + part
      }), part)
    }))
  }
})

const input = create('antdwc-input-search', element => {
  element.defaultValue = 'Hello, Antdv-Next'
  element.enterButton = 'Searching...'
  element.loading = true
  element.showCount = true
  element.className = 'input-demo-search'
  element.styles = {
    root: { outline: '2px solid #1677ff', outlineOffset: '1px' },
    prefix: { color: '#52c41a' },
    input: { backgroundColor: '#fffbe6' },
    suffix: { color: '#13c2c2' },
    count: { color: '#eb2f96' },
    button: {
      root: { borderColor: '#722ed1' },
      content: { color: '#722ed1' },
    },
  }
  element.append(
    slot('prefix', create('span', glyph => {
      glyph.className = 'input-demo-glyph'
      glyph.append('@')
    })),
    slot('suffix', create('span', glyph => {
      glyph.className = 'input-demo-glyph'
      glyph.append('i')
    })),
  )
})

return create('antdwc-flex', element => {
  element.vertical = true
  element.gap = 'large'
  element.append(legend(), input)
})`

/** Search adds a nested button group to the Input semantics. */
export const semanticSearchInputDemo: DemoDefinition = {
  component: 'input',
  slug: '_semantic-search',
  title: 'Search 语义化结构',
  description: 'Search 在 Input 语义外增加 button.root / button.icon / button.content。',
  code: searchCode,
  render: () => {
    const searchParts = ['root', 'prefix', 'input', 'suffix', 'count', 'button'] as const
    const legend = () =>
      create('antdwc-flex', (row) => {
        row.wrap = true
        row.gap = 'small'
        for (const part of searchParts) {
          row.append(
            create('span', (chip) => {
              chip.className = 'input-demo-legend-chip'
              chip.append(
                create('span', (dot) => {
                  dot.className = `input-demo-swatch input-demo-swatch-${part}`
                }),
                part,
              )
            }),
          )
        }
      })
    const input = create('antdwc-input-search', (element) => {
      element.defaultValue = 'Hello, Antdv-Next'
      element.enterButton = 'Searching...'
      element.loading = true
      element.showCount = true
      element.className = 'input-demo-search'
      element.styles = {
        root: { outline: '2px solid #1677ff', outlineOffset: '1px' },
        prefix: { color: '#52c41a' },
        input: { backgroundColor: '#fffbe6' },
        suffix: { color: '#13c2c2' },
        count: { color: '#eb2f96' },
        button: {
          root: { borderColor: '#722ed1' },
          content: { color: '#722ed1' },
        },
      }
      element.append(
        slot(
          'prefix',
          create('span', (glyph) => {
            glyph.className = 'input-demo-glyph'
            glyph.append('@')
          }),
        ),
        slot(
          'suffix',
          create('span', (glyph) => {
            glyph.className = 'input-demo-glyph'
            glyph.append('i')
          }),
        ),
      )
    })
    return create('antdwc-flex', (element) => {
      element.vertical = true
      element.gap = 'large'
      element.append(legend(), input)
    })
  },
}

const passwordCode = `const parts = ['root', 'prefix', 'input', 'suffix', 'count']
const legend = () => create('antdwc-flex', row => {
  row.wrap = true
  row.gap = 'small'
  for (const part of parts) {
    row.append(create('span', chip => {
      chip.className = 'input-demo-legend-chip'
      chip.append(create('span', dot => {
        dot.className = 'input-demo-swatch input-demo-swatch-' + part
      }), part)
    }))
  }
})

const input = create('antdwc-input-password', element => {
  element.defaultValue = 'Hello, Antdv-Next'
  element.showCount = true
  element.className = 'input-demo-control'
  element.styles = {
    root: { outline: '2px solid #1677ff', outlineOffset: '1px' },
    prefix: { color: '#52c41a' },
    input: { backgroundColor: '#fffbe6' },
    suffix: { color: '#13c2c2' },
    count: { color: '#eb2f96' },
  }
  element.append(
    slot('prefix', create('span', glyph => {
      glyph.className = 'input-demo-glyph'
      glyph.append('@')
    })),
    slot('suffix', create('span', glyph => {
      glyph.className = 'input-demo-glyph'
      glyph.append('i')
    })),
  )
})

return create('antdwc-flex', element => {
  element.vertical = true
  element.gap = 'large'
  element.append(legend(), input)
})`

/** Password shares Input's semantic names and adds its own visibility toggle. */
export const semanticPasswordInputDemo: DemoDefinition = {
  component: 'input',
  slug: '_semantic-password',
  title: 'Password 语义化结构',
  description: 'Password 沿用 root / prefix / input / suffix / count 语义。',
  code: passwordCode,
  render: () => {
    const passwordParts = ['root', 'prefix', 'input', 'suffix', 'count'] as const
    const legend = () =>
      create('antdwc-flex', (row) => {
        row.wrap = true
        row.gap = 'small'
        for (const part of passwordParts) {
          row.append(
            create('span', (chip) => {
              chip.className = 'input-demo-legend-chip'
              chip.append(
                create('span', (dot) => {
                  dot.className = `input-demo-swatch input-demo-swatch-${part}`
                }),
                part,
              )
            }),
          )
        }
      })
    const input = create('antdwc-input-password', (element) => {
      element.defaultValue = 'Hello, Antdv-Next'
      element.showCount = true
      element.className = 'input-demo-control'
      element.styles = {
        root: { outline: '2px solid #1677ff', outlineOffset: '1px' },
        prefix: { color: '#52c41a' },
        input: { backgroundColor: '#fffbe6' },
        suffix: { color: '#13c2c2' },
        count: { color: '#eb2f96' },
      }
      element.append(
        slot(
          'prefix',
          create('span', (glyph) => {
            glyph.className = 'input-demo-glyph'
            glyph.append('@')
          }),
        ),
        slot(
          'suffix',
          create('span', (glyph) => {
            glyph.className = 'input-demo-glyph'
            glyph.append('i')
          }),
        ),
      )
    })
    return create('antdwc-flex', (element) => {
      element.vertical = true
      element.gap = 'large'
      element.append(legend(), input)
    })
  },
}

const otpCode = `const parts = ['root', 'input', 'separator']
const legend = () => create('antdwc-flex', row => {
  row.wrap = true
  row.gap = 'small'
  for (const part of parts) {
    row.append(create('span', chip => {
      chip.className = 'input-demo-legend-chip'
      chip.append(create('span', dot => {
        dot.className = 'input-demo-swatch input-demo-swatch-' + part
      }), part)
    }))
  }
})

return create('antdwc-flex', element => {
  element.vertical = true
  element.gap = 'large'
  element.append(legend(), create('antdwc-input-otp', input => {
    input.length = 6
    input.separator = '-'
    input.styles = {
      root: { outline: '2px solid #1677ff', outlineOffset: '1px' },
      input: { backgroundColor: '#fffbe6' },
      separator: { color: '#eb2f96' },
    }
  }))
})`

/** OTP semantics: root, one repeated input cell, separator. */
export const semanticOtpInputDemo: DemoDefinition = {
  component: 'input',
  slug: '_semantic-otp',
  title: 'OTP 语义化结构',
  description: 'OTP 的语义节点是 root / input / separator。',
  code: otpCode,
  render: () => {
    const otpParts = ['root', 'input', 'separator'] as const
    const legend = () =>
      create('antdwc-flex', (row) => {
        row.wrap = true
        row.gap = 'small'
        for (const part of otpParts) {
          row.append(
            create('span', (chip) => {
              chip.className = 'input-demo-legend-chip'
              chip.append(
                create('span', (dot) => {
                  dot.className = `input-demo-swatch input-demo-swatch-${part}`
                }),
                part,
              )
            }),
          )
        }
      })
    return create('antdwc-flex', (element) => {
      element.vertical = true
      element.gap = 'large'
      element.append(
        legend(),
        create('antdwc-input-otp', (input) => {
          input.length = 6
          input.separator = '-'
          input.styles = {
            root: { outline: '2px solid #1677ff', outlineOffset: '1px' },
            input: { backgroundColor: '#fffbe6' },
            separator: { color: '#eb2f96' },
          }
        }),
      )
    })
  },
}
