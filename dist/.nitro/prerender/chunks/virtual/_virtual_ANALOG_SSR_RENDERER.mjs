import { eventHandler, getResponseHeader } from 'file:///data/valoric-analog/node_modules/.pnpm/h3@1.15.11/node_modules/h3/dist/index.mjs';
import renderer from 'file:///data/valoric-analog/dist/ssr/main.server.js';

// ROLLUP_NO_REPLACE 
 const template = "<!DOCTYPE html>\n<html lang=\"en\">\n  <head>\n    <meta charset=\"utf-8\" />\n    <title>Valoric — Generative Web Builder</title>\n    <base href=\"/\" />\n    <meta name=\"viewport\" content=\"width=device-width, initial-scale=1\" />\n    <link rel=\"icon\" type=\"image/x-icon\" href=\"/favicon.ico\" />\n    <script type=\"module\" crossorigin src=\"/assets/index-DHnUcZ82.js\"></script>\n    <link rel=\"modulepreload\" crossorigin href=\"/assets/_platform_location-chunk-DtLuLBcc.js\">\n    <link rel=\"stylesheet\" crossorigin href=\"/assets/index-DPhnzaTU.css\">\n  </head>\n  <body>\n    <app-root></app-root>\n    <script type=\"text/javascript\" id=\"ng-event-dispatch-contract\">(()=>{function p(t,n,r,o,e,i,f,m){return{eventType:t,event:n,targetElement:r,eic:o,timeStamp:e,eia:i,eirp:f,eiack:m}}function u(t){let n=[],r=e=>{n.push(e)};return{c:t,q:n,et:[],etc:[],d:r,h:e=>{r(p(e.type,e,e.target,t,Date.now()))}}}function s(t,n,r){for(let o=0;o<n.length;o++){let e=n[o];(r?t.etc:t.et).push(e),t.c.addEventListener(e,t.h,r)}}function c(t,n,r,o,e=window){let i=u(t);e._ejsas||(e._ejsas={}),e._ejsas[n]=i,s(i,r),s(i,o,!0)}window.__jsaction_bootstrap=c;})();\n</script>\n  </body>\n</html>\n";

const _virtual__ANALOG_SSR_RENDERER = eventHandler(async (event) => {
  const noSSR = getResponseHeader(event, 'x-analog-no-ssr');

  if (noSSR === 'true') {
    return template;
  }

  const html = await renderer(event.node.req.url, template, {
    req: event.node.req,
    res: event.node.res,
  });

  return html;
});

export { _virtual__ANALOG_SSR_RENDERER as default };
//# sourceMappingURL=_virtual_ANALOG_SSR_RENDERER.mjs.map
