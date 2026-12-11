import * as Notifications from "expo-notifications";

// What a notification that arrives while the app is open does: it is shown,
// as a banner and in the list, with its sound, and changes no badge. Without
// a handler, Expo shows nothing while the app is in front. The root layout
// calls this once.
export function showNotificationsWhileOpen(): void {
  Notifications.setNotificationHandler({
    handleNotification: async () => ({
      shouldShowBanner: true,
      shouldShowList: true,
      shouldPlaySound: true,
      shouldSetBadge: false,
    }),
  });
}
