import { describe, it, expect, vi } from 'vitest';
import { createApp } from 'vue';

import TDesign from '../index';

const PLUGIN_WARNING =
  /must either be a function or an object with an "install" function|already been applied to target app/;

function warningsWhileInstalling(plugin) {
  const warn = vi.spyOn(console, 'warn').mockImplementation(() => {});
  const error = vi.spyOn(console, 'error').mockImplementation(() => {});
  const messages = [];

  try {
    createApp({ render: () => null }).use(plugin);
  } finally {
    messages.push(...[...warn.mock.calls, ...error.mock.calls].map((call) => String(call[0])));
    warn.mockRestore();
    error.mockRestore();
  }

  return messages;
}

describe('install', () => {
  it('app.use(TDesign) 不触发插件类警告', () => {
    const messages = warningsWhileInstalling(TDesign).filter((message) => PLUGIN_WARNING.test(message));

    expect(messages).toEqual([]);
  });
});
