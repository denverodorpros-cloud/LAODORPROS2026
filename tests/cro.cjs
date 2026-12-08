const test = require('node:test'), assert = require('node:assert/strict'), fs = require('node:fs'), vm = require('node:vm'), cp = require('node:child_process');
const old = p => cp.execFileSync('git',['show','HEAD:'+p],{encoding:'utf8'}).replace(/\r/g,'');
const read = p => fs.readFileSync(p,'utf8').replace(/\r/g,'');
const services=['real-estate','pet','smoke','marijuana','vehicle'].map(p=>p+'-odor-removal-los-angeles.html').concat('services/index.html');
test('shared original form and protected integrations',()=>{
 const form=old('index.html').match(/<form class="estimate-form">[\s\S]*?<\/form>/)[0];
 for(const p of services){const h=read(p);assert.equal(h.match(/<form class="estimate-form">[\s\S]*?<\/form>/)[0],form);assert.equal((h.match(/id="estimate"/g)||[]).length,1);assert.ok(h.indexOf('id="estimate"')<h.indexOf('class="content-grid"')||p==='services/index.html'||h.indexOf('id="estimate"')<h.indexOf('class="container content-grid"'));assert.ok(h.includes('href="#estimate"'));}
 const pages=fs.readdirSync('.').filter(p=>p.endsWith('.html')).concat('services/index.html');
 for(const p of pages){assert.equal(read(p).match(/<form class="chat-estimate-form"[\s\S]*?<\/form>/)[0],old(p).match(/<form class="chat-estimate-form"[\s\S]*?<\/form>/)[0]);}
 for(const p of ['api/estimate.js','api/estimate/index.js','api/visitor.js','index.js','sitemap.xml','robots.txt','vercel.json'])assert.equal(read(p),old(p));
 const previousSubmit=old('script.js').match(/async function submitLead[\s\S]*?\n}/)[0];
 const nextSubmit=read('script.js').match(/async function submitLead[\s\S]*?\n}/)[0].replace(/  \/\/ Observability only:[\s\S]*?\n  return result;/,'  return result;');
 assert.equal(nextSubmit,previousSubmit.replace(/  \/\/ Observability only:[\s\S]*?\n  return result;/,'  return result;'));
 assert.ok(!fs.existsSync('mold-odor-removal-los-angeles.html'));
 assert.doesNotMatch(read('script.js'),/mold|musty|mildew/i);
});
test('events: success only, deduped, no PII; calls are clicks; attribution retained',async()=>{
 const events={},docEvents={},storage=new Map(),data=[];let response={ok:true,json:async()=>({ok:true,id:'lead-1'})};let submitHandler;
 const button={disabled:false};let status;
 const form={addEventListener(n,f){submitHandler=f;},querySelector(s){return s==='.form-status'?status:button},appendChild(v){status=v},reset(){}};
 const document={addEventListener(n,f){docEvents[n]=f},querySelector(){return null},querySelectorAll(s){return s==='.estimate-form'?[form]:[]},body:{dataset:{}},getElementById(){return {focus(){}}},createElement(){return {setAttribute(){},dataset:{}}},getElementsByTagName(){return [{parentNode:{insertBefore(){}}}];}};
 const window={dataLayer:data,location:{href:'https://www.laodorpros.com/pet-odor-removal-los-angeles?gclid=TEST&utm_source=google',origin:'https://www.laodorpros.com',pathname:'/pet-odor-removal-los-angeles'},addEventListener(n,f){events[n]=f},dispatchEvent(e){events[e.type]?.(e)}};
 const box={window,document,location:window.location,sessionStorage:{getItem:k=>storage.get(k),setItem:(k,v)=>storage.set(k,v)},URL,CustomEvent:class{constructor(type,opts){this.type=type;this.detail=opts.detail}},FormData:class{entries(){return Object.entries({Name:'PRIVATE',Email:'private@example.test',Service:'Pet Odor Removal'})}},fetch:async()=>response,Intl,console,setTimeout(){}};
 vm.runInNewContext(read('cro.js'),box);vm.runInNewContext(read('script.js'),box);
 await submitHandler({preventDefault(){}});await submitHandler({preventDefault(){}});
 assert.equal(data.filter(e=>e.event==='la_estimate_success').length,1);assert.equal(window.location.href,'/thank-you');
 response={ok:false,json:async()=>({error:'rejected'})};await submitHandler({preventDefault(){}});assert.equal(data.filter(e=>e.event==='la_estimate_success').length,1);
 response={ok:true,json:async()=>({ok:false,id:'invalid'})};await submitHandler({preventDefault(){}});assert.equal(data.filter(e=>e.event==='la_estimate_success').length,1);
 const a={getAttribute(){return 'tel:424-553-9449'},closest:s=>s==='.cro-mobile-actions'?{}:null};docEvents.click({target:{closest:()=>a}});assert.equal(data.at(-1).event,'la_phone_click');assert.equal(data.at(-1).placement,'mobile_bar');
 window.location.href='https://www.laodorpros.com/pet-odor-removal-los-angeles?gclid=TEST&utm_source=google';const link={getAttribute:()=>'/odor-removal-los-angeles#estimate',closest:()=>null};docEvents.click({target:{closest:()=>link}});assert.equal(link.href,'/odor-removal-los-angeles?gclid=TEST&utm_source=google#estimate');
 assert.doesNotMatch(JSON.stringify(data),/PRIVATE|private@example|gclid|TEST|conversion|send_to/);
});
