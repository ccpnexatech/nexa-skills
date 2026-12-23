import { NotificationFeedbackType, notificationAsync } from 'expo-haptics'
import { Platform } from 'react-native'

/** A light vibration when something important ends well. Not for every tap. */
export function confirmByTouch(): void {
  if (Platform.OS === 'web') return
  // Phones without vibration refuse it, and the screen already shows the success.
  notificationAsync(NotificationFeedbackType.Success).catch(() => undefined)
}
