<script>
  import { onMount, tick } from 'svelte';
  import * as THREE from 'three';
  import gsap from 'gsap';
  import CustomEase from 'gsap/CustomEase';
  import WebGLFallback from './components/WebGLFallback.svelte';
  import Router from './components/Router.svelte';
  import { screenInfo, stage } from './engine/core.js';
  import { MainController } from './MainController.js';

  export let interactionNode = null;
  export let relativePath = '';

  let resolveReady = null;
  export const ready = new Promise((resolve) => {
    resolveReady = resolve;
  });

  let canvasContainer = null;
  let showWebGL = false;
  let showFallback = false;

  onMount(async () => {
    if (!screenInfo.capabilities.webgl2) {
      resolveReady(() => false);
      showFallback = true;
      return;
    }

    showWebGL = true;
    await tick();

    CustomEase.create('inOut5', 'M0,0 C0.171,0 0.77,-0.013 0.842,0.272 0.972,0.794 0.972,0.85 1,1');
    CustomEase.create('entry_ease', 'M0,0 C0.358,0 0.336,0.209 0.442,0.519 0.59,0.952 0.768,0.918 1,1', { precision: 2 });
    CustomEase.create('entry_ease_2', 'M0,0 C0.388,0.082 0.924,0.862 1,1', { precision: 2 });
    CustomEase.create('entry_ease_3', 'M0,0 C0.272,0 0.472,0.454 0.496,0.496 0.66,0.79 0.685,1 1,1', { precision: 2 });
    CustomEase.create('igloo_ease_1', 'M0,0 C0.662,0.073 0.047,1 1,1', { precision: 2 });

    const dpr =
      window.devicePixelRatio <= 2
        ? Math.min(window.devicePixelRatio, 1.15)
        : Math.min(window.devicePixelRatio, 1.5);

    await stage.init({
      canvasCnt: canvasContainer,
      interactionNode,
      relativePath,
      fingers: 2,
      audioContext: true,
      contextMenu: false,
      DPR: dpr || 1,
      adaptiveDPR: true,
      shadowMap: true,
      shadowMapType: THREE.PCFSoftShadowMap
    });

    const controller = new MainController();
    await controller.ready;
    controller.start();
    resolveReady(() => true);
  });
</script>

{#if showFallback}
  <WebGLFallback />
{/if}

{#if showWebGL}
  <div id="webgl" bind:this={canvasContainer} />
  <Router />
{/if}

<style>
  div#webgl {
    display: block;
    position: absolute;
    width: 100%;
    height: 100%;
  }
</style>
