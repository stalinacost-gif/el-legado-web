{
const WA='593991331004', GA_ID='G-XXXXXXXXXX', SITE='El Legado';
const $=s=>document.querySelector(s);
const esc=s=>String(s??'').replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'})[c]);
const store={get(k,d){try{return JSON.parse(localStorage.getItem(k))??d}catch(e){return d}},set(k,v){try{localStorage.setItem(k,JSON.stringify(v))}catch(e){}}};
const money=n=>'$'+n.toFixed(2);
const waLink=t=>`https://wa.me/${WA}?text=${encodeURIComponent(t)}`;
const PEND='<span class="pend">Por confirmar</span>';

/* ---------- datos del Excel (catálogo de 20 SKU) ---------- */
const XL=/*XL*/null;
const xp=id=>XL.prods.find(p=>p.id===id);
const xv=pid=>XL.vars.filter(v=>v.pid===pid).map(v=>({label:String(v.valor).replace(/^Única \((.*)\)$/,'$1'),sku:v.sku,stock:v.stock,price:null}));
const FAQ=XL.faq; /* 0 dónde · 1 mayoristas · 2 conservación · 3 platos y catering · 4 supermercados */
const FAM={
 manteca:{cons:'Conservar en lugar fresco y seco o en refrigeración para prolongar su frescura sin perder su textura cremosa.',faq:[2,1,0]},
 chicharron:{cons:null,faq:[0,1,4]},
 plato:{cons:null,faq:[3,0]},
 corte:{cons:'Mantener refrigerado entre 0 °C y 4 °C.',faq:[2,1,0]},
 catering:{cons:null,faq:[3,0]},
 servicio:{cons:null,faq:[1,4]}
};
const mayLb=(price,sku)=>({label:'Mayorista por libra (balde desde 20 lb)',sku,sug:1,price,unit:'lb',min:20});
const lb1=(price,sku,label='1 libra')=>({label,sku,sug:1,price,unit:'unidad'});

/* ---------- productos: tarjetas copiadas del diseño + resto del Excel ---------- */
const P=[
 {id:'01',img:'p01',wide:1,pill:'Más vendida',cat:'Manteca artesanal',name:'Manteca de Cerdo Artesanal (Frasco Minorista)',desc:'Manteca pura no hidrogenada, rica en ácido oleico (45%), ideal para cocina artesanal y dieta keto.',feat:'Triple filtrado · Pasteurizada',price:'$2',unit:'frasco de 1 libra',may:'Mayorista: $1.50/lb · balde desde 20 lb',g:1,slug:'manteca-de-cerdo-artesanal',xl:['P01','P02'],fam:'manteca',vars:[lb1(2,'LEG-MBL-LB','Frasco 1 libra'),...xv('P01'),...xv('P02'),mayLb(1.5,'LEG-MBL-MAY')]},
 {id:'02',img:'p02',cat:'Mayorista B2B',name:'Manteca de Cerdo Industrial (Balde Mayorista 5 kg)',desc:'Suministro directo con punto de fusión óptimo (36 °C – 40 °C) para hojaldración superior y alto rendimiento en panadería.',feat:'Baldes B2B · 5 kg',price:'$1.50',unit:'por libra · balde desde 20 lb',slug:'manteca-de-cerdo-balde-mayorista-5-kg',xl:['P03'],fam:'manteca',vars:xv('P03'),note:'El diseño anterior indica $1.50 por libra con balde desde 20 lb; falta confirmar el precio del balde de 5 kg.'},
 {id:'03',img:'p03',cat:'Gastronomía',name:'Platos Tradicionales: Fritada El Legado',desc:'Fritada dorada en paila con sazón autóctona, servida lista para disfrutar.',price:'Desde $4',unit:'platos hasta $8',g:1,slug:'fritada-el-legado',xl:['P08'],fam:'plato',vars:xv('P08'),note:'El diseño anterior indica platos desde $4 hasta $8; faltan los tamaños y el precio de cada uno.'},
 {id:'04',img:'p04',cat:'Gastronomía',name:'Platos Tradicionales: Mote con Chicharrón',desc:'Mote suave combinado con chicharrones crujientes preparados tradicionalmente.',slug:'mote-con-chicharron',xl:['P09'],fam:'plato',vars:xv('P09')},
 {id:'05',img:'p05',cat:'Condimento ancestral',name:'Mapahuira de Cerdo Artesanal',desc:'Asentado rico en umami concentrado de paila, ideal para sazonar masas típicas, refritos, empanadas y adobos.',price:'$2',unit:'por libra',may:'Mayorista: $1.50/lb · balde desde 20 lb',slug:'mapahuira-de-cerdo-artesanal',xl:['P06','P07'],fam:'manteca',vars:[lb1(2,'LEG-MAP-LB'),...xv('P06'),...xv('P07'),mayLb(1.5,'LEG-MAP-MAY')]},
 {id:'06',img:'p06',cat:'Subproductos tradicionales',name:'Chicharrón Fino',desc:'Chicharrón fino preparado tradicionalmente, listo para disfrutar, para revueltos o para tu negocio.',price:'$4',unit:'por libra',may:'Distribuidor: $3.00/lb · desde 20 lb',slug:'chicharron-fino',xl:['P12'],fam:'chicharron',vars:[lb1(4,'LEG-CHI-LB'),...xv('P12'),{...mayLb(3,'LEG-CHI-MAY'),label:'Distribuidor por libra (desde 20 lb)'}]},
 {id:'07',img:'p07',cat:'Subproductos tradicionales',name:'Chicharrón de Panceta',desc:'Panceta de cerdo dorada al estilo tradicional: capas de carne y piel crujiente con sabor auténtico.',price:'$5',unit:'por libra',may:'Distribuidor: $4.25/lb · desde 20 lb',slug:'chicharron-de-panceta',xl:['P13'],fam:'chicharron',vars:[lb1(5,'LEG-CHP-LB'),...xv('P13'),{...mayLb(4.25,'LEG-CHP-MAY'),label:'Distribuidor por libra (desde 20 lb)'}]},
 {id:'08',img:'p08',cat:'Cortes cárnicos',name:'Costillas de Cerdo Empacadas al Vacío',desc:'Cortes frescos de costilla seleccionada, empacados al vacío para garantizar higiene y máxima jugosidad.',price:'Consultar',unit:'precio por libra',slug:'costillas-de-cerdo-al-vacio',xl:['P15'],fam:'corte',vars:xv('P15')},
 {id:'09',img:'p09',cat:'Cortes cárnicos',name:'Lomo y Chuleta de Cerdo Empacados al Vacío',desc:'Cortes cárnicos magros e higiénicos, listos para cocina comercial u hogareña.',price:'Consultar',unit:'precio por libra',slug:'lomo-y-chuleta-de-cerdo-al-vacio',xl:['P14','P16'],fam:'corte',vars:[...xv('P14').map(v=>({...v,label:'Lomo fino · '+v.label})),...xv('P16').map(v=>({...v,label:'Chuleta · '+v.label}))]},
 {id:'10',img:'p10',cat:'Servicios',name:'Servicios de Catering & Eventos Masivos',desc:'Montaje de banquetes y freído profundo de alta estabilidad térmica para reuniones familiares y corporativas.',price:'Cotización',unit:'por evento',svc:1,slug:'catering-y-eventos',xl:['P20'],fam:'catering',vars:xv('P20')},
 {id:'11',img:'p11',cat:'Mayorista B2B',name:'Distribución y Logística B2B Directa',desc:'Abastecimiento puntual sin intermediarios para cadenas de restaurantes, comedores y panaderías.',price:'Cotización',unit:'B2B directa',svc:1,quote:1,slug:'distribucion-b2b',xl:[],fam:'servicio',vars:[]},
 /* productos del Excel sin tarjeta en el diseño anterior (foto pendiente) */
 {id:'12',img:'p12',extra:1,slug:'manteca-de-chancho-con-achiote',xl:['P04','P05'],fam:'manteca',vars:[...xv('P04'),...xv('P05')],name:'Manteca de Chancho con Achiote Artesanal'},
 {id:'13',img:'p13',extra:1,slug:'plato-de-hornado-artesanal',xl:['P10'],fam:'plato',vars:xv('P10')},
 {id:'14',img:'p14',extra:1,slug:'plato-de-costillas-bbq',xl:['P11'],fam:'plato',vars:xv('P11')},
 {id:'15',img:'p15',extra:1,slug:'panceta-de-cerdo-al-vacio',xl:['P17'],fam:'corte',vars:xv('P17')},
 {id:'16',img:'p16',extra:1,slug:'pulpa-de-cerdo-para-fritada',xl:['P18'],fam:'corte',vars:xv('P18')},
 {id:'17',img:'p17',extra:1,slug:'pack-panaderia-manteca-20-kg',xl:['P19'],fam:'manteca',vars:xv('P19')}
];
const SEGN=s=>/B2B/.test(s||'')&&/B2C/.test(s||'')?'Hogar y negocios (B2C y B2B)':/B2B/.test(s||'')?'Negocios (B2B)':'Hogar (B2C)';
P.forEach(p=>{
 const x=p.xl.map(xp).filter(Boolean), x0=x[0];
 if(p.extra){p.name=p.name||x0.nombre;p.cat=x0.cat;p.desc=x0.corta}
 p.catXL=x0?x0.cat:p.cat;
 p.canal=x0?SEGN(x0.seg):'Negocios (B2B)';
 p.iva=x0?x0.iva:null;
 p.corta=x0?x0.corta:p.desc;
 p.larga=[...new Set([p.extra?null:p.desc,...x.map(v=>v.larga)].filter(Boolean))];
 const one=x.length===1;
 p.seoT=one?x0.seoT:`${p.name} | El Legado`;
 const d=one?x0.seoD:p.desc;
 p.seoD=d.length>155?d.slice(0,d.lastIndexOf(' ',152))+'…':d;
 p.vars.forEach(v=>{v.unit=v.unit||'unidad'});
});
const bySlug=Object.fromEntries(P.map(p=>[p.slug,p]));
const priced=p=>p.vars.filter(v=>typeof v.price==='number');
const empaque=l=>/tarrina/i.test(l)?'Tarrina sellada':/balde|caja/i.test(l)?'Balde':/envase/i.test(l)?'Envase':/funda/i.test(l)?'Funda sellada':/paquete/i.test(l)?'Empacado al vacío':/plato/i.test(l)?'Plato preparado':/frasco/i.test(l)?'Frasco':/pax/i.test(l)?'Empaque térmico para catering':null;
const peso=l=>(String(l).match(/\d+(?:[.,]\d+)?\s?(?:kg|g)\b|\d+\s?libras?|\d+\s?lb|\d+\s?pax/i)||[null])[0];
const stockTxt=v=>v.stock==null?'Bajo pedido (anticipación por confirmar)':v.stock>0?`${v.stock} disponibles`:'Agotado';

/* ---------- render de tarjetas ---------- */
const MARQ=['100% Pura y Artesanal','45% Ácido Oleico','0% Grasas Trans','Libre de Transgénicos y Conservantes','Punto de Fusión 36–40 °C','Elaborado en Pelileo, Ecuador','Suministro B2B para Panaderías y Restaurantes'];
$('#track').innerHTML=[...MARQ,...MARQ].map(t=>`<span>${esc(t)}</span><i>•</i>`).join('');
const photo=p=>p.img?`<img src="img/${p.img}.jpg" alt="${esc(p.name)}" loading="lazy">`:`<div class="ph none" style="height:100%"><span>Foto pendiente</span></div>`;
const card=(p,i,list)=>`<article class="pc${p.wide?' wide':''}"><div class="ph"><a href="#${p.slug}" data-sel="${i}" data-list="${list}" aria-label="Ver ${esc(p.name)}">${photo(p)}</a>${p.wide?`<span class="pill">${esc(p.pill)}</span>`:''}</div><div class="bd"><div class="cat">${esc(p.cat)}</div><h3><a href="#${p.slug}" data-sel="${i}" data-list="${list}">${esc(p.name)}</a></h3><p>${esc(p.desc)}</p>${p.feat?`<div class="feat">${esc(p.feat)}</div>`:''}<div class="pr">${p.price?`<b>${esc(p.price)}</b><small>${esc(p.unit)}</small>`:p.extra?'<small style="margin:0">Precio por confirmar</small>':''}${p.may?`<span class="may">${esc(p.may)}</span>`:''}</div>${p.extra?'':`<a class="ord${p.g?' g':''}" href="${waLink(`Hola El Legado, quiero pedir: ${p.name}. ¿Me confirman disponibilidad y precio?`)}" target="_blank" rel="noopener" data-wa="tarjeta_${p.id}"><span class="ci"><i data-lucide="message-circle"></i></span>${p.svc?'Conocer el servicio':'Pedir por WhatsApp'}${p.g?' <i data-lucide="arrow-up-right" class="sm"></i>':''}</a>`}<a class="more" href="#${p.slug}" data-sel="${i}" data-list="${list}">${p.quote?'Ver servicio':'Ver ficha y comprar'} <i data-lucide="arrow-right"></i></a></div></article>`;
$('#cat').innerHTML=P.filter(p=>!p.extra).map(p=>card(p,P.indexOf(p),'catalogo')).join('')+`<article class="pc dark"><span class="ringbg"></span><div class="cat">Atención personalizada</div><h3>Atención Directa por WhatsApp</h3><p>Canal de pedidos inmediatos, cotizaciones mayoristas y atención personalizada.</p></article>`;
$('#more').innerHTML=P.filter(p=>p.extra).map(p=>card(p,P.indexOf(p),'catalogo_mas')).join('');
const B=[
 ['b01','Inocuidad & normativa','4','Grasas Purificadas y Seguridad Alimentaria','Por qué el filtrado físico, el control de temperatura y el envasado en caliente hacen posible una manteca segura, estable y libre de conservantes artificiales.'],
 ['b02','Panadería técnica','5','Rendimiento en Panadería Técnica','El punto de fusión de la manteca pura explica por qué los hojaldres suben crujientes y la miga retiene humedad donde las margarinas hidrogenadas fallan.'],
 ['b03','Gastronomía tradicional','4','El Secreto del Refrito Tradicional','La manteca pura es el vehículo idóneo de los aromas del ajo, la cebolla y el achiote: la física del refrito en paila, explicada.'],
 ['b04','Nutrición & ciencia','5','Perfil Lipídico de la Manteca No Hidrogenada','45% de ácido oleico —el mismo ácido graso del aceite de oliva— y cero grasas trans: el perfil real de la manteca de cerdo no hidrogenada.'],
 ['b05','Hostelería & catering','4','Optimización de Costos en Freído Profundo','Hasta 190 °C sin degradarse ni formar compuestos tóxicos: la estabilidad térmica de la manteca purificada como ventaja económica del freído profundo.'],
 ['b06','Subproductos de valor','4','Mapahuira y Asentados de Cocción','El asentado de la paila —la mapahuira— concentra humedad, color y umami como ninguna grasa vegetal sintética logra replicar.'],
 ['b07','Panadería técnica','4','Estandarización en Bizcochería Artesanal','Plastificación controlada en frío o a temperatura ambiente: la clave para que cada lote de bizcocho quede idéntico al anterior.'],
 ['b08','Comercio minorista','4','Empaque Comercial y Conservación','Recipientes opacos, cristal hermético y menos de 20 °C: cómo conservar la manteca intacta por más de seis meses.'],
 ['b09','Tendencias & salud','4','Resurgimiento de Grasas Animales en Dieta Keto','El auge de las dietas cetogénicas devolvió la manteca pura a las tiendas especializadas como súper alimento ancestral sin carbohidratos netos.'],
 ['b10','Logística B2B','4','Cadenas de Suministro Directo B2B','Las alianzas directas entre productor y cocinas…']
];
/*ART*/
B.forEach(b=>{const a=ART[b[0]];if(!a)return;b[4]=a.sum;const w=(a.body.replace(/<[^>]+>/g,' ')+' '+a.sum).split(/\s+/).filter(Boolean).length;b[2]=String(Math.max(2,Math.round(w/200)))});
const artHTML=a=>a.body.replace(/\{(\d+)\}/g,(m,n)=>`<sup class="cite">[${n}]</sup>`);
const bslug=b=>'blog-'+b[3].normalize('NFD').replace(/[\u0300-\u036f]/g,'').toLowerCase().replace(/[^a-z0-9]+/g,'-').replace(/^-|-$/g,'');
const byPost=Object.fromEntries(B.map(b=>[bslug(b),b]));
/* productos relacionados con cada artículo; datos que requieren fuente antes de publicar */
const BREL={b01:['01','02'],b02:['02','01'],b03:['01','05'],b04:['01'],b05:['02','01'],b06:['05'],b07:['02'],b08:['01'],b09:['01'],b10:['11','02']};
$('#posts').innerHTML=B.map(b=>`<article class="card"><div class="ph"><a href="#${bslug(b)}" data-post="${b[0]}" tabindex="-1" aria-hidden="true"><img src="img/${b[0]}.jpg" alt="${esc(b[3])}" loading="lazy"></a></div><div class="bd"><div class="meta">N.º ${b[0].slice(1)}<i>•</i>${b[2]} min de lectura</div><h3><a href="#${bslug(b)}" data-post="${b[0]}">${esc(b[3])}</a></h3><p>${esc(b[4])}</p><a class="read" href="#${bslug(b)}" data-post="${b[0]}">Leer artículo <i data-lucide="arrow-up-right"></i></a></div></article>`).join('');
const icons=()=>{if(window.lucide)lucide.createIcons()};

/* ---------- GA4 + consentimiento + monitor ---------- */
window.dataLayer=window.dataLayer||[];function gtag(){dataLayer.push(arguments)}window.gtag=gtag;
gtag('consent','default',{analytics_storage:'denied',ad_storage:'denied',ad_user_data:'denied',ad_personalization:'denied',wait_for_update:500});
gtag('js',new Date());gtag('config',GA_ID,{send_page_view:false});
let consent=store.get('leg_consent',null);
const LOG=[],META={select_item:null,view_item:'ViewContent',add_to_cart:'AddToCart',begin_checkout:'InitiateCheckout',add_payment_info:'AddPaymentInfo',purchase:'Purchase',generate_lead:'Lead',contact_whatsapp:'Contact'};
const item=(p,v,q=1,i)=>{const o={item_id:v?.sku||'LEG-'+p.id,item_name:p.name,item_brand:SITE,item_category:p.catXL,item_category2:p.canal,item_variant:v?.label||'Única',quantity:q};if(typeof v?.price==='number')o.price=v.price;if(i!=null)o.index=i;return o};
function track(name,params={}){
 const q={...params};if(q.items){q.currency='USD';q.value=+q.items.reduce((a,x)=>a+(x.price||0)*(x.quantity||1),0).toFixed(2)}
 const ga=!!consent?.an;if(ga)gtag('event',name,q);
 LOG.unshift({name,q,ga,meta:consent?.mk&&META[name]?META[name]:null,t:new Date().toLocaleTimeString('es-EC')});renderMon();
}
function renderMon(){
 $('#evn').textContent=LOG.length;
 $('#cst').textContent=consent?`GA4: ${consent.an?'sí':'no'} · Meta: ${consent.mk?'sí':'no'}`:'Sin decisión';
 $('#evl').innerHTML=LOG.length?LOG.slice(0,60).map(e=>`<div class="ev"><b>${esc(e.name)}</b>${e.ga?'<em>enviado a GA4</em>':'<em class="no">bloqueado: sin consentimiento</em>'}${e.meta?`<em>Meta: ${esc(e.meta)}</em>`:''} <small>${esc(e.t)}</small><pre>${esc(JSON.stringify(e.q,null,1))}</pre></div>`).join(''):'<p>Navega por la página para ver los eventos.</p>';
}
function setConsent(an,mk){consent={an,mk};store.set('leg_consent',consent);gtag('consent','update',{analytics_storage:an?'granted':'denied',ad_storage:mk?'granted':'denied',ad_user_data:mk?'granted':'denied',ad_personalization:mk?'granted':'denied'});$('#ck').classList.remove('on');renderMon()}
$('#ck-yes').onclick=()=>{const o=!$('#ckopts').hidden;setConsent(o?$('#ck-an').checked:true,o?$('#ck-mk').checked:true)};
$('#ck-no').onclick=()=>setConsent(false,false);
$('#ck-cfg').onclick=()=>{$('#ckopts').hidden=false;$('#ck-yes').textContent='Guardar'};
if(!consent)$('#ck').classList.add('on');
$('#mont').onclick=()=>{const on=$('#mon').classList.toggle('on');$('#mont').setAttribute('aria-expanded',on)};
$('#monc').onclick=()=>$('#mon').classList.remove('on');
document.querySelectorAll('[data-tab]').forEach(b=>b.onclick=()=>{document.querySelectorAll('[data-tab]').forEach(x=>x.setAttribute('aria-selected',x===b));$('#evl').hidden=b.dataset.tab!=='evl';$('#seo').hidden=b.dataset.tab!=='seo'});
{const CI={'Mantecas y Mapahuira':'droplet','Chicharrones y Snacks':'flame','Cortes de Cerdo al Vacío':'beef','Platos Típicos Preparados':'utensils','Packs Mayoristas B2B':'package'};
 $('#mega').innerHTML=`<div class="wrap">${XL.cats.map(c=>{const ps=P.filter(p=>p.catXL===c.nombre);return`<div><h4><i data-lucide="${CI[c.nombre]||'circle'}"></i>${esc(c.nombre)}</h4><ul>${ps.slice(0,4).map(p=>`<li><a href="#${p.slug}" data-sel="${P.indexOf(p)}" data-list="menu">${esc(p.name.replace(/^Platos Tradicionales: /,''))}</a></li>`).join('')}</ul>${ps.length>4?`<a class="all" href="#productos">Ver todos (${ps.length})</a>`:''}</div>`}).join('')}</div>`;
 $('#mega').addEventListener('click',e=>{if(e.target.closest('a'))document.activeElement.blur()});
 $('#mini').addEventListener('click',e=>{if(e.target.closest('[data-mini-open]'))openCart()});}
$('#menu').onclick=()=>{const on=$('#nav').classList.toggle('on');$('#menu').setAttribute('aria-expanded',on)};
$('#nav').addEventListener('click',()=>$('#nav').classList.remove('on'));

/* ---------- SEO y GEO ---------- */
const abs=u=>new URL(u,location.href).href;
const ORG={'@type':'LocalBusiness','@id':'#el-legado',name:SITE,description:'Producción y comercialización artesanal de derivados porcinos y platos tradicionales ecuatorianos.',telephone:'+593991331004',address:{'@type':'PostalAddress',streetAddress:'Mercado República de Argentina',addressLocality:'Pelileo',addressRegion:'Tungurahua',addressCountry:'EC'},openingHoursSpecification:[{'@type':'OpeningHoursSpecification',dayOfWeek:['Tuesday','Saturday'],opens:'07:00',closes:'19:00'}],areaServed:['Ambato','Pelileo','Riobamba']};
function setMeta(title,desc,ld){
 document.title=title;
 let m=$('meta[name=description]');if(!m){m=document.createElement('meta');m.name='description';document.head.appendChild(m)}m.content=desc;
 $('#ld').textContent=JSON.stringify(ld,null,1);
}
function geoText(p){
 const pv=priced(p),labels=p.vars.map(v=>v.label).join(', ');
 const pr=pv.length?`Precios publicados: ${pv.map(v=>`${v.label} ${money(v.price)}${v.unit==='lb'?' por libra':''}`).join('; ')}.`:'El precio se confirma por WhatsApp.';
 return `${p.name} es ${p.quote?'un servicio':'un producto'} de El Legado, marca artesanal de derivados porcinos con planta de producción en Ambato (Tungurahua, Ecuador).${labels?` Presentaciones: ${labels}.`:''} ${pr} Se retira en el Mercado República de Argentina de Pelileo, martes y sábados de 7:00 a 19:00.${/B2B/.test(p.canal)?' También se vende al por mayor a panaderías, restaurantes, carnicerías y catering.':''}`;
}
function productLD(p,faqs){
 const pv=priced(p);
 const ld={'@context':'https://schema.org','@graph':[
  {'@type':p.quote?'Service':'Product',name:p.name,description:p.corta,brand:{'@type':'Brand',name:SITE},category:p.catXL,image:p.img?[abs(`img/${p.img}.jpg`)]:undefined,sku:p.vars[0]?.sku,url:location.href,
   additionalProperty:specRows(p,p.vars[0]||{}).filter(r=>!/pend/.test(r[1])&&r[0]!=='Precio').map(r=>({'@type':'PropertyValue',name:r[0],value:r[1].replace(/<[^>]+>/g,'')})),
   offers:pv.length?pv.map(v=>({'@type':'Offer',name:v.label,sku:v.sku,price:v.price.toFixed(2),priceCurrency:'USD',availability:v.stock===0?'https://schema.org/OutOfStock':'https://schema.org/InStock',itemCondition:'https://schema.org/NewCondition',eligibleQuantity:v.min?{'@type':'QuantitativeValue',minValue:v.min,unitCode:'LBR'}:undefined,seller:{'@id':'#el-legado'}})):undefined},
  {'@type':'BreadcrumbList',itemListElement:[['Inicio',abs('#inicio')],['Productos',abs('#productos')],[p.catXL,abs('#productos')],[p.name,location.href]].map((b,i)=>({'@type':'ListItem',position:i+1,name:b[0],item:b[1]}))},
  {'@type':'FAQPage',mainEntity:faqs.map(f=>({'@type':'Question',name:f.q,acceptedAnswer:{'@type':'Answer',text:f.a}}))},
  ORG]};
 return ld;
}
function renderSeo(p){
 const t=document.title,d=$('meta[name=description]').content;
 const checks=p?[[t.length<=60,`Título SEO: ${t.length}/60 caracteres`],[d.length<=155,`Descripción SEO: ${d.length}/155 caracteres`],[!!p.img,'Foto propia del producto'],[priced(p).length>0,'Precio en datos estructurados (necesario para mostrar precio en Google)'],[p.vars.some(v=>v.stock!=null),'Disponibilidad (stock)'],[false,'Registro sanitario ARCSA'],[false,'Ingredientes y vida útil']]:[[t.length<=60,`Título: ${t.length}/60`],[d.length<=155,`Descripción: ${d.length}/155`],[true,'Datos de negocio local (dirección, horario, teléfono)']];
 $('#seo').innerHTML=`<p style="margin:6px 0">Vista previa en Google:</p><div class="serp"><div class="u">ellegado.ec › ${esc(p?p.slug:'')} <small>(dominio pendiente)</small></div><div class="t">${esc(t)}</div><div class="d">${esc(d)}</div></div><ul class="chkl">${checks.map(c=>`<li class="${c[0]?'ok1':'no1'}">${c[0]?'✓':'✗'} ${esc(c[1])}</li>`).join('')}</ul><p style="margin:8px 0 4px">Datos estructurados (JSON-LD) que leen Google y las IA:</p><div class="ev"><pre style="max-height:260px">${esc($('#ld').textContent)}</pre></div><p style="font-size:12px;color:#b9b6ae">En la tienda real cada ficha se publica como página HTML prerenderizada con estos datos, para que buscadores e IA la lean sin JavaScript.</p>`;
}

/* ---------- ficha de producto ---------- */
function specRows(p,v){
 const f=FAM[p.fam];
 return [
  ['SKU',v.sku?esc(v.sku)+(v.sug?' <small class="pend">(sugerido)</small>':''):PEND],
  ['Presentación',v.label?esc(v.label):'Según cotización'],
  ['Peso / porción',peso(v.label)?esc(peso(v.label)):PEND],
  ['Empaque',empaque(v.label||'')||(v.unit==='lb'?'Balde (venta por libra)':PEND)],
  ['Precio',typeof v.price==='number'?`${money(v.price)}${v.unit==='lb'?' por libra':''} · IVA incluido`:PEND],
  ['IVA',p.iva==null?PEND:p.iva?`${Math.round(p.iva*100)}% (incluido en el precio)`:'0% <small class="pend">(confirmar con el SRI)</small>'],
  ['Pedido mínimo',v.min?`${v.min} libras`:'1 unidad'],
  ['Disponibilidad',p.quote?'Bajo cotización':esc(stockTxt(v))],
  ['Canal de venta',esc(p.canal)],
  ['Categoría',esc(p.catXL)],
  ['Origen','Planta de producción en Ambato, Tungurahua'],
  ['Ingredientes',PEND],
  ['Vida útil',PEND],
  ['Conservación',f.cons?esc(f.cons):PEND],
  ['Transporte y cadena de frío',PEND],
  ['Registro sanitario ARCSA',PEND],
  ['Retiro','Mercado República de Argentina, Pelileo · martes y sábados, 7:00–19:00']
 ];
}
let cur=null;
function viewPost(b){
 const others=B.filter(x=>x!==b&&x[1]===b[1]).concat(B.filter(x=>x!==b&&x[1]!==b[1])).slice(0,3);
 const rel=(BREL[b[0]]||[]).map(id=>P.find(p=>p.id===id)).filter(Boolean);
 $('#view').innerHTML=`<section class="pdv"><div class="wrap">
 <nav class="crumbs" aria-label="Ruta"><a href="#inicio">Inicio</a> / <a href="#blog">Blog del sector</a> / ${esc(b[3])}</nav>
 <article class="art">
  <div class="cat">${esc(b[1])}</div>
  <h1>${esc(b[3])}</h1>
  <div class="meta">N.º ${b[0].slice(1)}<i>•</i>${b[2]} min de lectura<i>•</i>El Legado</div>
  <figure><img src="img/${b[0]}.jpg" alt="${esc(b[3])}"></figure>
  <p class="lead">${esc(b[4])}</p>
  ${ART[b[0]]?`<div class="abody">${artHTML(ART[b[0]])}</div>
  <section class="refs" aria-label="Referencias"><h2>Referencias</h2><ol>${ART[b[0]].refs.map(k=>`<li>${esc(R[k][0])} <a href="${R[k][1]}" target="_blank" rel="noopener nofollow">${esc(R[k][1].replace(/^https?:\/\//,'').slice(0,70))}</a></li>`).join('')}</ol></section>
  <div class="apend"><b>Borrador para revisión</b><p>Texto redactado con fuentes públicas. Antes de publicarlo debe revisarlo un profesional de nutrición o de tecnología de alimentos. Revisado por: <span class="pend">[PENDIENTE]</span>.</p></div>`:''}
  ${rel.length?`<h2>Productos relacionados</h2><div class="arel">${rel.map(p=>`<a href="#${p.slug}" data-sel="${P.indexOf(p)}" data-list="blog_${b[0]}"><span class="th">${p.img?`<img src="img/${p.img}.jpg" alt="">`:''}</span><span><b>${esc(p.name)}</b><small>${esc(p.cat)}</small></span><i data-lucide="arrow-right"></i></a>`).join('')}</div>`:''}
  <div class="acta"><a class="btn cu" href="#productos">Ver el catálogo</a><a class="btn wao" href="${waLink(`Hola El Legado, leí el artículo «${b[3]}» y quiero más información`)}" target="_blank" rel="noopener" data-wa="blog_${b[0]}"><i data-lucide="message-circle"></i>Consultar por WhatsApp</a></div>
 </article>
 <div class="amore"><h2>Más del blog</h2><div class="grid3">${others.map(x=>`<a class="card" href="#${bslug(x)}" data-post="${x[0]}"><div class="ph"><img src="img/${x[0]}.jpg" alt="${esc(x[3])}" loading="lazy"></div><div class="bd"><div class="meta">${esc(x[1])}<i>•</i>${x[2]} min</div><h3>${esc(x[3])}</h3></div></a>`).join('')}</div></div>
 </div></section>`;
 const d=b[4].length>155?b[4].slice(0,b[4].lastIndexOf(' ',152))+'…':b[4];
 setMeta(`${b[3]} | Blog El Legado`,d,{'@context':'https://schema.org','@graph':[ORG,{'@type':'BlogPosting',headline:b[3],description:b[4],image:abs(`img/${b[0]}.jpg`),articleSection:b[1],citation:ART[b[0]]?ART[b[0]].refs.map(k=>R[k][1]):undefined,wordCount:ART[b[0]]?ART[b[0]].body.replace(/<[^>]+>/g,' ').split(/\s+/).filter(Boolean).length:undefined,timeRequired:`PT${b[2]}M`,inLanguage:'es-EC',author:{'@id':'#el-legado'},publisher:{'@id':'#el-legado'},mainEntityOfPage:abs('#'+bslug(b))},{'@type':'BreadcrumbList',itemListElement:[{'@type':'ListItem',position:1,name:'Inicio',item:abs('#inicio')},{'@type':'ListItem',position:2,name:'Blog del sector',item:abs('#blog')},{'@type':'ListItem',position:3,name:b[3]}]}]});
 icons();
}
function viewProduct(p){
 const i=P.indexOf(p),faqs=FAM[p.fam].faq.map(k=>FAQ[k]).filter(Boolean);
 const rel=P.filter(x=>x!==p&&!x.quote&&(x.fam===p.fam||x.catXL===p.catXL)).slice(0,3);
 const v0=p.vars[0]||{};
 cur={p,vi:0,q:v0.min||1};
 $('#view').innerHTML=`<section class="pdv"><div class="wrap">
 <nav class="crumbs" aria-label="Ruta"><a href="#inicio">Inicio</a> / <a href="#productos">Productos</a> / ${esc(p.catXL)} / ${esc(p.name)}</nav>
 <div class="pdg">
  <div class="pimg${p.img?'':' ph none'}">${p.img?`<img src="img/${p.img}.jpg" alt="${esc(p.name)} de El Legado">`:'<span>Foto pendiente</span>'}</div>
  <div>
   <div class="cat">${esc(p.cat)}</div>
   <h1>${esc(p.name)}</h1>
   <p class="lead">${esc(p.corta)}</p>
   <div class="pp" id="pp"></div>
   ${p.vars.length?`<div class="lab">Presentación</div><div class="vars" role="group" aria-label="Presentación">${p.vars.map((v,k)=>`<button class="vb" data-v="${k}" aria-pressed="${k===0}">${esc(v.label)}</button>`).join('')}</div>
   <div class="buy"><div class="qty"><button id="qm" aria-label="Menos">−</button><output id="qn"></output><small id="qu"></small><button id="qp" aria-label="Más">+</button></div><button class="btn cu" id="add"><i data-lucide="shopping-bag"></i>Agregar al carrito</button></div>`:`<a class="btn cu" href="#mayoristas">Solicitar cotización B2B</a>`}
   <a class="btn wao" href="${waLink(`Hola El Legado, quiero información de: ${p.name}`)}" target="_blank" rel="noopener" data-wa="ficha_${p.id}"><i data-lucide="message-circle"></i>Pedir por WhatsApp</a>
   ${p.note?`<p class="pend" style="font-size:12.5px;margin-top:14px">${esc(p.note)}</p>`:''}
   <ul class="mini"><li><i data-lucide="map-pin"></i>Retiro en Pelileo: martes y sábados, 7:00–19:00</li><li><i data-lucide="factory"></i>Elaborado en nuestra planta de Ambato</li>${/B2B/.test(p.canal)?'<li><i data-lucide="store"></i>Venta mayorista para panaderías, restaurantes y catering</li>':''}<li><i data-lucide="truck"></i>Envíos a Ambato, Pelileo y Riobamba: <span class="pend">por confirmar</span></li></ul>
  </div>
 </div>
 <div class="pdc">
  <div><h2>Ficha técnica</h2><table class="spec" id="spec"></table></div>
  <div><div class="geo"><b>EN POCAS PALABRAS</b>${esc(geoText(p))}</div>
   <h2>Descripción</h2>${p.larga.map(t=>`<p>${esc(t)}</p>`).join('')}
   <h2 style="margin-top:28px">Conservación y consumo</h2><p>${FAM[p.fam].cons?esc(FAM[p.fam].cons):'<span class="pend">Instrucciones de conservación, calentamiento y consumo por confirmar.</span>'}</p>
   <h2 style="margin-top:28px">Preguntas frecuentes</h2><div class="faq">${faqs.map(f=>`<details><summary>${esc(f.q)}</summary><p>${esc(f.a)}</p></details>`).join('')}</div>
  </div>
 </div>
 ${rel.length?`<h2 style="margin:80px 0 26px">También te puede interesar</h2><div class="grid3">${rel.map(x=>card(x,P.indexOf(x),'relacionados')).join('')}</div>`:''}
 </div></section>`;
 const upd=()=>{const v=p.vars[cur.vi]||{};
  if($('#pp'))$('#pp').innerHTML=typeof v.price==='number'?`<b>${money(v.price)}</b><small>${v.unit==='lb'?'por libra · ':''}IVA incluido${v.min?` · mínimo ${v.min} lb`:''}</small>`:`<b class="tbd">Precio por confirmar</b>${p.price&&!p.quote?`<small>Referencia del diseño anterior: ${esc(p.price)} ${esc(p.unit)}</small>`:''}`;
  $('#spec').innerHTML=specRows(p,v).map(r=>`<tr><th scope="row">${esc(r[0])}</th><td>${r[1]}</td></tr>`).join('');
  if($('#qn')){$('#qn').textContent=cur.q;$('#qu').textContent=v.unit==='lb'?'lb':''}
  document.querySelectorAll('[data-v]').forEach(b=>b.setAttribute('aria-pressed',+b.dataset.v===cur.vi));
 };
 document.querySelectorAll('[data-v]').forEach(b=>b.onclick=()=>{cur.vi=+b.dataset.v;cur.q=Math.max(p.vars[cur.vi].min||1,1);upd();track('view_item',{items:[item(p,p.vars[cur.vi])]})});
 if($('#qm')){$('#qm').onclick=()=>{cur.q=Math.max(p.vars[cur.vi].min||1,cur.q-1);upd()};$('#qp').onclick=()=>{cur.q++;upd()};$('#add').onclick=()=>addToCart(p,cur.vi,cur.q)}
 upd();icons();
 setMeta(p.seoT,p.seoD,productLD(p,faqs));
 track('view_item',{items:[item(p,p.vars[0])]});
}

/* ---------- carrito ---------- */
let cart=store.get('leg_cart2',[]).filter(l=>P.find(p=>p.id===l.pid));
const lp=l=>P.find(p=>p.id===l.pid),lv=l=>lp(l).vars[l.vi];
const saveCart=()=>{store.set('leg_cart2',cart);$('#cc').textContent=cart.length;$('#cartbtn').setAttribute('aria-label',`Abrir carrito, ${cart.length} producto(s)`);renderMini()};
function renderMini(){
 if(!cart.length){$('#mini').innerHTML='<div class="em">Tu carrito está vacío</div>';return}
 const t=totals();
 $('#mini').innerHTML=cart.slice(0,4).map(l=>{const p=lp(l),v=lv(l);return`<div class="r"><span>${l.q} × ${esc(p.name)}<small>${esc(v.label)}</small></span><b>${typeof v.price==='number'?money(v.price*l.q):'Por confirmar'}</b></div>`}).join('')+(cart.length>4?`<div class="r"><small>y ${cart.length-4} más</small></div>`:'')+`<div class="t"><span>Subtotal</span><b>${money(t.sub)}</b></div>${t.pend?`<small style="display:block;color:#888;margin:-4px 0 10px">${t.pend} con precio por confirmar</small>`:''}<button class="btn cu full" type="button" data-mini-open>Ver carrito</button>`;
}
function addToCart(p,vi,q){const ex=cart.find(l=>l.pid===p.id&&l.vi===vi);ex?ex.q+=q:cart.push({pid:p.id,vi,q});saveCart();track('add_to_cart',{items:[item(p,p.vars[vi],q)]});openCart()}
function totals(){let sub=0,iva=0,pend=0;cart.forEach(l=>{const p=lp(l),v=lv(l);if(typeof v.price!=='number'){pend++;return}const t=v.price*l.q;sub+=t;iva+=t-t/(1+(p.iva||0))});return{sub,iva,pend}}
function renderCart(){
 $('#lines').innerHTML=cart.length?cart.map((l,k)=>{const p=lp(l),v=lv(l);return`<div class="line"><div class="th">${p.img?`<img src="img/${p.img}.jpg" alt="">`:'<div class="ph none" style="height:100%"></div>'}</div><div><b>${esc(p.name)}</b><small>${esc(v.label)} · ${esc(v.sku)}</small><small>${typeof v.price==='number'?money(v.price*l.q):'Precio por confirmar'}</small><div class="qty" style="margin-top:6px"><button data-dq="${k}" data-d="-1" aria-label="Quitar uno">−</button><output>${l.q}</output><small>${v.unit==='lb'?'lb':''}</small><button data-dq="${k}" data-d="1" aria-label="Agregar uno">+</button></div></div><button class="xb" data-rm="${k}" aria-label="Eliminar">✕</button></div>`}).join(''):'<p style="padding:30px 0;color:#888">Tu carrito está vacío.</p>';
 const t=totals();
 $('#tot').innerHTML=cart.length?`<div><span>Subtotal (IVA incluido)</span><b>${money(t.sub)}</b></div><div><small>IVA contenido</small><small>${money(t.iva)}</small></div>${t.pend?`<div class="pend"><small>${t.pend} producto(s) con precio por confirmar: se cotizan por WhatsApp</small></div>`:''}<div><small>Envío o retiro</small><small>Se elige en el siguiente paso</small></div><a class="btn cu full" href="#checkout" id="gochk">Continuar con el pedido</a>`:'<a class="btn out full" href="#productos" id="gochk">Ver productos</a>';
}
function openCart(){renderCart();$('#drawer').classList.add('on');$('#dclose').focus();track('view_cart',{items:cart.map(l=>item(lp(l),lv(l),l.q))})}
const closeCart=()=>$('#drawer').classList.remove('on');
$('#cartbtn').onclick=openCart;$('#dclose').onclick=closeCart;$('#shade').onclick=closeCart;
$('#drawer').addEventListener('click',e=>{
 if(e.target.id==='gochk'){closeCart();return}
 const b=e.target.closest('button');if(!b)return;
 if(b.dataset.rm!=null){const l=cart[+b.dataset.rm];track('remove_from_cart',{items:[item(lp(l),lv(l),l.q)]});cart.splice(+b.dataset.rm,1)}
 else if(b.dataset.dq!=null){const l=cart[+b.dataset.dq],d=+b.dataset.d,min=lv(l).min||1;if(d<0&&l.q<=min){track('remove_from_cart',{items:[item(lp(l),lv(l),l.q)]});cart.splice(+b.dataset.dq,1)}else{l.q+=d;track(d<0?'remove_from_cart':'add_to_cart',{items:[item(lp(l),lv(l),1)]})}}
 else return;saveCart();renderCart();
});
document.addEventListener('keydown',e=>{if(e.key==='Escape'){closeCart();$('#mon').classList.remove('on')}});

/* ---------- checkout ---------- */
let co={step:1};
const its=()=>cart.map(l=>item(lp(l),lv(l),l.q));
function viewCheckout(){
 setMeta('Finalizar pedido | El Legado','Completa tu pedido de El Legado: retiro en Pelileo o entrega local.',{'@context':'https://schema.org','@graph':[ORG]});
 if(!cart.length&&co.step<3){$('#view').innerHTML=`<section class="pdv"><div class="wrap"><h1 style="font-size:36px">Tu carrito está vacío</h1><p><a class="btn cu" href="#productos">Ver productos</a></p></div></section>`;return}
 if(co.step===1&&!co.started){co.started=1;track('begin_checkout',{items:its()})}
 const t=totals(),steps=['Entrega o retiro','Pago','Confirmación'].map((s,k)=>`<span ${co.step===k+1?'aria-current="step"':''}>${k+1}. ${s}</span>`).join('');
 const sum=`<aside class="sum"><h3 style="font-size:20px;margin-bottom:10px">Resumen</h3>${cart.map(l=>{const v=lv(l);return`<div class="r"><span>${l.q}${v.unit==='lb'?' lb':' ×'} ${esc(lp(l).name)} <small>(${esc(v.label)})</small></span><b style="white-space:nowrap">${typeof v.price==='number'?money(v.price*l.q):'Por confirmar'}</b></div>`}).join('')}<p>Subtotal: <b>${money(t.sub)}</b><br><small>IVA contenido: ${money(t.iva)}</small></p><p class="pend" style="font-size:12px">Costo de envío y pedido mínimo por confirmar.</p></aside>`;
 let body='';
 if(co.step===1)body=`<form class="panel" id="f1" novalidate><h2 style="font-size:24px;margin-bottom:16px">¿Cómo recibes tu pedido?</h2>
  <label class="opt"><input type="radio" name="ship" value="Retiro en Pelileo" checked><span><b>Retiro en Pelileo</b><small>Mercado República de Argentina, martes o sábado de 7:00 a 19:00</small></span></label>
  <label class="opt"><input type="radio" name="ship" value="Retiro en planta Ambato"><span><b>Retiro en planta Ambato</b><small>Horario por confirmar</small></span></label>
  <label class="opt"><input type="radio" name="ship" value="Entrega a domicilio"><span><b>Entrega a domicilio</b><small>Ambato, Pelileo o Riobamba · costo y días por confirmar</small></span></label>
  <div class="r2" style="margin-top:14px"><div class="f"><label for="c1">Nombre completo *</label><input id="c1" autocomplete="name"></div><div class="f"><label for="c2">WhatsApp *</label><input id="c2" inputmode="tel" autocomplete="tel"></div></div>
  <div class="f"><label for="c3">Correo para tu comprobante</label><input id="c3" type="email" autocomplete="email"></div>
  <label class="chk"><input type="checkbox" id="c4"> Necesito factura con RUC o cédula</label>
  <label class="chk"><input type="checkbox" id="c5"> Acepto los términos y que mis datos se usen para gestionar este pedido. *</label>
  <button class="btn cu">Continuar al pago</button><p class="pend" id="f1o" role="status" style="font-size:12.5px"></p></form>`;
 if(co.step===2)body=`<form class="panel" id="f2"><h2 style="font-size:24px;margin-bottom:16px">Forma de pago</h2>
  <label class="opt"><input type="radio" name="pay" value="Tarjeta (pasarela)" checked><span><b>Tarjeta de crédito o débito</b><small>Pagas en la página segura de la pasarela (proveedor por elegir). No guardamos datos de tarjeta.</small></span></label>
  <label class="opt"><input type="radio" name="pay" value="Transferencia"><span><b>Transferencia bancaria</b><small>Te enviamos los datos por WhatsApp y confirmamos al recibir el comprobante.</small></span></label>
  <label class="opt"><input type="radio" name="pay" value="Efectivo al retirar"><span><b>Efectivo al retirar en Pelileo</b><small>Solo para retiro en el puesto.</small></span></label>
  <div class="btns" style="margin-top:14px"><button type="button" class="btn out" id="back1">Volver</button><button class="btn cu">Ir a pagar</button></div></form>`;
 if(co.step===3)body=`<div class="okbox"><h2>Pedido ${esc(co.tid)} recibido</h2><p>Entrega: <b>${esc(co.ship)}</b> · Pago: <b>${esc(co.pay)}</b></p><p>En la tienda real el evento <code>purchase</code> se envía solo cuando la pasarela confirma el pago o cuando registras la transferencia. Aquí lo simulas:</p><button class="btn cu" id="simpay" ${co.paid?'disabled':''}>${co.paid?'Pago confirmado':'Simular pago confirmado'}</button><p><a href="#inicio" style="text-decoration:underline">Volver al inicio</a></p></div>`;
 $('#view').innerHTML=`<section class="pdv"><div class="wrap"><nav class="crumbs"><a href="#inicio">Inicio</a> / Finalizar pedido</nav><h1 style="font-size:clamp(30px,4vw,42px)">Finalizar pedido</h1><div class="steps">${steps}</div><div class="co"><div>${body}</div>${co.step<3?sum:''}</div></div></section>`;
 const f1=$('#f1'),f2=$('#f2'),sp=$('#simpay');
 if(f1)f1.onsubmit=e=>{e.preventDefault();if(!$('#c1').value.trim()||!$('#c2').value.trim()||!$('#c5').checked){$('#f1o').textContent='Completa nombre, WhatsApp y la aceptación.';return}co.ship=f1.ship.value;track('add_shipping_info',{shipping_tier:co.ship,items:its()});co.step=2;viewCheckout()};
 if(f2){$('#back1').onclick=()=>{co.step=1;viewCheckout()};f2.onsubmit=e=>{e.preventDefault();co.pay=f2.pay.value;track('add_payment_info',{payment_type:co.pay,items:its()});co.tid='LEG-'+Date.now().toString().slice(-6);co.items=its();co.tax=+totals().iva.toFixed(2);co.step=3;viewCheckout()}}
 if(sp)sp.onclick=()=>{track('purchase',{transaction_id:co.tid,tax:co.tax,shipping:0,items:co.items});co.paid=1;cart=[];saveCart();sp.disabled=true;sp.textContent='Pago confirmado'};
 window.scrollTo(0,0);
}

/* ---------- enrutador por hash ---------- */
const HOME_T=document.title,HOME_D='Manteca de cerdo artesanal, mapahuira, chicharrón, cortes al vacío y platos tradicionales de El Legado. Venta en Pelileo y al por mayor en Ambato y Riobamba.';
let lastView=null;
function route(){
 const h=location.hash.slice(1);
 const p=bySlug[h],bp=byPost[h];
 if(p||bp||h==='checkout'){
  $('#home').hidden=true;$('#view').hidden=false;
  if(p){co={step:1};viewProduct(p);window.scrollTo(0,0)}else if(bp){viewPost(bp);window.scrollTo(0,0)}else viewCheckout();
  lastView=h;
 }else{
  const wasView=!$('#view').hidden;
  $('#view').hidden=true;$('#home').hidden=false;$('#view').innerHTML='';co={step:1};
  setMeta(HOME_T,HOME_D,{'@context':'https://schema.org','@graph':[ORG,{'@type':'WebSite',name:SITE,url:abs('#inicio')}]});
  const t=h&&document.getElementById(h);
  if(t)t.scrollIntoView();else if(wasView)window.scrollTo(0,0);
  if(lastView!=='home')track('page_view',{page_title:document.title,page_path:'/'});
  lastView='home';
 }
 if(p||bp||h==='checkout')track('page_view',{page_title:document.title,page_path:'/'+h});
 renderSeo(p);
}
window.addEventListener('hashchange',route);

/* ---------- eventos de la portada ---------- */
const seen=new Set();
const io=new IntersectionObserver(es=>es.forEach(e=>{if(!e.isIntersecting||seen.has(e.target.id)||$('#home').hidden)return;seen.add(e.target.id);
 if(e.target.id==='productos')track('view_item_list',{item_list_id:'catalogo',item_list_name:'Nuestra Colección Artesanal',items:P.filter(p=>!p.quote).map((p,i)=>item(p,p.vars[0],1,i))});
 else track('view_section',{section:e.target.id});}),{threshold:0,rootMargin:'0px 0px -40% 0px'});
['productos','mayoristas','catering','blog','puntos','contacto'].forEach(id=>io.observe(document.getElementById(id)));
document.addEventListener('click',e=>{
 const s=e.target.closest('[data-sel]');if(s){const p=P[+s.dataset.sel];track('select_item',{item_list_id:s.dataset.list,items:[item(p,p.vars[0],1,+s.dataset.sel)]});return}
 const w=e.target.closest('[data-wa]');if(w){track('contact_whatsapp',{location:w.dataset.wa});return}
 const po=e.target.closest('[data-post]');if(po){track('select_content',{content_type:'articulo_blog',content_id:po.dataset.post});return}
 const ev=e.target.closest('[data-ev]');if(ev){if(ev.getAttribute('href')==='#')e.preventDefault();track(ev.dataset.ev==='maps'?'click_maps':ev.dataset.ev==='phone'?'click_phone':'click_social',{label:ev.textContent.trim()})}
});
function openWA(text){const a=document.createElement('a');a.href=waLink(text);a.target='_blank';a.rel='noopener';document.body.appendChild(a);a.click();a.remove()}
$('#quote').addEventListener('submit',e=>{e.preventDefault();const v=id=>$(id).value.trim();
 if(!v('#q-emp')||!v('#q-vol')||!v('#q-per')||!v('#q-wa')){$('#q-out').textContent='Completa los campos marcados con *.';return}
 track('generate_lead',{lead_source:'cotizador_mayorista',business_type:v('#q-tipo')});$('#q-out').textContent='Abriendo WhatsApp con tu solicitud…';
 openWA(`Hola El Legado, solicito una cotización mayorista.\nEmpresa: ${v('#q-emp')}\nTipo: ${v('#q-tipo')}\nVolumen: ${v('#q-vol')}\nContacto: ${v('#q-per')} (${v('#q-wa')})\n${v('#q-req')}`)});
$('#cform').addEventListener('submit',e=>{e.preventDefault();const v=id=>$(id).value.trim();
 if(!v('#c-n')||!v('#c-m')){$('#c-out').textContent='Completa nombre y mensaje.';return}
 track('generate_lead',{lead_source:'formulario_contacto',subject:v('#c-a')||'sin asunto'});$('#c-out').textContent='Abriendo WhatsApp con tu mensaje…';
 openWA(`Hola El Legado, soy ${v('#c-n')}.${v('#c-a')?' Asunto: '+v('#c-a')+'.':''}\n${v('#c-m')}`)});

icons();saveCart();renderMon();route();
}
