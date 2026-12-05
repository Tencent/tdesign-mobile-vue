import type { TdTabBarProps } from '../../src/tab-bar/type';

// #2436: `useVModel` calls `onChange(newValue)` with the raw `value`, so the
// declared parameter must be the value itself, not an object wrapping it. This
// assertion does not depend on `strictFunctionTypes` being enabled.
type Param = Parameters<NonNullable<TdTabBarProps['onChange']>>[0];

export const valueIsNotWrapped: Param extends object ? never : true = true;
