import React from "react"
import AsyncStorage from "@react-native-async-storage/async-storage"

export const usePersistentState = <T>(key: string, initialValue: T) => {
  const [state, setState] = React.useState<T | null>(null)

  // Load saved todos from AsyncStorage
  React.useEffect(() => {
    const load = async () => {
      try {
        const saved = await AsyncStorage.getItem(key)
        if (saved !== null) {
          setState(JSON.parse(saved))
        } else {
          setState(initialValue)
        }
      } catch (e) {
        console.error("Error loading todos from AsyncStorage:", e)
      }
    }
    load()
  }, [key])

  // Save updated todos to AsyncStorage
  React.useEffect(() => {
    const save = async () => {
      try {
        await AsyncStorage.setItem(key, JSON.stringify(state))
      } catch (e) {
        console.error("Error saving todos to AsyncStorage:", e)
      }
    }
    save()
  }, [key, state])

  return [state, setState] as const
}
