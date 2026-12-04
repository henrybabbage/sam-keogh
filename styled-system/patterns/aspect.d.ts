import type { ConditionalValue, SystemStyleObject } from '../types/system';

export interface AspectProperties {
  landscapeW?: ConditionalValue<string>
  portraitH?: ConditionalValue<string>
  ratio?: ConditionalValue<number>
}

type AspectRestStyles = Omit<SystemStyleObject, keyof AspectProperties>

interface AspectStyles extends AspectProperties, AspectRestStyles {}

interface AspectPatternFn {
  (styles?: AspectStyles): string
  raw: (styles?: AspectStyles) => SystemStyleObject
  propKeys: Array<keyof AspectProperties>
}

export declare function aspectRaw(styles?: AspectStyles): SystemStyleObject;

export declare const aspect: AspectPatternFn;