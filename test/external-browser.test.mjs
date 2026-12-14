import {test} from 'node:test';
import assert from 'node:assert/strict';
import fs from 'node:fs';
import vm from 'node:vm';
const source=fs.readFileSync(new URL('../src/external-browser.js',import.meta.url),'utf8');
const url='https://www.google.com/search?q=film';
function boot(window={}){
 let timeout;const messages=[];
 vm.runInNewContext(source,{window,URL,setTimeout:fn=>{timeout=fn;return 1;},clearTimeout(){}});
 return {open:()=>window.MovieKombatBrowser.open(url,m=>messages.push(m)),messages,timeout:()=>timeout()};
}
test('requests native LG browser with Google target',()=>{
 let request;const app=boot({webOS:{service:{request:(uri,data)=>{assert.equal(uri,'luna://com.webos.applicationManager');request=data;}}}});
 app.open();assert.equal(request.parameters.id,'com.webos.app.browser');assert.equal(request.parameters.params.target,url);
 request.onSuccess({returnValue:true});assert.match(app.messages.at(-1),/выполнен/);
});
test('raw Palm bridge works when SDK is missing',()=>{
 let bridge;
 class Bridge{constructor(){bridge=this;}call(uri,payload){assert.equal(uri,'luna://com.webos.applicationManager/launch');assert.equal(JSON.parse(payload).params.target,url);}cancel(){}}
 const app=boot({PalmServiceBridge:Bridge});app.open();bridge.onservicecallback('{"returnValue":true}');assert.match(app.messages.at(-1),/выполнен/);
});
test('missing API reports failure without navigating within MSX',()=>{
 const app=boot();app.open();assert.match(app.messages.at(-1),/отсутствует/);
});
test('denial and timeout release pending state without navigating',()=>{
 let request,calls=0;const app=boot({webOS:{service:{request:(_,data)=>{calls++;request=data;}}}});
 app.open();app.open();assert.equal(calls,1);request.onFailure();assert.match(app.messages.at(-1),/Не удалось/);
 app.open();assert.equal(calls,2);app.timeout();assert.match(app.messages.at(-1),/не ответил/);
 request.onSuccess({returnValue:true});assert.match(app.messages.at(-1),/не ответил/);
});
