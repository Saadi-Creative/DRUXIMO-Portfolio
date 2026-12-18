const themes = {
  navyAmber: {
    navy: '#172B4D',
    pale: '#F8EACB',
    bg: '#F7F8FA',
    amber: '#E5AA35',
    amberText: '#8A5A0B',
    amberHover: '#F0BA4F',
    onAmber: '#172B4D',
  },
  forest: {
    accent: '#315C55',
    bg: '#F2F5F1',
    ink: '#101A17',
    muted: '#4F5D58',
    white: '#FFFFFF',
  },
}

function channel(value) {
  const channelValue = Number.parseInt(value, 16) / 255
  return channelValue <= 0.03928
    ? channelValue / 12.92
    : ((channelValue + 0.055) / 1.055) ** 2.4
}

function luminance(hex) {
  const red = channel(hex.slice(1, 3))
  const green = channel(hex.slice(3, 5))
  const blue = channel(hex.slice(5, 7))
  return (0.2126 * red) + (0.7152 * green) + (0.0722 * blue)
}

function ratio(foreground, background) {
  const foregroundLuminance = luminance(foreground)
  const backgroundLuminance = luminance(background)
  const lighter = Math.max(foregroundLuminance, backgroundLuminance)
  const darker = Math.min(foregroundLuminance, backgroundLuminance)
  return (lighter + 0.05) / (darker + 0.05)
}

const checks = [
  ['Navy on bg', themes.navyAmber.navy, themes.navyAmber.bg, 4.5],
  ['Navy on pale', themes.navyAmber.navy, themes.navyAmber.pale, 4.5],
  ['Navy on amber', themes.navyAmber.navy, themes.navyAmber.amber, 4.5],
  ['Amber-text on bg', themes.navyAmber.amberText, themes.navyAmber.bg, 4.5],
  ['Amber-text on pale', themes.navyAmber.amberText, themes.navyAmber.pale, 4.5],
  ['Amber on navy', themes.navyAmber.amber, themes.navyAmber.navy, 3],
  ['Navy focus on bg', themes.navyAmber.navy, themes.navyAmber.bg, 3],
  ['Amber-hover with navy text', themes.navyAmber.onAmber, themes.navyAmber.amberHover, 4.5],
  ['Forest accent on bg (UI)', themes.forest.accent, themes.forest.bg, 3],
  ['Forest accent on bg (text)', themes.forest.accent, themes.forest.bg, 4.5],
  ['White on forest accent', themes.forest.white, themes.forest.accent, 4.5],
  ['Ink on forest bg', themes.forest.ink, themes.forest.bg, 4.5],
  ['Ink-muted on forest bg', themes.forest.muted, themes.forest.bg, 4.5],
  ['Forest focus on forest bg', themes.forest.accent, themes.forest.bg, 3],
]

console.log('Contrast check (WCAG 2.2)')
console.log('Pair'.padEnd(32) + 'Ratio'.padEnd(10) + 'Threshold'.padEnd(12) + 'Result')

let failed = false
for (const [label, foreground, background, threshold] of checks) {
  const actual = ratio(foreground, background)
  const passed = actual >= threshold
  failed ||= !passed
  console.log(
    String(label).padEnd(32)
      + `${actual.toFixed(2)}:1`.padEnd(10)
      + `${threshold}:1`.padEnd(12)
      + (passed ? 'PASS' : 'FAIL'),
  )
}

const prohibitedAmberOnBackground = ratio(themes.navyAmber.amber, themes.navyAmber.bg)
console.log(`Amber on bg (prohibited use) ${prohibitedAmberOnBackground.toFixed(2)}:1 FAIL`)

if (failed) {
  process.exitCode = 1
}
