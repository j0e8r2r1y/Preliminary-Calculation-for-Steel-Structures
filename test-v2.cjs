const fs=require('fs'),assert=require('assert');
const html=fs.readFileSync(__dirname+'/index.html','utf8');
const els={},window={},Option=function(){},document={getElementById:id=>els[id]};
function el(id,value='',type=''){
 return els[id]={id,value,type,children:[],clientWidth:640,clientHeight:310,focus(){},add(){},checkValidity(){return true},get selectedIndex(){return +this.value},getContext:()=>new Proxy({measureText:()=>({width:50})},{get:(o,i)=>o[i]||(()=>{})}),replaceChildren(){this.innerHTML=''},firstChild:{},cloneNode(){return {...this}}}
}
for(const m of html.matchAll(/\bid="?([a-zA-Z]+)"?[ >\n]/g))el(m[1]);
els.preset.value='0';
Object.defineProperty(els.settings,'innerHTML',{set(s){
 this.elements=Array.from(s.matchAll(/<select id="(\w+)">([\s\S]*?)<\/select>|<input [^>]+>/g),m=>m[1]?el(m[1],m[2].match(/value="(\d+)" selected/)[1],'select-one'):el(m[0].match(/id="(\w+)"/)[1],m[0].match(/value="([^"]*)"/)[1],m[0].includes('type=text')?'text':'number'));
}});
// DOM stubs exercise the inline calculation script without a browser.
const checkSource=String.raw`console.log(H.length,C.length,$('metrics').innerHTML)
for(let i=0;i<presets.length;i++){
 $('preset').value=String(i);reset()
 for(view=0;view<3;view++){update();assert(valid);assert(!/NaN|Infinity|undefined/.test($('results').innerHTML))}
}
unlock();$('x').value='4,6';$('y').value='5,5';update()
assert($('metrics').innerHTML.includes('100.0 m²'))
assert.deepEqual(widths([4,6]),[2,5,3])
assert.equal(simple(2,6,hProfiles[0]).moment,9)
assert.equal(simple(2,6,hProfiles[0]).reaction,6)
assert(Math.abs(simple(2,6,{ix:1e8,sx:1e5}).delta-1.6875)<1e-8)
$('x').value='4,,6';update();assert(!valid&&!$('results').innerHTML)
$('x').value='4，6';$('link').value='1';$('support').value='6.058';update()
assert($('checks').innerHTML.includes('超過管制'))
$('support').value='6';update();assert(!$('checks').innerHTML.includes('超過管制'))
for(const id of ['up','down','localUp','localDown','ex','ey','span','cg'])$(id).value='1'
$('cfy').value='235';update();assert(!$('checks').innerHTML.includes('資料不足'));assert(!$('results').innerHTML.includes('待補'))
const snap=JSON.stringify({version:'steel-2.0',fields:Object.fromEntries(fields().map(e=>[e.id,String(e.value)]))})
reset();(async()=>{await $('file').onchange({target:{files:[{text:async()=>snap}]}});assert.equal($('x').value,'4，6');console.log('OK')})()
`;
eval(html.split('<script>')[1].split('</script>')[0]+checkSource)
