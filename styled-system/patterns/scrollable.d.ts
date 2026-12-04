import type { ConditionalValue, SystemStyleObject } from '../types/system';

export interface ScrollableProperties {
  direction?: ConditionalValue<"horizontal" | "vertical">
  hideScrollbar?: ConditionalValue<boolean>
}

type ScrollableRestStyles = Omit<SystemStyleObject, keyof ScrollableProperties | "overflow">

interface ScrollableStyles extends ScrollableProperties, ScrollableRestStyles {}

interface ScrollablePatternFn {
  (styles?: ScrollableStyles): string
  raw: (styles?: ScrollableStyles) => SystemStyleObject
  propKeys: Array<keyof ScrollableProperties>
}

export declare function scrollableRaw(styles?: ScrollableStyles): SystemStyleObject;

export declare const scrollable: ScrollablePatternFn;