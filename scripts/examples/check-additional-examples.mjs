import fs from 'node:fs';import assert from 'node:assert/strict';import {spawnSync} from 'node:child_process';import {JSDOM} from 'jsdom';
const root=process.env.BLOG_NOTES_ROOT;const results=fs.existsSync(process.env.BLOG_RESULTS || '/tmp/blog-example-results.json') ? JSON.parse(fs.readFileSync(process.env.BLOG_RESULTS || '/tmp/blog-example-results.json','utf8')) : {};const text=p=>fs.readFileSync(root+'/'+p,'utf8');const blocks=s=>[...s.matchAll(/^```(\w+)\s*\n([\s\S]*?)^```\s*$/gm)].map(m=>({lang:m[1],code:m[2]}));
const money='content/post/javascript/算錢用浮點，遲早被人扁.md';const b=blocks(text(money));const out=spawnSync(process.execPath,['-e',b.find(b=>b.lang==='javascript').code],{encoding:'utf8'});assert.equal(out.status,0);assert.equal(out.stdout.trim(),b.find(b=>b.lang==='text').code.trim());results[money]='Node 實際執行三行浮點／整數輸出，與本文一致；業務捨入規則不由示例推定';
const mobile='content/post/javascript/detect-mobile-device.md';const listeners={};const queries={};
const dom=new JSDOM(blocks(text(mobile)).find(b=>b.lang==='html').code,{runScripts:'dangerously',beforeParse(w){w.matchMedia=q=>queries[q]={matches:false,addEventListener:(e,fn)=>listeners[q]=fn};}});assert.equal(dom.window.document.querySelector('#result').textContent,'窄版：false；主要指標粗略：false');queries['(max-width: 640px)'].matches=true;listeners['(max-width: 640px)']();assert.equal(dom.window.document.querySelector('#result').textContent,'窄版：true；主要指標粗略：false');results[mobile]='本文 HTML 在 jsdom 以 matchMedia fixture 測初始輸出與 change 事件；未辨識實際手機硬體';dom.window.close();
const heic='content/post/javascript/Heic2any.md';const h=blocks(text(heic));let converted,failed=false;const revoked=[];let urls=0;
const hd=new JSDOM(h.find(x=>x.lang==='html').code,{runScripts:'outside-only'});hd.window.heic2any=async()=>{if(failed)throw new Error('模擬解碼錯誤');return converted;};hd.window.URL.createObjectURL=()=>`blob:mock-${++urls}`;hd.window.URL.revokeObjectURL=x=>revoked.push(x);hd.window.eval(h.find(x=>x.lang==='javascript').code.replace("import heic2any from 'heic2any';",'const heic2any = window.heic2any;'));
const input=hd.window.document.querySelector('#file');Object.defineProperty(input,'files',{value:[new hd.window.File(['fake'],'test.heic')],configurable:true});
async function change(){input.dispatchEvent(new hd.window.Event('change'));await new Promise(resolve=>setTimeout(resolve,0));}
converted=new hd.window.Blob(['jpeg'],{type:'image/jpeg'});await change();assert.match(hd.window.document.querySelector('#status').textContent,/JPEG 4 bytes/);converted=[converted];await change();assert.deepEqual(revoked,['blob:mock-1']);failed=true;await change();assert.match(hd.window.document.querySelector('#status').textContent,/模擬解碼錯誤/);assert.equal(input.disabled,false);hd.window.dispatchEvent(new hd.window.Event('pagehide'));assert(revoked.includes('blob:mock-2'));results[heic]='本文事件流程以假 Blob／轉換器測單張、陣列、錯誤、input 恢復與 URL 清理；未提供 HEIC 樣本，未驗證真實解碼、方向、色彩或 metadata';hd.window.close();
// Run the documented HTTP handler without opening a port or connecting to Redis.
const compose = 'content/post/docker/docker-compose.md';
const app = blocks(text(compose)).find(block => block.lang === 'javascript').code;
const handler = app.slice(app.indexOf('createServer(async'), app.indexOf('}).listen(') + 2);
assert.ok(handler.startsWith('createServer(async'));
fs.writeFileSync('compose-handler.mjs', `export const register = (createServer, cache) => ${handler};`);
const {register} = await import('./compose-handler.mjs');
let counter = 0;
const serve = register(callback => callback, {
  incr(key) {
    assert.equal(key, 'note:hits');
    return ++counter;
  }
});
for (const [method, url, status, body] of [
  ['GET', '/', 200, '瀏覽 1 次'],
  ['GET', '/favicon.ico', 404, 'Not found'],
  ['POST', '/', 404, 'Not found'],
  ['GET', '/', 200, '瀏覽 2 次'],
]) {
  const response = {writeHead(code) { this.code = code; }, end(message) { this.body = message.trim(); }};
  await serve({method, url}, response);
  assert.equal(response.code, status);
  assert.equal(response.body, body);
}
results[compose]='抽出 Node 請求處理函式，模擬 Redis 計數，確認首頁、圖示和非 GET 請求。未啟動容器。';
console.log('PASS Compose HTTP counter with mock Redis');
fs.writeFileSync(process.env.BLOG_RESULTS || '/tmp/blog-example-results.json',JSON.stringify(results,null,2));console.log('PASS money stdout, media-query fixture and HEIC workflow (mock decoder)');
