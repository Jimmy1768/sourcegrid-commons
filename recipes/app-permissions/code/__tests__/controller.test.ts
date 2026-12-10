import { createAskOnce } from "../src/permissions/controller";

test("it asks once when the screen opens with the status undetermined", () => {
  const request = jest.fn();
  const controller = createAskOnce();

  expect(controller.open("undetermined", request)).toBe(true);
  expect(controller.open("undetermined", request)).toBe(false);
  expect(request).toHaveBeenCalledTimes(1);
});

test("it does not ask on open when the status is already decided", () => {
  const request = jest.fn();
  const controller = createAskOnce();

  expect(controller.open("denied", request)).toBe(false);
  expect(controller.open("granted", request)).toBe(false);
  expect(request).not.toHaveBeenCalled();
});

test("after a denial it asks again only on retry", () => {
  const request = jest.fn();
  const controller = createAskOnce();
  controller.open("undetermined", request);

  expect(controller.open("denied", request)).toBe(false);
  expect(request).toHaveBeenCalledTimes(1);
  expect(controller.retry("denied", request)).toBe(true);
  expect(request).toHaveBeenCalledTimes(2);
});

test("a retry is offered only while the screen is open and the state is denied", () => {
  const request = jest.fn();
  const controller = createAskOnce();

  expect(controller.retry("denied", request)).toBe(false);
  controller.open("denied", request);
  expect(controller.retry("blocked", request)).toBe(false);
  expect(controller.retry("ready", request)).toBe(false);
  expect(controller.retry("loading", request)).toBe(false);
  controller.close();
  expect(controller.retry("denied", request)).toBe(false);
  expect(request).not.toHaveBeenCalled();
});

test("closing the screen resets it, so the next open may ask once", () => {
  const request = jest.fn();
  const controller = createAskOnce();
  controller.open("undetermined", request);
  controller.close();

  expect(controller.open("undetermined", request)).toBe(true);
  expect(request).toHaveBeenCalledTimes(2);
});
