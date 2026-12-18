import * as THREE from 'three';
import {
  BlendFunction,
  BloomEffect,
  DepthOfFieldEffect,
  EffectComposer,
  EffectPass,
  FXAAEffect,
  GaussianBlurPass,
  GodRaysEffect,
  KawaseBlurPass,
  KernelSize,
  Pass,
  RenderPass,
  Resolution,
  SMAAEffect,
  SMAAPreset,
  SelectiveBloomEffect
} from 'postprocessing';
import gsap from 'gsap';
import CustomEase from 'gsap/CustomEase';
import EventEmitter from 'eventemitter3';
import { UAParser } from 'ua-parser-js';

gsap.registerPlugin(CustomEase);

// Private field & property helpers matching compiled esbuild semantics
const __ownProp = Object.defineProperty;
const __defNormalProp = (obj, key, value) =>
  key in obj
    ? __ownProp(obj, key, { enumerable: true, configurable: true, writable: true, value })
    : (obj[key] = value);
export const _publicField = (obj, key, value) => (
  __defNormalProp(obj, typeof key !== 'symbol' ? key + '' : key, value), value
);
const __accessCheck = (obj, member, msg) => {
  if (!member.has(obj)) throw TypeError('Cannot ' + msg);
};
export const _privateGet = (obj, member, getter) => (
  __accessCheck(obj, member, 'read from private field'),
  getter ? getter.call(obj) : member.get(obj)
);
export const _privateAdd = (obj, member, value) => {
  if (member.has(obj)) throw TypeError('Cannot add the same private member more than once');
  member instanceof WeakSet ? member.add(obj) : member.set(obj, value);
};
export const _privateSet = (obj, member, value, setter) => (
  __accessCheck(obj, member, 'write to private field'),
  setter ? setter.call(obj, value) : member.set(obj, value),
  value
);
export const _privateMethod = (obj, member, method) => (
  __accessCheck(obj, member, 'access private method'), method
);
export const _privateUpdate = (obj, member, setter, getter) => ({
  set _(value) {
    _privateSet(obj, member, value, setter);
  },
  get _() {
    return _privateGet(obj, member, getter);
  }
});

export {
  THREE,
  BlendFunction,
  BloomEffect,
  DepthOfFieldEffect,
  EffectComposer,
  EffectPass,
  FXAAEffect,
  GaussianBlurPass,
  GodRaysEffect,
  KawaseBlurPass,
  KernelSize,
  Pass,
  RenderPass,
  Resolution,
  SMAAEffect,
  SMAAPreset,
  SelectiveBloomEffect,
  gsap,
  CustomEase,
  EventEmitter,
  UAParser
};
