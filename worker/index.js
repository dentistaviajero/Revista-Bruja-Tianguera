// Bruja Noticias v2. Fuentes RSS/Atom y Google Noticias como índice de enlaces.
const ORIGIN="https://brujarevista.pages.dev";
// Fuentes editoriales regionales: Google Noticias indexa enlaces, no reproduce artículos.
// La disponibilidad de resultados depende de la indexación de cada medio.
const queries=[
["veracruz","site:xeu.mx/estado-de-veracruz Veracruz noticias"],
["coatzacoalcos","site:diariodelistmo.com Coatzacoalcos Veracruz"],
["sureste","(site:diariodelistmo.com Agua Dulce OR site:diariodelistmo.com Nanchital OR site:diariodelistmo.com Minatitlán OR site:diariodelistmo.com Acayucan OR site:tabascohoy.com Tabasco)"],
["las-choapas","(site:presencia.mx Las Choapas OR site:diariodelistmo.com Las Choapas OR site:laschoapas.gob.mx Las Choapas)"],
["mexico","México noticias nacionales site:xeu.mx OR site:cnnespanol.cnn.com OR site:jornada.com.mx"],
["internacional","mundo noticias internacionales site:cnnespanol.cnn.com OR site:xeu.mx"],
["finanzas","economía dólar inflación México site:xeu.mx OR site:eleconomista.com.mx"],
["ciencia","ciencia tecnología inteligencia artificial IA site:xeu.mx OR site:unam.mx"],
["salud","salud investigación médica tratamientos vacunas site:unam.mx OR site:xeu.mx"],
["crianza","lactancia materna crianza infancia odontopediatría embarazo"],
["belleza","(site:vogue.mx/belleza OR site:vogue.mx/moda OR site:glamour.es/belleza OR site:glamour.es/moda) (cabello OR maquillaje OR moda OR piel OR uñas OR belleza)"],
["espectaculos","espectáculos música cine artistas site:xeu.mx OR site:xeva.com.mx"],
["deportes","(site:mediotiempo.com OR site:record.com.mx OR site:espn.com.mx OR site:as.com/mx OR site:tudn.com) (Liga MX OR futbol OR boxeo OR beisbol OR basquetbol OR deporte)"],
["cultura","cartelera cultural Veracruz Coatzacoalcos eventos site:uv.mx"],
["viral","curiosidades viral cultura internet site:xeu.mx"],
["alertas","Protección Civil Veracruz CONAGUA frente frío lluvias sitio oficial"]
];
const feeds=queries.map(([section,q])=>({section,name:"Google Noticias · enlaces de medios",url:"https://news.google.com/rss/search?q="+encodeURIComponent(q+" when:3d")+"&hl=es-419&gl=MX&ceid=MX:es-419"}));
// Fuentes en español especializadas: priorizar moda, maquillaje y cuidados personales.
feeds.push({section:"belleza",name:"Vogue México",url:"https://www.vogue.mx/feed/rss",limit:12});
feeds.push({section:"belleza",name:"Vogue España",url:"https://www.vogue.es/feed/rss",limit:12});
feeds.push({section:"belleza",name:"S Moda · El País",url:"https://feeds.elpais.com/mrss-s/list/ep/site/elpais.com/section/smoda",limit:12});
// Cine, series y streaming en español: Netflix, Disney+, Prime Video y HBO Max.
feeds.push({section:"espectaculos",name:"Espinof · Cine y streaming",url:"https://www.espinof.com/feedburner.xml",limit:16});
feeds.push({section:"espectaculos",name:"SensaCine · Cine y series",url:"https://www.sensacine.com/rss/noticias.xml",limit:16});
// Deportes: fuentes oficiales o RSS publicados; ESPN directo puede bloquear robots, por eso Google Noticias indexa sus notas.
feeds.push({section:"deportes",name:"BBC Sport · Internacional",url:"https://feeds.bbci.co.uk/sport/rss.xml",limit:8});
feeds.push({section:"deportes",name:"Motorsport Latinoamérica · F1",url:"https://lat.motorsport.com/rss/f1/news/",limit:8});
feeds.push({section:"internacional",name:"Noticias ONU",url:"https://news.un.org/feed/subscribe/es/news/all/rss.xml",limit:1});
// Canales candidatos: comprobar en diagnóstico de producción antes de confirmar disponibilidad.
feeds.push({"section":"belleza","name":"Trendencias","url":"https://www.trendencias.com/feedburner.xml","limit":8});
feeds.push({"section":"belleza","name":"Glamour México","url":"https://www.glamour.mx/feed/rss","limit":8});
feeds.push({"section":"belleza","name":"Allure","url":"https://www.allure.com/feed/rss","limit":8});
feeds.push({"section":"ciencia","name":"Xataka México","url":"https://www.xataka.com.mx/feedburner.xml","limit":8});
feeds.push({"section":"gamers","name":"3DJuegos","url":"https://www.3djuegos.com/feedburner.xml","limit":8});
feeds.push({"section":"gamers","name":"Nintenderos","url":"https://www.nintenderos.com/feed/","limit":8});
feeds.push({"section":"gamers","name":"VidaExtra","url":"https://www.vidaextra.com/feedburner.xml","limit":8});
feeds.push({"section":"asia-pop","name":"Soompi","url":"https://www.soompi.com/feed","limit":8});
feeds.push({"section":"crianza","name":"Bebés y Más","url":"https://www.bebesymas.com/feedburner.xml","limit":8});
feeds.push({"section":"sabor-tradicion","name":"Directo al Paladar México","url":"https://www.directoalpaladar.com.mx/feedburner.xml","limit":8});
feeds.push({"section":"mexico","name":"24 Horas","url":"https://www.24-horas.mx/feed/","limit":8});
feeds.push({"section":"finanzas","name":"El Financiero","url":"https://www.elfinanciero.com.mx/arc/outboundfeeds/rss/?outputType=xml","limit":8});
feeds.push({"section":"deportes","name":"El Informador","url":"https://www.informador.mx/rss/ultimas-noticias.xml","limit":8});

