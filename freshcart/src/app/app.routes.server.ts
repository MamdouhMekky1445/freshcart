import { RenderMode, ServerRoute } from '@angular/ssr';

export const serverRoutes: ServerRoute[] = [
  // ❌ DO NOT prerender routes with params
  { path: 'productdetails/:id', renderMode: RenderMode.Server },

  // ✅ This is the correct one you actually have
  { path: 'allorders', renderMode: RenderMode.Prerender },

  // ✅ Home and wildcard can still be prerendered
  { path: 'home', renderMode: RenderMode.Prerender },
  { path: '**', renderMode: RenderMode.Prerender },
];
