import { useFonts } from "expo-font"
import { Ionicons } from "@expo/vector-icons"

export const useIoniconsLoaded = () => {
  const [loaded] = useFonts(Ionicons.font)
  return loaded
}
