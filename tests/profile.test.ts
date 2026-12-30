import { expect, test } from 'bun:test'
import { createProfile } from '../src/utils'

const template = await Bun.file('assets/template.svg').text()
const data = {
    username: 'example',
    name: 'Example',
    image: 'data:image/png;base64,',
    scale: 0.75,
}

test('reusing a profile keeps its dimensions when switching themes', () => {
    const profile = { ...data }
    for (const theme of ['light', 'dark']) {
        const svg = createProfile(template, profile, theme)
        expect(svg).toContain('width="112.5" height="150"')
    }
    expect(profile).toEqual(data)
})

test('the light palette follows the viewer unless explicitly overridden', () => {
    const auto = createProfile(template, { ...data })
    expect(auto).toContain('@media (prefers-color-scheme: light)')
    expect(createProfile(template, { ...data }, 'light')).toContain(
        '@media all',
    )
    expect(createProfile(template, { ...data }, 'dark')).toContain(
        '@media not all',
    )
    expect(createProfile(template, { ...data }, 'unknown')).toBe(auto)
})
