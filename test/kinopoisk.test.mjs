import {test} from 'node:test';
import assert from 'node:assert/strict';
import fs from 'node:fs';
import vm from 'node:vm';
const source=fs.readFileSync(new URL('../src/kinopoisk.js',import.meta.url),'utf8');
function boot(request){
 const destinations=[];
 const window=request?{webOS:{service:{request}}}:{};
 vm.runInNewContext(source,{window,location:{assign:url=>destinations.push(url)}});
 return {open:()=>window.MovieKombatKinopoisk.open({title:'1+1 & кино',year:2011}),destinations};
}
test('browser opens Kinopoisk search with escaped title and year, not TMDB ID',()=>{
 const app=boot();app.open();
 const url=new URL(app.destinations[0]);
 assert.equal(url.hostname,'www.kinopoisk.ru');
 assert.equal(url.searchParams.get('kp_query'),'1+1 & кино 2011');
});
test('native launch succeeds without navigating away',()=>{
 let id;
 const app=boot((uri,options)=>{assert.equal(uri,'luna://com.webos.applicationManager');id=options.parameters.id;options.onSuccess();});
 app.open();assert.equal(id,'com.685631.3411');assert.deepEqual(app.destinations,[]);
});
test('native failure and exceptions fall back to website',()=>{
 for(const request of [(_,o)=>o.onFailure(),()=>{throw new Error('Denied');}]){
 const app=boot(request);app.open();assert.equal(app.destinations.length,1);
 }
});
