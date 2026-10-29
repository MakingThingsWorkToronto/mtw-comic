import {defineConfig} from 'astro/config';
let development = false;
export default defineConfig({
  site:'https://comics.makingthings.work',output:'static',trailingSlash:'always',
  server:{host:'127.0.0.1',port:8900},vite:{server:{strictPort:true}},
  integrations:[{
    name:'local-comic-editor-preview',
    hooks:{
      'astro:config:setup':({command})=>{development=command==='dev';},
      // Astro strips queries from prerendered requests, including in dev. Preserve the editor opt-in locally.
      'astro:route:setup':({route})=>{if(development&&route.component==='src/pages/comics/[issue].astro')route.prerender=false;},
    },
  }],
});
