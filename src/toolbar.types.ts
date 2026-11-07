/** 工具栏属性。 */
export interface Props {
  /** 可访问名称。 */
  label?: string;
  /**
   * 是否吸顶。
   * @default false
   */
  sticky?: boolean;
}

/** 工具栏插槽。 */
export interface Slots {
  /** 左侧内容。 */
  start: () => unknown;
  /** 主内容。 */
  default: () => unknown;
  /** 右侧内容。 */
  end: () => unknown;
}
