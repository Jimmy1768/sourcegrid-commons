import * as Notifications from "expo-notifications";

import { showNotificationsWhileOpen } from "../src/push/handler";

jest.mock("expo-notifications", () => ({ setNotificationHandler: jest.fn() }));

test("the handler shows a notification that arrives while the app is open", async () => {
  showNotificationsWhileOpen();

  const handler = (Notifications.setNotificationHandler as jest.Mock).mock.calls[0][0];
  const behaviour = await handler.handleNotification({});
  expect(behaviour).toMatchObject({ shouldShowBanner: true, shouldShowList: true });
});
