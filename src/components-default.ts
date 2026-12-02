import type { Props as UToolbarProps, Slots as UToolbarSlots } from './UToolbar.vue';
import type { UiloComponentDefault } from '@uilo/kit-config';

declare module '@uilo/kit-config' {
  interface UiloComponentDefaults {
    UToolbar?: UiloComponentDefault<UToolbarProps, object, UToolbarSlots>;
  }
}
