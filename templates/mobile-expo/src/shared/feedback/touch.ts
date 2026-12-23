import {
  ImpactFeedbackStyle,
  impactAsync,
  NotificationFeedbackType,
  notificationAsync,
  selectionAsync,
} from 'expo-haptics'
import { Platform } from 'react-native'

/** Phones without vibration refuse it. What happened is always on the screen too. */
function vibrate(run: () => Promise<void>): void {
  if (Platform.OS !== 'web') run().catch(() => undefined)
}

export const touch = {
  /** Choosing among options: a tab, a day, a time. */
  select: () => vibrate(selectionAsync),
  /** The gesture passed the point where letting go does something. */
  threshold: () => vibrate(() => impactAsync(ImpactFeedbackStyle.Light)),
  /** Something important ended well. */
  success: () => vibrate(() => notificationAsync(NotificationFeedbackType.Success)),
}
