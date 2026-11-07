import { mount } from '@vue/test-utils';
import { describe, expect, it } from 'vitest';

import { UToolbar } from '../src';

describe('UToolbar', () => {
  it('暴露工具栏语义', () => {
    const wrapper = mount(UToolbar, { props: { label: '操作栏' } });
    expect(wrapper.attributes('role')).toBe('toolbar');
    expect(wrapper.attributes('aria-label')).toBe('操作栏');
  });

  it('渲染两侧插槽', () => {
    const wrapper = mount(UToolbar, {
      slots: { start: '左', default: '中', end: '右' },
    });
    expect(wrapper.text()).toContain('左');
    expect(wrapper.text()).toContain('中');
    expect(wrapper.text()).toContain('右');
  });
});
