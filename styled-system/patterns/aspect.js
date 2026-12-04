import { getPatternStyles, patternFns } from './runtime';
import { memo } from '../helpers';
import { css } from '../css/index';

const aspectConfig = { transform(props) {
  const { ratio, landscapeW, portraitH } = props;
  const landscape = ratio < 1;
  const landscapeWidth = landscapeW;
  const portraitHeight = portraitH;
  const calcPortraitWidth = `calc((${portraitH})*(${1 / ratio}))`;
  const calcLandscapeHeight = `calc((${landscapeW})*(${ratio}))`;
  return {
    width: landscape ? landscapeWidth : calcPortraitWidth,
    height: landscape ? calcLandscapeHeight : portraitHeight,
    maxWidth: landscapeWidth,
    maxHeight: portraitHeight
  };
} }

export function aspectRaw(styles) {
  const s = getPatternStyles(aspectConfig, styles || {})
  return aspectConfig.transform(s, patternFns)
}

export const aspect = /* @__PURE__ */ Object.assign(/* @__PURE__ */ memo(function aspect(styles = {}) {
  return css(aspectRaw(styles))
}), { raw: aspectRaw, propKeys: ["landscapeW","portraitH","ratio"] })