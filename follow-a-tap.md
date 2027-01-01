# Follow a tap

Tap once to bookmark an item. Tap again to remove it. This React Native example keeps the bookmark in memory until the component unmounts.

1. **Touch** — A completed press triggers `onPress`.
2. **State** — The updater flips the previous value of `saved`.
3. **Update** — React renders the new label and exposes the checked state to screen readers.

```tsx
import { useState } from 'react'
import { Pressable, Text } from 'react-native'

export default function Bookmark() {
  const [saved, setSaved] = useState(false)

  return (
    <Pressable
      accessibilityRole="checkbox"
      accessibilityLabel="Bookmark"
      accessibilityState={{ checked: saved }}
      onPress={() => setSaved(previous => !previous)}
      style={{ padding: 16 }}
    >
      <Text>{saved ? '✓ Bookmarked' : 'Bookmark'}</Text>
    </Pressable>
  )
}
```

[Open the public Gist ↗](https://gist.github.com/sigshah/b47b273b7c8394d135cadaf01acba1bc) · [Engineering notes](notes.md) · [GitHub profile](https://github.com/sigshah)
