<script>
  import { Router as WebGLRouter, events } from '../engine/core.js';

  const router = new WebGLRouter({
    base: '',
    routes: [
      { path: '/', data: { scene: 'home' } },
      { path: '/portfolio/:project', data: { scene: 'project' } }
    ],
    onChange: (data) => {
      events.emit('webgl_router_request_switch_scene', data.scene, data.path, data.params);
    }
  });

  events.on('webgl_switch_scene', (path) => router.go(path));
  events.on('webgl_router_block_navigation', (blocked) => {
    router.blocked = blocked;
  });
  events.once('webgl_router_start', () => router.start());
</script>
