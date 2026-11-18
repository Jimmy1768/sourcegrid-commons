/* eslint-disable @typescript-eslint/no-require-imports */
// Build: tree only, no dependency installation. The offline Recipe check runs
// the Jest branch to prove that this feature needs no services.
const fs = require('node:fs');
const source = `${__dirname}/../src/pictures/PictureWithAnswers.tsx`;
const exists = fs.existsSync(source);

if (typeof jest === 'undefined') {
  require('node:assert/strict').ok(exists, 'the local picture-and-answer component must be copied in');
  console.log('fraction-local: output present; local interaction proof awaits the house check');
} else {
  const React = require('react');
  const { PermissionsAndroid } = require('react-native');
  const SecureStore = require('expo-secure-store');
  const { fireEvent, render } = require('@testing-library/react-native');
  const component = exists ? require('../src/pictures/PictureWithAnswers') : undefined;

  test('a child can see a picture and answer without storage, a server, an account or a permission', () => {
    expect(exists).toBe(true);
    const { FractionBlock } = component;
    const unavailable = () => { throw new Error('Fraction pictures must work without services or permissions'); };
    const originalFetch = global.fetch;
    const network = jest.fn(unavailable);
    global.fetch = network;
    const guards = [
      jest.spyOn(SecureStore, 'getItemAsync').mockImplementation(unavailable),
      jest.spyOn(SecureStore, 'setItemAsync').mockImplementation(unavailable),
      jest.spyOn(SecureStore, 'deleteItemAsync').mockImplementation(unavailable),
      jest.spyOn(PermissionsAndroid, 'request').mockImplementation(unavailable),
      jest.spyOn(PermissionsAndroid, 'requestMultiple').mockImplementation(unavailable),
    ];
    try {
      const onAnswer = jest.fn();
      // No account, token, service provider or permission grant is supplied.
      const view = render(React.createElement(FractionBlock, {
        text: 'fraction circle\n1/4\n1/8',
        choices: ['1/4', '1/8', 'The quarter'], onAnswer,
      }));
      expect(view.getAllByRole('image')).toHaveLength(2);
      fireEvent.press(view.getByRole('button', {name: '1/4'}));
      expect(onAnswer).toHaveBeenCalledWith('1/4');
      view.rerender(React.createElement(FractionBlock, {
        text: 'fraction circle\n1/4\n1/8',
        choices: ['1/4', '1/8', 'The quarter'], onAnswer,
        active: false, picked: '1/4',
      }));
      fireEvent.press(view.getByRole('button', {name: '1/8'}));
      expect(onAnswer).toHaveBeenCalledTimes(1);
      expect(network).not.toHaveBeenCalled();
      guards.forEach(guard => expect(guard).not.toHaveBeenCalled());
    } finally {
      global.fetch = originalFetch;
      guards.forEach(guard => guard.mockRestore());
    }
  });
}
