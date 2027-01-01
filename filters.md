# Switching between trainers and gyms

A trainer search in Manchester has a strength filter. When the user switches to gyms, they still want Manchester. The gym search should start without a specialty, so it can return gyms that have no trainer data.

[Read the reducer](search.ts) · [Read the tests](search.test.ts)

## Try the example

[Download the offline demo](https://github.com/sigshah/sigshah/raw/refs/heads/main/search-demo.html) and open the saved HTML file in a browser. It runs locally with fictional listings.

1. Choose Manchester and select Strength.
2. Switch to Gyms. Manchester stays selected and the specialty disappears.
3. Select Open after 10 pm, then switch back to Trainers. The opening hours filter disappears.

[View the demo source](search-demo.html)

## How it works

Both types of search have a location. Only trainers have a specialty. Only gyms have an opening hours filter. Switching category creates a new search from the location and the new category’s defaults. Tapping the active category again keeps its filters.

The reducer works with React’s `useReducer` on mobile and web. For example, in React Native, both controls can use the same event handler pattern.

~~~tsx
import { useReducer } from 'react'
import { Pressable, Text, View } from 'react-native'
import { initial, update } from './search'

export function SearchType() {
  const [search, dispatch] = useReducer(update, initial)
  return (
    <View>
      <Text>{search.location}</Text>
      {(['trainer', 'gym'] as const).map(kind => (
        <Pressable key={kind} accessibilityRole="button"
          accessibilityState={{ selected: search.kind === kind }}
          onPress={() => dispatch({ type: 'switch', kind })}
          style={{ padding: 16 }}>
          <Text>{kind === 'trainer' ? 'Trainers' : 'Gyms'}</Text>
        </Pressable>
      ))}
    </View>
  )
}
~~~

## Run the tests

Run `node --test search.test.ts` in this directory with Node 22.18 or later. No dependencies are required. The tests cover the state transitions. The React Native snippet above illustrates integration and requires a React Native project.

This is a standalone exercise inspired by Sweat Partner’s search flow. All the data in the accompanying browser demo is fictional.

[← Engineering notes](notes.md) · [Sweat Partner](sweat-partner.md) · [GitHub profile](https://github.com/sigshah)
