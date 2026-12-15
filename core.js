export const HISTORY_LIMIT=500;
export function cleanActions(input, validIds){
 if(!Array.isArray(input))return [];
 const colors=/^#[0-9a-f]{6}$/i;
 return input.slice(-HISTORY_LIMIT).flatMap(a=>{
  if(!a||!['fill','brush','crayon','glitter','eraser','stamp','clear'].includes(a.type))return [];
  if(a.type==='clear')return [{type:'clear'}];
  if(!colors.test(a.color||''))return [];
  if(a.type==='stamp')return Number.isFinite(a.x)&&Number.isFinite(a.y)&&['star','heart','flower'].includes(a.stamp)?[{type:'stamp',stamp:a.stamp,x:Math.max(0,Math.min(900,a.x)),y:Math.max(0,Math.min(680,a.y)),color:a.color,size:Math.max(16,Math.min(100,+a.size||45))}]:[];
  if(!validIds.has(a.region))return [];
  if(a.type==='fill')return [{type:'fill',region:a.region,color:a.color}];
  if(!Array.isArray(a.points)||!a.points.length)return [];
  const points=a.points.slice(0,1800).filter(p=>Array.isArray(p)&&p.length===2&&p.every(Number.isFinite)).map(([x,y])=>[Math.max(-50,Math.min(950,x)),Math.max(-50,Math.min(730,y))]);
  return points.length?[{type:a.type,region:a.region,color:a.color,size:Math.max(3,Math.min(75,+a.size||22)),points}]:[];
 });
}
export class History{
 constructor(actions=[]){this.actions=actions;this.future=[];}
 push(action){if(this.actions.length>=HISTORY_LIMIT)return false;this.actions.push(action);this.future=[];return true;}
 undo(){if(!this.actions.length)return false;this.future.push(this.actions.pop());return true;}
 redo(){if(!this.future.length)return false;this.actions.push(this.future.pop());return true;}
 get visible(){let i=this.actions.findLastIndex(a=>a.type==='clear');return this.actions.slice(i+1);}
 get hasArt(){return this.visible.length>0;}
}
export function wordSlug(word){return word.toLowerCase().replace(/[^a-z0-9]+/g,'-');}
export function speechDecision(last,word,now,force=false){return force||word!==last.word||now-last.time>2800;}
export function colorCount(actions){return new Set(actions.filter(a=>a.type!=='eraser').map(a=>a.color).filter(Boolean)).size;}
export class ArtStore{
 constructor(){this.db=null;this.fallback=false;this.error=null;}
 async open(){
  try{this.db=await new Promise((resolve,reject)=>{const r=indexedDB.open('alsakaker-color-wonder',1);r.onupgradeneeded=()=>r.result.createObjectStore('drawings',{keyPath:'id'});r.onsuccess=()=>resolve(r.result);r.onerror=()=>reject(r.error);r.onblocked=()=>reject(Error('Storage is blocked'));});}
  catch(e){this.fallback=true;this.error=e;}
  return this;
 }
 async all(){
  if(this.fallback){try{return JSON.parse(localStorage.getItem('cw-drawings')||'[]');}catch{return [];}}
  return new Promise((resolve,reject)=>{const r=this.db.transaction('drawings').objectStore('drawings').getAll();r.onsuccess=()=>resolve(r.result);r.onerror=()=>reject(r.error);});
 }
 async put(record){
  if(this.fallback){const records=await this.all(),i=records.findIndex(r=>r.id===record.id);const light={...record,thumb:null};i<0?records.push(light):records.splice(i,1,light);localStorage.setItem('cw-drawings',JSON.stringify(records));return;}
  return new Promise((resolve,reject)=>{const t=this.db.transaction('drawings','readwrite');t.objectStore('drawings').put(record);t.oncomplete=()=>resolve();t.onerror=()=>reject(t.error);t.onabort=()=>reject(t.error);});
 }
 async remove(id){
  if(this.fallback){localStorage.setItem('cw-drawings',JSON.stringify((await this.all()).filter(r=>r.id!==id)));return;}
  return new Promise((resolve,reject)=>{const t=this.db.transaction('drawings','readwrite');t.objectStore('drawings').delete(id);t.oncomplete=()=>resolve();t.onerror=()=>reject(t.error);});
 }
}
