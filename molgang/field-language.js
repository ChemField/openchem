import {terms} from './field-terms.js';
const picker=document.querySelector('#lang');
let locale='en';
try{locale=new URL(location).searchParams.get('lang')||localStorage.getItem(location.hostname==='5mart.ml'?'5mart.lang':'field.language')||'en'}catch{}
picker.value=locale;
if(!picker.value)picker.value=locale='en';
export function text(s){
 if(typeof s!=='string')return '';
 const dict=terms[locale]||{};
 if(Object.hasOwn(dict,s))return dict[s];
 return s.split(' · ').map(k=>Object.hasOwn(dict,k)?dict[k]:k).join(' · ');
}
export function nodeName(n){
 if(!n)return '';
 const name=n.lab||n.label||n.name||n.id||'';
 return n.ml?.[locale]||n.ml?.[locale==='yue'?'yue-Hant':locale==='zh'?'zh-Hans':locale]||text(name)
}
const ui=[];
for(const el of document.querySelectorAll('title,.bar,.bar *:not(option),#xr-hint,#xr-hint b,#enter-vr')){
 for(const t of el.childNodes)if(t.nodeType===3&&t.data.trim())ui.push([t,t.data])
}
export function bind(fn){
 function update(){
  locale=picker.value;
  document.documentElement.lang=locale==='yue'?'yue-Hant':locale==='zh'?'zh-Hans':locale;
  for(const [t,s] of ui)t.data=s.replace(s.trim(),text(s.trim()));
  fn(locale)
 }
 picker.addEventListener('change',()=>{
  try{localStorage.setItem(location.hostname==='5mart.ml'?'5mart.lang':'field.language',picker.value);const url=new URL(location);url.searchParams.set('lang',picker.value);history.replaceState(null,'',url)}catch{}
  update()
 });
 update()
}
