import fs from 'node:fs';
import path from 'node:path';
import assert from 'node:assert/strict';
import { spawnSync } from 'node:child_process';
import { parse, compileScript, compileTemplate } from '@vue/compiler-sfc';
import { ref, watch, nextTick, shallowRef, readonly } from 'vue';
import { createPinia, setActivePinia, storeToRefs } from 'pinia';
import { createRouter, createMemoryHistory } from 'vue-router';
import { renderToString } from '@vue/server-renderer';
import { JSDOM } from 'jsdom';
import YAML from 'yaml';
const root=process.env.BLOG_NOTES_ROOT;
const dir=import.meta.dirname;
const results=fs.existsSync(process.env.BLOG_RESULTS || '/tmp/blog-example-results.json') ? JSON.parse(fs.readFileSync(process.env.BLOG_RESULTS || '/tmp/blog-example-results.json','utf8')) : {};
const get=(relative)=>fs.readFileSync(path.join(root,'content/post',relative),'utf8');
const blocks=s=>[...s.matchAll(/^```(\w+)\s*\n([\s\S]*?)^```\s*$/gm)].map(m=>({lang:m[1],code:m[2]}));
const files=fs.readdirSync(path.join(root,'content/post/vue')).filter(f=>f.endsWith('.md')).sort();
assert.equal(files.length,30);
files.forEach((f,n)=>assert.ok(f.startsWith('vue-'+String(n).padStart(2,'0')+'-'),f));
const docs=files.map(f=>get('vue/'+f));
const extracted=docs.map(blocks);
function write(d,name,code){const p=path.join(d,name);fs.mkdirSync(path.dirname(p),{recursive:true});fs.writeFileSync(p,code);}
let compiled=0, builds=0;
for(let n=0;n<files.length;n++){
 for(const b of extracted[n].filter(b=>b.lang==='vue')){
  const parsed=parse(b.code,{filename:'Example.vue'});assert.deepEqual(parsed.errors,[]);
  let bindingMetadata={};
  if(parsed.descriptor.script || parsed.descriptor.scriptSetup) bindingMetadata=compileScript(parsed.descriptor,{id:'lab'}).bindings;
  if(parsed.descriptor.template){const c=compileTemplate({source:parsed.descriptor.template.content,filename:'Example.vue',id:'lab',compilerOptions:{bindingMetadata}});assert.deepEqual(c.errors,[]);}
  compiled++;
 }
 for(const b of extracted[n].filter(b=>b.lang==='json')) JSON.parse(b.code);
}
// Build each lesson using its documented shared scaffold and explicitly described additions.
const baseMain=extracted[0].find(b=>b.code.includes("createApp(App).mount" )).code;
const viteConfig=extracted[0].find(b=>b.code.includes('defineConfig')).code;
const html=extracted[0].find(b=>b.lang==='html').code;
const routerBase=extracted[14].find(b=>b.lang==='javascript'&&b.code.includes('createRouter')).code;
const routerMain=extracted[14].find(b=>b.lang==='javascript'&&b.code.includes('createApp')).code;
const apps={
  6:['src/components/Clock.vue','src/App.vue'],8:['src/App.vue','src/components/Frame.vue','src/App.vue'],
  9:['src/components/TaskItem.vue','src/App.vue'],12:['src/components/Field.vue','src/App.vue'],13:['src/components/NameInput.vue','src/App.vue'],
  14:['src/views/Home.vue','src/views/About.vue','src/App.vue'],15:['src/views/NotFound.vue'],16:['src/views/Task.vue'],18:['src/views/TasksLayout.vue','src/views/TaskList.vue','src/views/TaskDetail.vue'],19:['src/views/Task.vue'],20:['src/views/Task.vue'],21:['src/views/Task.vue']
};
const jsFiles={7:['src/composables/useCounter.js'],11:['src/main.js','src/stores/counter.js'],14:['src/router.js','src/main.js'],23:['src/auth.js','src/router.js'],24:['src/stores/tasks.js'],25:['src/store.js','src/main.js']};
for(let n=0;n<files.length;n++){
 if(n===28) continue;
 const lesson=String(n).padStart(2,'0');
 const components=extracted[n].filter(b=>b.lang==='vue');
 const variants=n===22 ? components.map((b,i)=>({name:lesson+'-'+(i+1),blocks:[b]})) : [{name:lesson,blocks:components}];
 if(n===22) assert.equal(variants.length,2);
 for(const variant of variants){
   const d=path.join(dir,'labs',variant.name);fs.mkdirSync(d,{recursive:true});
   write(d,'index.html',html);write(d,'vite.config.js',viteConfig);write(d,'src/main.js',baseMain);
   write(d,'src/App.vue',extracted[1].find(b=>b.lang==='vue').code);
   if(n>=14&&n<=23){
    write(d,'src/router.js',routerBase);write(d,'src/main.js',routerMain);
    write(d,'src/views/Home.vue',extracted[14][0].code);write(d,'src/views/About.vue',extracted[14][1].code);
    write(d,'src/App.vue',extracted[14].find(b=>b.lang==='vue'&&b.code.includes('RouterView')).code);
   }
   const vue=variant.blocks;
   vue.forEach((b,i)=>write(d,apps[n]?.[i]??'src/App.vue',b.code));
   if(jsFiles[n]) extracted[n].filter(b=>b.lang==='javascript').forEach((b,i)=>write(d,jsFiles[n][i],b.code));
   if([11,24].includes(n))write(d,'src/main.js',extracted[11].filter(b=>b.lang==='javascript')[0].code);
   if([16,19,20,21].includes(n)){
    const base = routerBase.replace("import Home", "import Task from './views/Task.vue'\nimport Home");
    const task = docs[16].match(/`(\{ path: '\/tasks\/:id'.*? \})`/)[1];
    const config = n === 21
      ? base.replace('export default createRouter', extracted[21].find(b=>b.lang==='javascript').code+'\nexport default createRouter')
            .replace(/routes: \[[\s\S]*?\n  \]/, 'routes')
      : base.replace("{ path: '/',", task + ",\n{ path: '/',");
    write(d,'src/router.js',config);
    const nav = (n===16 ? [16] : [16,n])
      .flatMap(chapter=>extracted[chapter].filter(b=>b.lang==='html').map(b=>b.code)).join('\n');
    const app = extracted[14].find(b=>b.code.includes('RouterView')).code;
    write(d,'src/App.vue',app.replace('</nav>',nav+'</nav>'));
   }
   if(n===15){const routes=extracted[n].find(b=>b.lang==='javascript').code;write(d,'src/router.js',routerBase.replace("import Home", "import NotFound from './views/NotFound.vue'\nimport Home").replace('export default createRouter',routes+'\nexport default createRouter').replace(/routes: \[[\s\S]*?\n  \]/,'routes'));}
   if(n===17)write(d,'src/router.js',routerBase.replaceAll('createWebHashHistory','createWebHistory').replace('createWebHistory()','createWebHistory(import.meta.env.BASE_URL)'));
   if(n===18){const c=extracted[n].find(b=>b.lang==='javascript').code;const imports=['TasksLayout','TaskList','TaskDetail'].map(x=>`import ${x} from './views/${x}.vue'`).join('\n');write(d,'src/router.js',routerBase.replace('export default createRouter',imports+'\n'+c+'\nexport default createRouter').replace("routes: [","routes: [taskRoute,"));}
   if(n===29)write(d,'public/movies.json',extracted[n].find(b=>b.lang==='json').code);
   const build=spawnSync(process.execPath,[path.join(dir,'node_modules/vite/bin/vite.js'),'build'],{cwd:d,encoding:'utf8',timeout:30000});
   if(build.status!==0)throw new Error(`Lesson ${variant.name}: ${build.stdout}\n${build.stderr}`);
   builds++;
 }
 results['content/post/vue/'+files[n]]='SFC/script/template編譯與隔離Vite正式建置通過；非完整瀏覽器互動驗證';
}
assert.equal(builds,30);
assert.equal(compiled,38);
console.log('PASS Vue SFC and',builds,'Vite builds:',compiled,'SFC blocks');
// Real reactive behavior and stores from the notes, not a duplicate implementation.
const {useCounter}=await import('./labs/07/src/composables/useCounter.js');const counter=useCounter(2);counter.increment();assert.equal(counter.count.value,3);assert.equal(counter.doubled.value,6);counter.reset();assert.equal(counter.count.value,2);
setActivePinia(createPinia());const {useCounterStore}=await import('./labs/11/src/stores/counter.js');const store=useCounterStore();const refs=storeToRefs(store);store.increment();assert.equal(refs.count.value,1);assert.equal(refs.doubled.value,2);
const {useTasksStore}=await import('./labs/24/src/stores/tasks.js');const tasks=useTasksStore();await tasks.load();tasks.toggle(1);assert.equal(tasks.completed,1);await tasks.load(true);assert.equal(tasks.error,'模擬讀取失敗');assert.equal(tasks.loading,false);assert.equal(tasks.items.length,1);
const vx=(await import('./labs/25/src/store.js')).default;await vx.dispatch('load');assert.equal(vx.getters.count,1);
const routeComponent={};const router=createRouter({history:createMemoryHistory(),routes:[{path:'/',name:'home',component:routeComponent},{path:'/tasks/:id',name:'task',component:routeComponent},{path:'/private',component:routeComponent,meta:{requiresAuth:true}}]});
router.beforeEach(to=>to.meta.requiresAuth?{name:'home',query:{denied:'1'}}:undefined);await router.push({name:'task',params:{id:'8'},query:{page:'2'}});assert.equal(router.currentRoute.value.fullPath,'/tasks/8?page=2');await router.push('/private');assert.equal(router.currentRoute.value.query.denied,'1');assert.match(router.resolve({name:'task',params:{id:'7'}}).href,/tasks\/7/);
for(const n of [7,11,24,25])results['content/post/vue/'+files[n]]+='；本文store/composable直接匯入測試狀態、action與錯誤分支';
for(const n of [14,16,20,23])results['content/post/vue/'+files[n]]=(results['content/post/vue/'+files[n]]??'Vue Router API文件查核')+'；memory history實測命名參數、query、resolve與守衛導向';
// Exercise the same route definitions as the Vite builds. Only replace browser history and SFC imports.
async function lessonRouter(lesson) {
  const source = fs.readFileSync(path.join(dir, 'labs', lesson, 'src/router.js'), 'utf8')
    .replaceAll('createWebHashHistory', 'createMemoryHistory')
    .replace(/^import (\w+) from '.*\.vue'$/gm, 'const $1 = {}');
  const filename = 'router-' + lesson + '.mjs';
  write(dir, filename, source);
  return (await import('./' + filename)).default;
}
const nested = await lessonRouter('18');
const detail = nested.resolve({name:'task-detail',params:{id:'7'}});
assert.equal(detail.fullPath, '/tasks/7');
assert.equal(nested.resolve(detail.fullPath).name, 'task-detail');
assert.equal(nested.resolve('/tasks').name, 'task-list');
assert.equal(nested.resolve('/tasks/7').matched.length, 2);
assert.equal(nested.getRoutes().filter(r=>r.path==='/tasks/:id').length, 1);
const preview = await lessonRouter('21');
assert.equal(preview.getRoutes().filter(r=>r.path==='/tasks/:id').length, 1);
assert.equal(preview.resolve({name:'task',params:{id:'8'},query:{from:'menu'}}).href, '/tasks/8?from=menu');
for (const [url, expected] of [
  ['/tasks/7?edit=1', {id:'7',mode:'edit'}],
  ['/tasks/8', {id:'8',mode:'read'}],
  ['/sample', {id:'7',mode:'demo'}]
]) {
  const route = preview.resolve(url);
  const props = route.matched[0].props.default;
  assert.deepEqual(typeof props === 'function' ? props(route) : props, expected);
}
for(const n of [18,21])results['content/post/vue/'+files[n]]+='；以本文路由測試具名與直接導航、路徑唯一性及巢狀或預覽頁設定';
console.log('PASS nested route reload, named task, edit/read props and fixed sample');
const ssrCode=extracted[28].find(b=>b.lang==='javascript').code.split('const server =')[0];write(dir,'ssr-check.mjs',ssrCode);const {createPage}=await import('./ssr-check.mjs');const rendered=await renderToString(createPage('<SSR>'));assert(rendered.includes('&lt;SSR&gt;'));assert(rendered.includes('由伺服器產生 HTML'));results['content/post/vue/'+files[28]]='直接匯入本文createPage，SSR renderToString輸出及文字轉義通過；HTTP與hydration非此測試範圍';
console.log('PASS reactive stores, memory router and SSR');
// JSON/YAML code fence syntax across all articles.
const review=JSON.parse(fs.readFileSync(path.join(root,'verification/note-review.json'),'utf8'));
let configs=0;
for(const row of review){for(const b of blocks(fs.readFileSync(path.join(root,row.path),'utf8'))){if(b.lang==='json'){JSON.parse(b.code);configs++;}if(['yaml','yml'].includes(b.lang)){YAML.parse(b.code);configs++;}}}
console.log('PASS',configs,'JSON/YAML blocks');
const domFiles=['dynamic-table.md','select-JsonList.md','Hide-Button-when-printing.md'];
for(const name of domFiles){
 const doc=blocks(get('javascript/'+name)).find(b=>b.lang==='html').code;
 let prints=0;const dom=new JSDOM(doc,{runScripts:'dangerously',beforeParse(window){window.print=()=>prints++;}});const {document,Event}=dom.window;
 if(name==='dynamic-table.md'){
  const input=document.querySelector('#query');
  const rows=[...document.querySelectorAll('tbody tr')];
  assert.equal(rows.length,3);
  assert.equal(rows[1].cells[1].textContent,'<示例機構>');
  assert.equal(rows[1].cells[1].childElementCount,0);
  assert.equal(document.querySelector('[role=status]').textContent,'顯示 3 / 3 筆');
  for(const [query,codes] of [
   ['001',['001']], ['示例',['002']], ['  vUe ',['003']], ['1營',[]],
   ['001 營火',[]], ['missing',[]], ['  ',['001','002','003']], ['', ['001','002','003']]
  ]){
   input.value=query;
   input.dispatchEvent(new Event('input'));
   assert.deepEqual(rows.filter(row=>!row.hidden).map(row=>row.cells[0].textContent), codes);
   assert.ok(rows.every(row=>row.cells.length===2 && [...row.cells].every(cell=>!cell.hidden)));
   assert.equal(document.querySelector('[role=status]').textContent,
    codes.length ? `顯示 ${codes.length} / 3 筆` : '沒有符合的機構');
  }
  results['content/post/javascript/'+name]='jsdom 直接測試渲染、逐欄搜尋、跨欄誤判、整列隱藏、計數與清空';
  dom.window.close();
  continue;
 }
 if(name==='select-JsonList.md'){const select=document.querySelector('select');select.value='002';select.dispatchEvent(new Event('change'));assert.equal(document.querySelector('#result').textContent,'已選：002 山城機構');
 select.value = '';
 select.dispatchEvent(new Event('change'));
 assert.equal(document.querySelector('#result').textContent, '尚未選擇');
 for(const raw of ['{}','INVALID','[{"code":2,"name":"山城機構"}]']){const modified=doc.replace(/const raw = '[^']*';/,`const raw = ${JSON.stringify(raw)};`);const fail=new JSDOM(modified,{runScripts:'dangerously'});assert(fail.window.document.querySelector('select').disabled);assert(fail.window.document.querySelector('#result').textContent);fail.window.close();}}
 if(name==='Hide-Button-when-printing.md'){document.querySelector('button').click();assert.equal(prints,1);assert(document.querySelector('style').textContent.includes('@media print'));}
 results['content/post/javascript/'+name]='本文HTML直接於jsdom執行，核對DOM／事件與錯誤分支；列印只驗證print呼叫及樣式，紙張輸出未實機測試';dom.window.close();
}
for(const name of ['joinWillJavaScriptCourse.md']){const b=blocks(get('javascript/'+name));write(dir,'js-output.cjs',b.find(b=>b.lang==='javascript').code);const out=spawnSync(process.execPath,[dir+'/js-output.cjs'],{encoding:'utf8'});assert.equal(out.stdout.trim(),b.find(b=>b.lang==='text').code.trim());results['content/post/javascript/'+name]='Node實際執行，輸出與本文一致';}
// Exercise the movie loader from chapter 29 with controlled HTTP responses.
const movieScript = parse(extracted[29].find(b => b.lang === 'vue').code).descriptor.scriptSetup.content;
const loader = movieScript.slice(movieScript.indexOf('async function load()'), movieScript.lastIndexOf('onMounted(load)'));
assert.ok(loader.includes('response.json()'));
write(dir, 'movie-loader.mjs', `export async function runMovieLoad(fetch, movies, loading, error) {
  ${loader.replace('import.meta.env.BASE_URL', "'/demo/'")}
  return load();
}`);
const {runMovieLoad} = await import('./movie-loader.mjs');
for (const [body, type, status, message] of [
  ['', 'text/plain', 404, 'HTTP 404'],
  ['<html>', 'text/html', 200, '預期收到 JSON，請檢查 movies.json 的路徑'],
  ['[null]', 'application/json', 200, '電影資料格式不正確'],
  ['{}', 'application/json', 200, '電影資料格式不正確'],
  ['[]', 'application/json', 200, ''],
]) {
  const movies = ref([]), loading = ref(false), error = ref('previous');
  await runMovieLoad(url => {
    assert.equal(url, '/demo/movies.json');
    return new Response(body, { status, headers: { 'Content-Type': type } });
  }, movies, loading, error);
  assert.equal(loading.value, false);
  assert.equal(error.value, message);
}
const sampleMovies = JSON.parse(extracted[29].find(b => b.lang === 'json').code);
const movieRows = ref([]), movieError = ref(''), busy = ref(false);
await runMovieLoad(() => Response.json([sampleMovies[0], sampleMovies[0]]), movieRows, busy, movieError);
assert.equal(movieError.value, '電影編號重複');
await runMovieLoad(() => Response.json(sampleMovies), movieRows, busy, movieError);
assert.equal(movieError.value, '');
assert.deepEqual(movieRows.value, sampleMovies);
console.log('PASS movie response type, HTTP errors, invalid data, duplicate IDs and retry');
results['content/post/vue/'+files[29]]+='；模擬電影清單回應、錯誤與重試';
fs.writeFileSync(process.env.BLOG_RESULTS || '/tmp/blog-example-results.json',JSON.stringify(results,null,2));
console.log('PASS JavaScript DOM and exact stdout');
