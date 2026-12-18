import './styles/global.css';
import Loader from './components/Loader.svelte';

async function bootstrap(options) {
  let target = null;
  if (options && options.cnt) {
    target = options.cnt;
  } else {
    target = document.createElement('div');
    target.id = 'app';
    document.body.prepend(target);
  }

  const loader = new Loader({ target });
  loader?.show();

  const App3D = (await import('./App3D.svelte')).default;
  const app3d = new App3D({
    target,
    props: {
      interactionNode: options?.interactionNode ?? null,
      relativePath: options?.relativePath ?? ''
    },
    ...(loader ? { anchor: loader.getEl() } : {})
  });

  const readyResult = await app3d.ready;

  if (loader) {
    await new Promise((resolve) => {
      loader.$on('hidden', () => {
        loader.$destroy();
        resolve();
      });
      loader.hide();
    });
  }

  return readyResult?.();
}

bootstrap();
