import { App } from 'vue';

import * as components from './components';

const install = function (app: App, option?: Record<string, unknown>): void {
  const installed = new Set<unknown>();
  Object.keys(components).forEach((key) => {
    // @ts-ignore
    const component = components[key];
    const isPlugin =
      typeof component === 'function' ||
      (component !== null && typeof component === 'object' && typeof component.install === 'function');
    // 非插件值（如 table 的 tableInternalKey）不能进 app.use；
    // Table 与 PrimaryTable 是同一个对象，重复注册会触发 Vue 的重复应用警告。
    if (!isPlugin || installed.has(component)) return;
    installed.add(component);
    /plugin/i.test(key) ? app.use(component) : app.use(component, option);
  });
};

// eslint-disable-next-line no-undef
const version = typeof __VERSION__ === 'undefined' ? '' : __VERSION__;

export { install, version };
export * from './plugins';
export * from './components';
export * from './common';
export default { install, version };
