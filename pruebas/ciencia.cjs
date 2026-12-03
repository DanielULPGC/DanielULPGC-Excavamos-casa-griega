const fs=require('node:fs'),vm=require('node:vm'),a=require('node:assert/strict');
const d=JSON.parse(fs.readFileSync('datos/yacimiento.json','utf8')),s=fs.readFileSync('fuente/plantilla.html','utf8');
const clip=(x,y)=>s.slice(s.indexOf(x),s.indexOf(y,s.indexOf(x)+1));
for(const l of ['es','en']){
 const t=d.textos[l];
 a.match(t.epIntro,/ficticio|inventad|fictional|invented/);a.match(t.retos.orden.ok,/corte|cut/);a.equal(t.nb.uses.datar,undefined);
 for(const [id,mat,use] of [['c_carbon','ceniza','nose'],['c_cer','barro','cocinar'],['hogar','piedra','cocinar'],['pesas','barro','tejer']]){
  const fields={mat,use,sure:'1'},saved={c_carbon:{mat:'ceniza',use:'datar',sure:'1',obs:'note'},copa:{mat:'barro',use:'datar',sure:'2',obs:''}};
  const ctx=vm.createContext({NB_KEY:d.actividades.cuaderno,NB_FINDS:Object.keys(d.actividades.cuaderno),FINDS:{[id]:{num:1}},ICON:{back:''},T:()=>t,esc:String,radios:()=>'',render:()=>{},refocus:()=>{},$:()=>null,
   fmt:(f,obj)=>f.replace(/{(\w+)}/g,(_,k)=>obj[k]??''),localStorage:{getItem:()=>JSON.stringify(saved),setItem:()=>{},removeItem:()=>{}},
   panelInner:{querySelector:q=>q==='#nbObs'?{value:'sample'}:{value:fields[/nb-(\w+)/.exec(q)[1]]}}
  });
  vm.runInContext(clip('var nbData=','function nbCount()')+clip('function renderNbForm(','function nbCopy('),ctx);
  a.equal(ctx.nbData.c_carbon.use,'nose'); a.equal(ctx.nbData.copa.use,'nose'); a.equal(ctx.nbData.c_carbon.obs,'note');
  ctx.nbDoSave(id);a.equal(ctx.nb.fb.matOk,true);
  a.ok(ctx.renderNbForm(id).includes(id==='pesas'?t.nb.useSame:t.nb.openUse[id]));
  a.ok(ctx.renderNbForm(id).includes('role="status"'));
 }
}

// 6.1.1 · coherencia de los textos corregidos
for(const r of d.cronologia.correlaciones) for(const l of ['es','en']) a.ok(d.textos[l].conj.corrWhy[r[6]],'falta corrWhy '+r[6]+' en '+l);
const todo=JSON.stringify(d.textos);
for(const x of ['ayuda a poner fecha','worth a lot for dating','Función:','lado a lado','lo hemos hecho nosotros','we did it ourselves','barniz negro','black gloss','"datar"']) a.ok(!todo.includes(x),'texto residual: '+x);
for(const l of ['es','en']) a.match(d.textos[l].dateWays[2].t,/carbón|charcoal/);
for(const p of ['index.html','descargas/excavacion-casa-griega.html']){
 const h=fs.readFileSync(p,'utf8');
 for(const m of h.matchAll(/<script\b([^>]*)>([\s\S]*?)<\/script>/gi)){
  if(m[1].includes('application/json'))a.deepEqual(JSON.parse(m[2]),d);else new vm.Script(m[2]);
 }
 if(p.startsWith('descargas'))a.doesNotMatch(h,/<(?:script|link)\b[^>]*\b(?:src|href)\s*=/i);
}
console.log('PASS: contenido ES/EN, coherencia 6.1.1, cuaderno con DOM simulado (migración «datar»), sintaxis y correspondencia de ambas salidas.');