// Fuentes complementarias: índice de enlaces, no RSS directo de cada medio.
[["las-choapas","(site:presencia.mx OR site:diariodelistmo.com OR site:laschoapas.gob.mx) \"Las Choapas\""],["coatzacoalcos","(site:imagendelgolfo.mx OR site:coatzacoalcos.gob.mx) Coatzacoalcos"],["veracruz","(site:diariodexalapa.com.mx OR site:e-veracruz.mx OR site:imagendeveracruz.mx) Veracruz"],["sureste","(site:tabascohoy.com OR site:diariopresente.mx) Tabasco OR (site:diariodelistmo.com OR site:imagendelgolfo.mx) (Minatitlán OR Acayucan OR Nanchital OR \"Agua Dulce\")"],["mexico","(site:animalpolitico.com OR site:jornada.com.mx) México"],["finanzas","(site:eleconomista.com.mx OR site:condusef.gob.mx) finanzas México"],["ciencia","(site:agenciasinc.es OR site:unam.mx OR site:hipertextual.com) ciencia tecnología"],["gamers","site:levelup.com videojuegos"],["asia-pop","(site:crunchyroll.com OR site:kpoplat.com OR site:animenewsnetwork.com OR site:koreaboo.com) anime OR kpop OR doramas"],["espectaculos","(site:tomatazos.com OR site:cinepremiere.com.mx) cine series"],["deportes","(site:mexico.as.com OR site:gob.mx/conade) deportes"],["salud","(site:medlineplus.gov OR site:paho.org OR site:who.int OR site:cochrane.org OR site:pubmed.ncbi.nlm.nih.gov) salud investigación"],["crianza","site:unicef.org crianza infancia lactancia"],["sabor-tradicion","(site:laroussecocina.mx OR site:cocinavital.mx OR site:mexicodesconocido.com.mx) recetas gastronomía"],["cultura","(site:inah.gob.mx OR site:uv.mx OR site:cultura.gob.mx) cultura Veracruz"],["viral","(site:maldita.es OR site:factual.afp.com) verificación viral"]].forEach(([section,q])=>feeds.push({section,name:"Google Noticias · fuentes complementarias",url:"https://news.google.com/rss/search?q="+encodeURIComponent(q+" when:3d")+"&hl=es-419&gl=MX&ceid=MX:es-419",limit:8}));
feeds.push({section:"internacional",name:"BBC Mundo",url:"https://feeds.bbci.co.uk/mundo/rss.xml",limit:8});
feeds.push({section:"internacional",name:"DW Español",url:"https://rss.dw.com/rdf/rss-sp-top",limit:8});
feeds.push({section:"deportes",name:"Marca USA · Liga MX vía Google Noticias",url:"https://news.google.com/rss/search?q="+encodeURIComponent("site:us.marca.com futbol Liga MX when:3d")+"&hl=es-419&gl=MX&ceid=MX:es-419",limit:8});
const decode=s=>(s||"").replace(/<!\[CDATA\[([\s\S]*?)\]\]>/g,"$1").replace(/<[^>]+>/g," ").replace(/&amp;/g,"&").replace(/&quot;/g,'"').replace(/&#39;|&apos;/g,"'").replace(/&lt;/g,"<").replace(/&gt;/g,">").replace(/&#(\d+);/g,(_,n)=>String.fromCharCode(+n)).replace(/\s+/g," ").trim();
function field(s,t){const m=s.match(new RegExp("<"+t+"(?:\\s[^>]*)?>([\\s\\S]*?)<\\/"+t+">","i"));return m?decode(m[1]):""}
function parse(xml,f){return (xml.match(/<item\b[^>]*>[\s\S]*?<\/item>/gi)||[]).slice(0,f.limit||8).map(x=>{let date=field(x,"pubDate");let ts=Date.parse(date);return {section:f.section,source:field(x,"source")||f.name,title:field(x,"title").slice(0,220),summary:"",url:field(x,"link"),date:Number.isFinite(ts)?new Date(ts).toISOString():null}}).filter(x=>x.title&&/^https:\/\//.test(x.url)&&x.date&&Date.now()-Date.parse(x.date)<7*864e5)}
// Prioridad editorial de portada: comunidad -> ciudad vecina -> estado -> sureste -> nacional -> internacional.
// Una emergencia con impacto regional explícito puede adelantar a una nota ordinaria.
// No se interpreta el contenido como alerta oficial ni se certifica su veracidad.
const LOCAL_SECTIONS=["las-choapas","coatzacoalcos","veracruz","sureste"];
const IMPACT=/(inundaci[oó]n|desbordamiento|evacuaci[oó]n|alerta roja|emergencia|hurac[aá]n|tormenta tropical|sismo|terremoto|derrame|fuga de amoniaco|cierre de carretera|bloqueo carretero|corte de agua|apag[oó]n|suspensi[oó]n de clases|incendio forestal)/i;
const REACH=/(las choapas|coatzacoalcos|agua dulce|nanchital|minatitl[aá]n|acayucan|veracruz|tabasco|sur de veracruz|sureste)/i;
function chooseFeatured(items){
 const now=Date.now();
 const candidates=items.filter(n=>n.title&&/^https:\/\//.test(n.url||"")&&n.date&&now-Date.parse(n.date)<=72*3600000&&Date.parse(n.date)<=now+3600000);
 const regional=candidates.filter(n=>LOCAL_SECTIONS.includes(n.section));
 const impactful=regional.filter(n=>IMPACT.test(n.title)&&REACH.test(n.title));
 const rank=n=>LOCAL_SECTIONS.indexOf(n.section);
 const recent=(a,b)=>Date.parse(b.date)-Date.parse(a.date);
 // Una emergencia de alcance local/regional supera noticias ordinarias, con preferencia por cercanía.
 if(impactful.length){impactful.sort((a,b)=>rank(a)-rank(b)||recent(a,b));return {...impactful[0],priorityReason:"impacto-regional-potencial"}}
 if(regional.length){regional.sort((a,b)=>rank(a)-rank(b)||recent(a,b));return {...regional[0],priorityReason:"proximidad"}}
 const national=candidates.filter(n=>n.section==="mexico"||n.section==="alertas");
 if(national.length){national.sort(recent);return {...national[0],priorityReason:"respaldo-nacional"}}
 const international=candidates.filter(n=>n.section==="internacional");
 if(international.length){international.sort(recent);return {...international[0],priorityReason:"sin-noticias-regionales"}}
 return null;
}
async function update(env){if(!env.NEWS_KV)throw Error("NEWS_KV no vinculado");let results=[];for(let i=0;i<feeds.length;i+=4)results.push(...await Promise.allSettled(feeds.slice(i,i+4).map(async f=>{let r=await fetch(f.url,{headers:{"Accept":"application/rss+xml, application/xml, text/xml"},signal:AbortSignal.timeout(10000)});if(!r.ok)throw Error(f.section+" "+r.status);return parse(await r.text(),f)})));let old=await env.NEWS_KV.get("latest","json")||{items:[]};let successes=results.filter(x=>x.status==="fulfilled");if(!successes.length)throw Error("Ninguna fuente RSS respondió");let fresh=successes.flatMap(x=>x.value);const ENTERTAINMENT=/(pel[ií]cula|cine|estreno|cartelera|taquilla|actor|actriz|director|serie|temporada|netflix|disney\+?|prime video|amazon|hbo|max|streaming|tr[aá]iler|marvel|avengers|televisi[oó]n|documental|animaci[oó]n|oscar|premio|rodaje|showrunner|spin.off)/i;fresh=fresh.filter(n=>n.section!=="espectaculos"||ENTERTAINMENT.test(n.title));const BEAUTY=/(belleza|maquillaje|cosm[eé]tic|cabello|pelo|peinado|corte de pelo|tinte|piel|facial|manicura|uñas|perfume|moda|tendencia|ropa|vestido|zapato|estilo|skincare|tratamiento|crema|serum|s[eé]rum|fragancia|labial)/i;fresh=fresh.filter(n=>n.section!=="belleza"||BEAUTY.test(n.title));let bySection=new Map(),seen=new Set();for(let n of [...fresh,...old.items]){if(!n.url||seen.has(n.url)||n.date&&Date.now()-Date.parse(n.date)>7*864e5)continue;seen.add(n.url);let list=bySection.get(n.section)||[];if(list.length<8){list.push(n);bySection.set(n.section,list)}}let items=[...bySection.values()].flat().sort((a,b)=>Date.parse(b.date||0)-Date.parse(a.date||0));let data={updatedAt:new Date().toISOString(),items,featured:chooseFeatured(items),feedsOk:successes.length,feedsTotal:feeds.length};await env.NEWS_KV.put("latest",JSON.stringify(data));return data}
function json(o,status=200){return new Response(JSON.stringify(o),{status,headers:{"content-type":"application/json; charset=utf-8","access-control-allow-origin":ORIGIN,"cache-control":"no-store"}})}
// Diagnóstico bajo demanda: no altera el contenido publicado ni NEWS_KV.
async function diagnose(){const results=await Promise.all(feeds.map(async(f,i)=>{const started=Date.now();try{const response=await fetch(f.url,{headers:{"Accept":"application/rss+xml, application/atom+xml, application/xml, text/xml"},signal:AbortSignal.timeout(10000)});const body=await response.text();const xml=/<(?:rss|feed|rdf:RDF)\b/i.test(body.slice(0,1500));const count=(body.match(/<item\b|<entry\b/gi)||[]).length;const articles=xml?parse(body,f):[];const status=!response.ok?"error":!xml?"error":!count?"sin-articulos":!articles.length?"sin-recientes":"funcionando";return {id:i+1,seccion:f.section,fuente:f.name,url:f.url,estado:status,http:response.status,articulosRSS:count,articulosRecientes:articles.length,tiempoMs:Date.now()-started,detalle:response.ok?(xml?"":"La respuesta no parece RSS/Atom"):"HTTP "+response.status}}catch(e){return {id:i+1,seccion:f.section,fuente:f.name,url:f.url,estado:"error",articulosRSS:0,articulosRecientes:0,tiempoMs:Date.now()-started,detalle:String(e.message||e)}}}));return {revisadoEn:new Date().toISOString(),total:results.length,resumen:{funcionando:results.filter(x=>x.estado==="funcionando").length,sinRecientes:results.filter(x=>x.estado==="sin-recientes"||x.estado==="sin-articulos").length,error:results.filter(x=>x.estado==="error").length},fuentes:results,nota:"Prueba de conexión bajo demanda; no publica noticias ni cambia la caché. RSS Atom puede necesitar un parser adicional para publicación."}}
async function weather(){let u="https://api.open-meteo.com/v1/forecast?latitude=17.91&longitude=-94.09&current=temperature_2m,relative_humidity_2m,precipitation,weather_code,wind_speed_10m&daily=temperature_2m_max,temperature_2m_min,precipitation_probability_max&timezone=America%2FMexico_City&forecast_days=3";let r=await fetch(u,{signal:AbortSignal.timeout(8000)});if(!r.ok)throw Error("Clima "+r.status);let x=await r.json();return {place:"Las Choapas, Veracruz",provider:"Open-Meteo",updatedAt:x.current?.time,current:x.current,daily:x.daily,disclaimer:"Pronóstico, no alerta oficial de Protección Civil."}}
export default {async fetch(req,env,ctx){let path=new URL(req.url).pathname;if(path==="/")return json({service:"bruja-noticias",status:"activo",endpoints:["/api/noticias","/api/clima","/api/diagnostico"]});if(path==="/api/diagnostico"){try{return json(await diagnose())}catch(e){return json({error:"No se pudo completar el diagnóstico"},503)}}if(path==="/api/clima"){try{return json(await weather())}catch(e){return json({error:"Pronóstico temporalmente no disponible"},503)}}if(path==="/api/noticias"){let d=await env.NEWS_KV?.get("latest","json");if(!d){try{d=await update(env)}catch(e){return json({updatedAt:null,items:[],featured:null,warning:"Sin primera carga; revise cron y registros"})}}if(d&&!Object.prototype.hasOwnProperty.call(d,"featured"))d.featured=chooseFeatured(d.items||[]);return json(d)}return json({error:"No encontrado"},404)},async scheduled(event,env,ctx){ctx.waitUntil(update(env).catch(e=>console.error("Noticias:",e.message)))}};