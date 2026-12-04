import { getPatternStyles, patternFns } from './runtime';
import { memo } from '../helpers';
import { css } from '../css/index';

const scrollableConfig = { transform(props) {
  const { direction, hideScrollbar, ...rest } = props;
  return {
    overflow: "auto",
    height: direction === "horizontal" ? "100%" : "auto",
    width: direction === "vertical" ? "100%" : "auto",
    scrollbarWidth: hideScrollbar ? "none" : "auto",
    WebkitOverflowScrolling: "touch",
    "&::-webkit-scrollbar": { display: hideScrollbar ? "none" : "auto" },
    ...rest
  };
} }

export function scrollableRaw(styles) {
  const s = getPatternStyles(scrollableConfig, styles || {})
  return scrollableConfig.transform(s, patternFns)
}

export const scrollable = /* @__PURE__ */ Object.assign(/* @__PURE__ */ memo(function scrollable(styles = {}) {
  return css(scrollableRaw(styles))
}), { raw: scrollableRaw, propKeys: ["direction","hideScrollbar"] })