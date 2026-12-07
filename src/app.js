'use strict';

const STORAGE_KEY = 'reloop.prototype.v2';
const DEMO = {
  listings: [
    {id:'i1',title:'Geometry box sets',category:'School supplies',condition:'Good',quantity:4,weight:1.2,area:'Library help desk',description:'Complete sets with rulers and compasses. Great for a new student.',emoji:'📐',tone:'#edf1df',status:'available',owner:'Campus desk'},
    {id:'i2',title:'Class 8 science books',category:'Books',condition:'Good',quantity:6,weight:3.6,area:'Community reading room',description:'Previous-edition books with clean pages and intact bindings.',emoji:'📚',tone:'#e8e9f3',status:'available',owner:'Reading circle'},
    {id:'i3',title:'Reusable glass jars',category:'Everyday',condition:'Like new',quantity:12,weight:2.4,area:'South gate collection table',description:'Washed jars with lids. Suitable for storage or craft projects.',emoji:'🫙',tone:'#e7f0ed',status:'available',owner:'Neighbourhood group'},
    {id:'i4',title:'A3 drawing paper',category:'School supplies',condition:'Good',quantity:3,weight:1.5,area:'Art room notice desk',description:'Partly used packs. Most sheets remain blank and clean.',emoji:'🎨',tone:'#f4e9df',status:'available',owner:'Art club'},
    {id:'i5',title:'Cotton fabric offcuts',category:'Materials',condition:'Good',quantity:1,weight:2.1,area:'Workshop shelf',description:'Clean offcuts for patchwork, practice sewing or craft reuse.',emoji:'🧵',tone:'#f1e9e2',status:'available',owner:'Makers group'},
    {id:'i6',title:'Basic stationery bundle',category:'School supplies',condition:'Like new',quantity:5,weight:0.8,area:'Student support office',description:'Pens, pencils, sharpeners and unused notebooks in one bundle.',emoji:'✏️',tone:'#eef0dc',status:'available',owner:'Student support'},
    {id:'i7',title:'Paperback story collection',category:'Books',condition:'Good',quantity:8,weight:4.2,area:'Community reading room',description:'Mixed fiction and short-story books ready for another reader.',emoji:'📖',tone:'#eee8f1',status:'available',owner:'Reading circle'},
    {id:'i8',title:'Cardboard craft sheets',category:'Materials',condition:'Good',quantity:10,weight:1.8,area:'Art room notice desk',description:'Clean, flattened sheets for model-making and classroom projects.',emoji:'📦',tone:'#f1eadf',status:'available',owner:'Art club'}
  ],
  reports: [
    {id:'r1',area:'Market lane · east corner',type:'Plastic packaging',size:'Medium · several bags',description:'Packaging scattered beside the public bin.',status:'Needs assessment',date:'Today'},
    {id:'r2',area:'Library approach',type:'Overflowing bin',size:'Small · one bag or less',description:'Bin appears full; surrounding area needs checking.',status:'Queued',date:'Yesterday'},
    {id:'r3',area:'Canal-side path',type:'Mixed litter',size:'Large · needs organized support',description:'Visible from the pedestrian path. Do not enter the water or touch waste.',status:'Needs assessment',date:'Dec 06'}
  ],
  routes: [
    {id:'t1',title:'Collect clean notebooks for redistribution',material:'School supplies',amount:'18 notebooks',from:'Student support office',to:'Community reading room',status:'Queued',priority:'Standard',icon:'📓'},
    {id:'t2',title:'Match usable cardboard with art club',material:'Cardboard',amount:'Approx. 6 kg',from:'Market lane collection point',to:'Art club workshop',status:'In progress',priority:'Standard',icon:'📦'},
    {id:'t3',title:'Arrange approved battery collection',material:'Household batteries',amount:'Small sealed container',from:'Campus admin desk',to:'Approved specialist collector',status:'Queued',priority:'Safety route',icon:'🔋'},
    {id:'t4',title:'Redistribute geometry sets',material:'Learning materials',amount:'4 complete sets',from:'Library help desk',to:'Student support office',status:'Queued',priority:'Standard',icon:'📐'},
    {id:'t5',title:'Confirm textile reuse partner',material:'Clean fabric offcuts',amount:'Approx. 2.1 kg',from:'Workshop shelf',to:'Local maker group',status:'In progress',priority:'Standard',icon:'🧵'},
    {id:'t6',title:'Sort clean paper for collection',material:'Paper',amount:'Approx. 11 kg',from:'Classroom collection boxes',to:'Approved paper collector',status:'Queued',priority:'Standard',icon:'📄'},
    {id:'t7',title:'Check reusable bottle stock',material:'Reusable containers',amount:'9 containers',from:'Sports area storage',to:'School refill station',status:'Queued',priority:'Standard',icon:'🫙'}
  ],
  activity: [
    {icon:'↗',title:'Geometry sets listed for reuse',meta:'SecondLife Exchange · Library desk',value:'+4 items'},
    {icon:'⌖',title:'New litter hotspot reported',meta:'LitterSignal · Market lane',value:'1 report'},
    {icon:'⇢',title:'Cardboard recovery route updated',meta:'Recovery routes · Art club',value:'6 kg'},
    {icon:'✳',title:'Books passed to a new reader',meta:'Community reading room',value:'+8 books'}
  ],
  ledger: [
    {id:'a1',activity:'Geometry sets listed',pathway:'Reuse',weight:1.2,status:'Recorded',date:'Dec 08'},
    {id:'a2',activity:'Cardboard matched to art club',pathway:'Upcycling',weight:6.0,status:'In progress',date:'Dec 07'},
    {id:'a3',activity:'Books rehomed',pathway:'Reuse',weight:7.8,status:'Recorded',date:'Dec 07'},
    {id:'a4',activity:'Clean jars redistributed',pathway:'Reuse',weight:2.4,status:'Recorded',date:'Dec 06'},
    {id:'a5',activity:'Paper sent to collection stream',pathway:'Recycling',weight:9.5,status:'Recorded',date:'Dec 05'},
    {id:'a6',activity:'Fabric offcuts matched',pathway:'Upcycling',weight:2.1,status:'In progress',date:'Dec 04'}
  ],
  needs: [
    {id:'n1',title:'Geometry sets for incoming students',category:'School supplies',quantity:4,area:'Student support office',priority:'Time-sensitive',unitCost:350,description:'Complete sets with ruler, compass and protractor.',status:'Open'},
    {id:'n2',title:'Class 8 science books',category:'Books',quantity:8,area:'Community reading room',priority:'Standard',unitCost:480,description:'Previous editions are acceptable if pages and binding are intact.',status:'Open'},
    {id:'n3',title:'Drawing paper for weekend workshops',category:'School supplies',quantity:2,area:'Art room notice desk',priority:'Standard',unitCost:220,description:'Clean, mostly unused A3 sheets for student projects.',status:'Open'}
  ],
  baseline: {recoveredKg:99.4, rehomed:246, reports:18, routesDone:12, totalWeight:128.4}
};

const MATERIALS = [
  {name:'Paper & cardboard',emoji:'📄',tag:'Keep it dry',route:'Paper recycling or direct reuse',steps:['Separate clean, dry paper from food-soiled material.','Flatten cardboard to save storage space.','Reuse one-sided sheets for drafts before recycling.'],detail:'Wet, greasy or heavily contaminated paper may not be accepted in local paper streams. Confirm local collector rules.',caution:'Keep paper away from liquids and food waste. Never burn mixed packaging.' ,keywords:['paper','cardboard','carton','newspaper','magazine','worksheet','envelope','drawing paper']},
  {name:'Plastic containers',emoji:'🧴',tag:'Check resin & local rules',route:'Reuse first, then accepted plastic stream',steps:['Check whether the container is clean and safe to reuse.','Rinse out residue and let it dry.','Check the local collector’s accepted plastic types before placing it in a recycling stream.'],detail:'Plastic acceptance varies widely. A recycling symbol does not guarantee that a local facility accepts the item.',caution:'Do not reuse containers that held chemicals, fuels, pesticides or unknown substances for food or drinking water.',keywords:['plastic','bottle','container','packaging','wrapper','pet bottle']},
  {name:'Batteries',emoji:'🔋',tag:'Specialist collection',route:'Approved battery collection point',steps:['Keep batteries separate from general waste.','Store them dry and away from heat, children and metal objects.','Use an approved collection route; follow local guidance for damaged or swollen batteries.'],detail:'Battery chemistry and condition affect safe handling. A specialist collection route is required.',caution:'Do not open, crush, puncture, burn or place batteries in household recycling bins.',keywords:['battery','batteries','cell','power bank']},
  {name:'Clothes & textiles',emoji:'🧵',tag:'Wear, repair, share',route:'Reuse, repair or textile recovery',steps:['Check whether the item is clean and dry.','Offer wearable items through a trusted reuse exchange.','Consider repair, patchwork or textile collection for damaged fabric.'],detail:'Textile recycling capacity differs by location. Reuse is often the most practical first route for wearable items.',caution:'Do not donate wet, mouldy or contaminated textiles.',keywords:['clothes','clothing','uniform','shirt','fabric','textile','cloth','bag']},
  {name:'Electronics',emoji:'🔌',tag:'Keep out of general bins',route:'Repair or approved e-waste collection',steps:['Check whether the device can be safely repaired or reused.','Remove personal data before handing it over.','Use a qualified repairer or approved e-waste collection service.'],detail:'Electronic equipment can contain materials requiring specialist handling and data protection.',caution:'Do not dismantle electronics or batteries. Use qualified handlers for damaged equipment.',keywords:['electronic','electronics','phone','charger','laptop','computer','cable','keyboard','mouse','device']},
  {name:'Glass',emoji:'🫙',tag:'Reuse if suitable',route:'Safe reuse or accepted glass collection',steps:['Check for cracks and sharp edges.','Reuse intact jars or containers where appropriate.','Separate glass only where the local collection service accepts it.'],detail:'Not all glass types are interchangeable. Mirrors, ceramics, bulbs and window glass may need different routes.',caution:'Do not handle broken glass with bare hands. Keep it away from children and report hazardous debris.',keywords:['glass','jar','bottle','mirror','bulb','ceramic']},
  {name:'Food scraps',emoji:'🍃',tag:'Keep it separate',route:'Local composting or organic collection',steps:['Keep food scraps separate from dry recyclables.','Use a covered container to reduce pests and odour.','Check whether a community composting or municipal organic collection route exists.'],detail:'Composting acceptance varies. Some systems accept only fruit and vegetable scraps; others accept more.',caution:'Do not add meat, dairy or oily foods unless the local composting system specifically accepts them.',keywords:['food','scraps','organic','peels','vegetable','fruit','leaves']},
  {name:'School supplies',emoji:'✏️',tag:'Share before discarding',route:'SecondLife Exchange or repair',steps:['Check whether the item is complete and safe to use.','Bundle matching supplies to make them easier to redistribute.','List the item with its condition, quantity and a public hand-off location.'],detail:'Books, stationery, geometry sets, art supplies and backpacks can often help another learner.',caution:'Do not share items that are unsafe, mouldy or contaminated.',keywords:['school','stationery','pencil','pen','geometry','bag','backpack','ruler','eraser','calculator','notebook','textbook','workbook','book']}
];

const $ = (selector, root=document) => root.querySelector(selector);
const $$ = (selector, root=document) => [...root.querySelectorAll(selector)];
let state = loadState();
let activeFilter = 'all';
let toastTimer;

function clone(value){return JSON.parse(JSON.stringify(value));}
function loadState(){
  try{
    const saved = JSON.parse(localStorage.getItem(STORAGE_KEY));
    if(saved && saved.version===2) return {...clone(DEMO), ...saved.data};
  }catch(error){console.warn('RE:LOOP could not read saved demo data.',error);}
  return clone(DEMO);
}
function persist(){
  try{localStorage.setItem(STORAGE_KEY,JSON.stringify({version:2,data:state}));}
  catch(error){showToast('Browser storage is unavailable. Changes may not persist.');console.warn(error);}
}
function safeText(value){return String(value??'').replace(/[&<>"']/g,char=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[char]));}
function number(value, decimals=0){return Number(value||0).toLocaleString(undefined,{minimumFractionDigits:decimals,maximumFractionDigits:decimals});}
function showToast(message){const toast=$('#toast');toast.textContent=message;toast.classList.add('show');clearTimeout(toastTimer);toastTimer=setTimeout(()=>toast.classList.remove('show'),2600);}
function currentTotals(){
  const rehomedListingCount=state.listings.filter(item=>item.status==='completed').reduce((sum,item)=>sum+Number(item.quantity||1),0);
  return {weight:Number(state.baseline.totalWeight||0)+state.ledger.filter(item=>!['a1','a2','a3','a4','a5','a6'].includes(item.id)).reduce((sum,item)=>sum+Number(item.weight||0),0),
    rehomed:Number(state.baseline.rehomed||0)+rehomedListingCount,reports:Number(state.baseline.reports||0)+Math.max(0,state.reports.length-3),routesDone:Number(state.baseline.routesDone||0)+state.routes.filter(task=>task.status==='Completed').length,openTasks:state.routes.filter(task=>task.status!=='Completed').length,available:state.listings.filter(item=>item.status==='available').length};
}
function goTo(page){
  const known=['dashboard','sort','exchange','demand','litter','routes','impact'];
  if(!known.includes(page)) return;
  $$('.page').forEach(el=>el.classList.toggle('active',el.id===`page-${page}`));
  $$('.nav-link').forEach(el=>el.classList.toggle('active',el.dataset.page===page));
  const active=$(`.nav-link[data-page="${page}"]`);
  $('#breadcrumb-current').textContent=active?active.innerText.replace(/\s+/g,' ').trim():'Overview';
  $('#sidebar').classList.remove('open');
  window.scrollTo({top:0,behavior:'smooth'});
}
function renderDashboard(){
  const totals=currentTotals();
  $('#stat-recovered').innerHTML=`${number(totals.weight,1)}<span> kg</span>`;
  $('#flow-total').textContent=number(totals.weight,1);
  $('#stat-rehomed').textContent=number(totals.rehomed);
  $('#stat-reports').textContent=number(totals.reports);
  $('#stat-tasks').textContent=String(totals.openTasks).padStart(2,'0');
  $('#exchange-nav-count').textContent=String(totals.available).padStart(2,'0');
  $('#exchange-open-count').textContent=String(totals.available).padStart(2,'0');
  $('#demand-nav-count').textContent=String(state.needs.filter(need=>need.status!=='Fulfilled').length).padStart(2,'0');
  $('#activity-list').innerHTML=state.activity.slice(0,4).map(item=>`<div class="activity-row"><div class="activity-icon">${safeText(item.icon)}</div><div class="activity-copy"><strong>${safeText(item.title)}</strong><span>${safeText(item.meta)}</span></div><span class="activity-weight">${safeText(item.value)}</span></div>`).join('');
}
function findMaterial(query){
  const q=query.toLowerCase().trim();
  if(!q)return null;
  const ranked=MATERIALS.map(item=>({item,score:item.keywords.reduce((score,word)=>score+(q.includes(word)?word.length+10:0),0)})).filter(entry=>entry.score>0).sort((a,b)=>b.score-a.score);
  return ranked[0]?.item||null;
}
function renderSortResult(query){
  const target=$('#sort-result');
  const match=findMaterial(query);
  if(!query.trim()){
    target.innerHTML='<div class="empty-state panel"><div class="empty-icon">⌕</div><h3>Enter an item to begin.</h3><p>Try notebook, plastic bottle, battery or old uniform.</p></div>';
    return;
  }
  if(!match){
    target.innerHTML=`<div class="empty-state panel"><div class="empty-icon">?</div><h3>No confident match for “${safeText(query)}”.</h3><p>Try a broader material name, or check with your local waste authority before discarding it.</p></div>`;
    return;
  }
  target.innerHTML=`<div class="sort-result"><article class="panel sort-result-main"><span class="route-badge">● ${safeText(match.tag)}</span><h3>${match.emoji} ${safeText(match.name)}</h3><p><strong>Suggested next route:</strong> ${safeText(match.route)}. This is general guidance; acceptance depends on local services.</p><div class="route-steps">${match.steps.map((step,index)=>`<div class="route-step"><span class="step-number">0${index+1}</span><div><strong>${['Check first','Prepare it','Choose the route'][index]}</strong><span>${safeText(step)}</span></div></div>`).join('')}</div><div class="caution-box"><strong>Safety note</strong><br>${safeText(match.caution)}</div></article><aside class="panel sort-result-side"><h4>Why this route?</h4><p>${safeText(match.detail)}</p><h4 style="margin-top:18px">Next useful action</h4><p>${match.name==='School supplies'||match.name==='Clothes & textiles'?'List it in SecondLife Exchange so someone else can use it.':'Check your local collection provider for accepted materials and drop-off instructions.'}</p><button class="button button-dark full-button" style="margin-top:12px" data-go="${match.name==='School supplies'||match.name==='Clothes & textiles'?'exchange':'routes'}">${match.name==='School supplies'||match.name==='Clothes & textiles'?'Browse the exchange':'View recovery tasks'} <span>→</span></button></aside></div>`;
  const go=$('[data-go]',target);if(go)go.addEventListener('click',()=>goTo(go.dataset.go));
}
function renderMaterialCards(){
  $('#material-grid').innerHTML=MATERIALS.map(item=>`<button class="material-card" data-material="${safeText(item.name)}"><span class="material-emoji">${item.emoji}</span><strong>${safeText(item.name)}</strong><span>${safeText(item.tag)}</span></button>`).join('');
}
function renderListings(){
  const query=$('#exchange-search').value.toLowerCase().trim();
  const items=state.listings.filter(item=>(activeFilter==='all'||item.category===activeFilter)&&item.status!=='completed'&&(`${item.title} ${item.description} ${item.area} ${item.owner}`).toLowerCase().includes(query));
  $('#listing-grid').innerHTML=items.length?items.map(item=>`<article class="listing-card"><div class="listing-visual" style="background:${safeText(item.tone||'#eef3e9')}"><span class="listing-condition">${safeText(item.condition)}</span><span class="listing-object">${safeText(item.emoji||'♧')}</span></div><div class="listing-content"><span class="listing-category">${safeText(item.category)}</span><h3>${safeText(item.title)}</h3><p class="listing-desc">${safeText(item.description||'A useful item available for another owner.')}</p><div class="listing-meta"><span>⌖ ${safeText(item.area)}</span><span>${safeText(item.quantity)} available</span></div><div class="listing-action"><strong>${safeText(number(item.weight,1))} kg approx.</strong><button class="small-action" data-reserve="${safeText(item.id)}" ${item.status!=='available'?'disabled':''}>${item.status==='available'?'Request item':'Requested'}</button></div></div></article>`).join(''):'<div class="empty-list">No matching items. Try another search or category.</div>';
}
function reserveListing(id){
  const item=state.listings.find(entry=>entry.id===id);
  if(!item||item.status!=='available')return;
  item.status='reserved';
  item.statusLabel='Requested';
  const routeId=`t${Date.now()}`;
  state.routes.unshift({id:routeId,title:`Coordinate hand-off for ${item.title}`,material:item.category,amount:`Approx. ${number(item.weight,1)} kg · ${item.quantity} item(s)`,from:item.area,to:'Requested by community member',status:'In progress',priority:'Standard',icon:item.emoji||'↗',linkedListingId:item.id});
  state.activity.unshift({icon:'↗',title:`${item.title} hand-off requested`,meta:`SecondLife Exchange · ${item.area}`,value:`${item.quantity} item(s)`});
  persist();renderAll();showToast('Request saved locally. Complete the hand-off task after the item changes hands.');
}
function tokenize(value){
  const stop=new Set(['the','and','for','with','from','need','needs','some','set','sets','class','grade','new','used','a','an','of','to','in','on','by','is','are','your','our','group','students','student','books','book','paper','supplies','supply','material','materials','stationery','complete','unused','clean','good','previous','pages','intact','sheets','weekend','workshops']);
  return String(value||'').toLowerCase().replace(/[^a-z0-9\s]/g,' ').split(/\s+/).filter(word=>word.length>2&&!stop.has(word));
}
function scoreNeedMatch(listing,need){
  if(!listing||!need||listing.status!=='available'||need.status!=='Open'||listing.category!==need.category)return null;
  const supplyWords=new Set(tokenize(`${listing.title} ${listing.description||''}`));
  const needWords=tokenize(`${need.title} ${need.description||''}`);
  const overlap=[...new Set(needWords.filter(word=>supplyWords.has(word)))];
  if(!overlap.length)return null;
  const categoryScore=40;
  const termScore=Math.min(35,overlap.length===1?25:35);
  const supplyQty=Number(listing.quantity||0),needQty=Math.max(0,Number(need.quantity||0)-Number(need.fulfilledQuantity||0));
  const quantityScore=needQty>0?Math.round(20*Math.min(1,supplyQty/needQty)):0;
  const areaScore=String(listing.area||'').toLowerCase().split(/[^a-z0-9]+/).filter(Boolean).some(word=>word.length>3&&String(need.area||'').toLowerCase().includes(word))?5:0;
  return {score:Math.min(100,categoryScore+termScore+quantityScore+areaScore),overlap,categoryScore,termScore,quantityScore,areaScore,coverage:needQty?Math.min(100,Math.round(supplyQty/needQty*100)):0,remainingNeed:needQty};
}
function findMatchesForNeed(need){
  return state.listings.map(listing=>({listing,match:scoreNeedMatch(listing,need)})).filter(entry=>entry.match).sort((a,b)=>b.match.score-a.match.score);
}
function formatBDT(value){return `৳${Number(value||0).toLocaleString('en-BD',{maximumFractionDigits:0})}`;}
function renderDemand(){
  const needs=state.needs||[];
  const open=needs.filter(need=>need.status==='Open');
  const proposed=needs.filter(need=>need.status==='Match proposed');
  const fulfilled=needs.filter(need=>need.status==='Fulfilled');
  const confirmedValue=needs.reduce((sum,need)=>sum+Number(need.documentedReplacementValue||0),0);
  $('#demand-open-count').textContent=String(open.length).padStart(2,'0');
  $('#demand-proposed-count').textContent=String(proposed.length).padStart(2,'0');
  $('#demand-supply-count').textContent=String(state.listings.filter(item=>item.status==='available').length).padStart(2,'0');
  $('#demand-fulfilled-count').textContent=String(fulfilled.length).padStart(2,'0');
  $('#demand-intercept-count').textContent=String(fulfilled.length);
  $('#demand-intercept-value').textContent=formatBDT(confirmedValue);
  $('#demand-board').innerHTML=needs.map(need=>{
    const matches=need.status==='Open'?findMatchesForNeed(need):[];
    const statusClass=need.status==='Fulfilled'?'fulfilled':need.status==='Match proposed'?'proposed':'open';
    const statusCopy=need.status==='Fulfilled'?'HAND-OFF CONFIRMED':need.status==='Match proposed'?'MATCH PROPOSED':'OPEN NEED';
    const matchMarkup=matches.length?matches.slice(0,2).map(({listing,match})=>`<div class="match-card"><div class="match-main"><span class="match-score">${match.score}<small>/100</small></span><div><strong>${safeText(listing.title)}</strong><p>${safeText(listing.area)} · ${safeText(listing.quantity)} available · ${number(listing.weight,1)} kg approx.</p><div class="match-reasons"><span>Category +40</span><span>Terms +${match.termScore}</span><span>Quantity +${match.quantityScore}</span>${match.areaScore?'<span>Area +5</span>':''}</div><small class="match-explain">Shared terms: ${safeText(match.overlap.join(', '))}. Quantity covers ${match.coverage}% of the remaining ${match.remainingNeed} needed.</small></div></div><button class="small-action match-propose" data-propose-match="${safeText(need.id)}" data-listing-match="${safeText(listing.id)}">Propose hand-off ↗</button></div>`).join(''):'<div class="no-match">No eligible stock match yet. The need stays visible while the community adds supply.</div>';
    const remaining=Math.max(0,Number(need.quantity||0)-Number(need.fulfilledQuantity||0));
    return `<article class="need-card"><div class="need-card-head"><div><span class="need-category">${safeText(need.category)}</span><h3>${safeText(need.title)}</h3><p>${safeText(need.description||'No additional requirement notes.')}</p></div><span class="need-status ${statusClass}">${statusCopy}</span></div><div class="need-meta"><span>⌖ ${safeText(need.area)}</span><span>${remaining} of ${safeText(need.quantity)} still needed</span><span>${safeText(need.priority||'Standard')}</span>${Number(need.unitCost)>0?`<span>Est. ${formatBDT(need.unitCost)} / unit</span>`:''}</div>${need.fulfilledQuantity>0&&need.status!=='Fulfilled'?`<div class="need-state-note confirmed">${need.fulfilledQuantity} of ${need.quantity} units received · estimated replacement value recorded so far (estimate): ${formatBDT(need.documentedReplacementValue||0)}</div>`:''}${need.status==='Open'?`<div class="match-section"><div class="match-section-title"><strong>${matches.length?'Best available matches':'No direct match yet'}</strong><span>${matches.length?'EXPLAINABLE SCORE':'WAITING FOR SUPPLY'}</span></div>${matchMarkup}</div>`:need.status==='Match proposed'?'<div class="need-state-note">A supply match has been proposed. The recovery queue now holds the hand-off. The need will only count as fulfilled after that route is completed.</div>':`<div class="need-state-note confirmed">✓ Need fulfilled through a recorded hand-off · estimated replacement value ${formatBDT(need.documentedReplacementValue||0)}</div>`}</article>`;
  }).join('')||'<div class="empty-list">No needs posted yet. Add the first one to start matching.</div>';
  const available=state.listings.filter(item=>item.status==='available').slice(0,5);
  $('#demand-supply-preview').innerHTML=available.map(item=>`<div class="supply-chip"><span>${safeText(item.emoji||'♧')}</span><div><strong>${safeText(item.title)}</strong><small>${safeText(item.category)} · ${safeText(item.quantity)} available</small></div><b>${number(item.weight,1)} kg</b></div>`).join('')||'<div class="empty-list">No available supply. Add an item to SecondLife Exchange.</div>';
}
function proposeMatch(needId,listingId){
  const need=state.needs.find(item=>item.id===needId);
  const listing=state.listings.find(item=>item.id===listingId);
  const match=need&&listing?scoreNeedMatch(listing,need):null;
  if(!match)return;
  listing.status='reserved';
  need.status='Match proposed';
  const routeId=`t${Date.now()}`;
  const fulfilledQuantity=Math.min(Number(listing.quantity||0),Math.max(0,Number(need.quantity||0)-Number(need.fulfilledQuantity||0)));
  const listingWeightPortion=Number(listing.weight||0)*(fulfilledQuantity/Math.max(1,Number(listing.quantity||0)));
  const estimatedReplacementValue=Number(need.unitCost||0)*fulfilledQuantity;
  state.routes.unshift({id:routeId,title:`Confirm ${listing.title} for ${need.title}`,material:listing.category,amount:`${fulfilledQuantity} item(s) · approx. ${number(listingWeightPortion,1)} kg`,from:listing.area,to:need.area,status:'In progress',priority:need.priority==='Time-sensitive'?'Time-sensitive':'Standard',icon:listing.emoji||'↗',linkedListingId:listing.id,linkedNeedId:need.id,fulfilledQuantity,listingWeightPortion,estimatedReplacementValue});
  state.activity.unshift({icon:'⌁',title:`Supply matched to ${need.title}`,meta:`Demand Radar · ${listing.title} → ${need.area}`,value:`${match.score}/100 match`});
  persist();renderAll();showToast('Match proposed. It will count only after the hand-off is completed in Recovery Routes.');
}
function addNeed(form){
  const data=new FormData(form);
  const title=String(data.get('title')||'').trim();
  if(!title)return;
  const need={id:`n${Date.now()}`,title,category:String(data.get('category')),quantity:Math.max(1,Math.min(500,Number(data.get('quantity'))||1)),area:String(data.get('area')||'').trim(),priority:String(data.get('priority')||'Standard'),unitCost:Math.max(0,Math.min(100000,Number(data.get('unitCost'))||0)),description:String(data.get('description')||'').trim(),status:'Open'};
  state.needs.unshift(need);state.activity.unshift({icon:'⌁',title:`New demand posted: ${title}`,meta:`Demand Radar · ${need.area}`,value:`${need.quantity} needed`});
  persist();form.reset();$('#need-modal').hidden=true;renderAll();goTo('demand');showToast('Need published. RE:LOOP has checked the existing supply shelf.');
}
function renderReports(){
  $('#report-total').textContent=`${state.reports.length+15} reports logged`;
  $('#report-list').innerHTML=state.reports.slice().reverse().map(report=>`<article class="report-card"><span class="report-card-icon">⌖</span><div><strong>${safeText(report.area)}</strong><p>${safeText(report.type)} · ${safeText(report.size)} · ${safeText(report.date)}${report.description?`<br>${safeText(report.description)}`:''}</p></div><span class="report-status ${report.status==='Needs assessment'?'open':''}">${safeText(report.status)}</span></article>`).join('');
}
function renderRoutes(){
  const active=state.routes.filter(task=>task.status!=='Completed');
  $('#route-ready-count').textContent=String(active.filter(task=>task.status==='Queued').length).padStart(2,'0');
  $('#route-match-count').textContent=String(active.filter(task=>task.status==='In progress').length).padStart(2,'0');
  $('#route-done-count').textContent=String(currentTotals().routesDone).padStart(2,'0');
  $('#route-list').innerHTML=state.routes.map(task=>`<article class="route-task"><div class="route-task-icon">${safeText(task.icon)}</div><div class="route-task-main"><strong>${safeText(task.title)}</strong><p>${safeText(task.from)} → ${safeText(task.to)} · ${safeText(task.amount)}</p><div class="route-task-tags"><span class="task-tag">${safeText(task.material)}</span><span class="task-tag ${task.priority==='Safety route'?'urgent':''}">${safeText(task.priority)}</span><span class="task-tag">${safeText(task.status)}</span></div></div><div class="route-task-action"><span>${task.status==='Completed'?'RECORDED':'NEXT STEP'}</span><button class="small-action" data-complete-route="${safeText(task.id)}" ${task.status==='Completed'?'disabled':''}>${task.status==='Completed'?'Done':'Mark complete'}</button></div></article>`).join('');
}
function applyDemandTransfer(listing,need,quantity,transferredWeight){
  if(!listing||!need||listing.status!=='reserved'||need.status!=='Match proposed')return null;
  const stockBefore=Number(listing.quantity||0);
  const needBefore=Math.max(0,Number(need.quantity||0)-Number(need.fulfilledQuantity||0));
  const moved=Math.max(0,Math.min(stockBefore,needBefore,Number(quantity||0)));
  if(!moved)return null;
  const weightBefore=Number(listing.weight||0);
  const weightMoved=Number.isFinite(Number(transferredWeight))?Math.min(weightBefore,Math.max(0,Number(transferredWeight))):weightBefore*(moved/Math.max(1,stockBefore));
  listing.quantity=stockBefore-moved;
  listing.weight=Math.max(0,weightBefore-weightMoved);
  listing.status=listing.quantity>0?'available':'completed';
  need.fulfilledQuantity=Math.min(Number(need.quantity||0),Number(need.fulfilledQuantity||0)+moved);
  const estimate=Number(need.unitCost||0)*moved;
  need.documentedReplacementValue=Number(need.documentedReplacementValue||0)+estimate;
  need.status=need.fulfilledQuantity>=Number(need.quantity||0)?'Fulfilled':'Open';
  need.fulfilledAt=new Date().toISOString();
  return {moved,weightMoved,estimatedReplacementValue:estimate,remainingStock:listing.quantity,remainingNeed:Math.max(0,Number(need.quantity||0)-need.fulfilledQuantity),needStatus:need.status};
}
function completeRoute(id){
  const task=state.routes.find(entry=>entry.id===id);
  if(!task||task.status==='Completed')return;
  const weightMatch=String(task.amount).match(/([\d.]+)\s*kg/i);
  let weight=weightMatch?Number(weightMatch[1]):0;
  let estimate=0;
  if(task.linkedListingId){
    const listing=state.listings.find(item=>item.id===task.linkedListingId);
    const need=task.linkedNeedId?state.needs.find(item=>item.id===task.linkedNeedId):null;
    if(listing&&need){
      const transfer=applyDemandTransfer(listing,need,task.fulfilledQuantity,task.listingWeightPortion??weight);
      if(transfer){weight=transfer.weightMoved;estimate=transfer.estimatedReplacementValue;}
    }else if(listing){listing.status='completed';}
  }
  task.status='Completed';
  const fulfilledNeed=task.linkedNeedId?state.needs.find(item=>item.id===task.linkedNeedId):null;
  state.ledger.unshift({id:`a${Date.now()}`,activity:task.title,pathway:task.priority==='Safety route'?'Specialist collection':(task.linkedListingId?'Reuse':'Recovery'),weight,status:'Recorded',date:new Date().toLocaleDateString('en-US',{month:'short',day:'2-digit'}),replacementValue:estimate,measurementNote:fulfilledNeed?'User-entered estimated replacement value':''});
  state.activity.unshift({icon:'⇢',title:`Route completed: ${task.material}`,meta:`${task.from} → ${task.to}`,value:weight?`${number(weight,1)} kg`:'Hand-off'});
  persist();renderAll();showToast('Route marked complete. Add a verified receipt in a production deployment.');
}
function renderLedger(){
  const totals=currentTotals();
  $('#ledger-weight').innerHTML=`${number(totals.weight,1)} <small>kg</small>`;
  $('#ledger-rehomed').textContent=number(totals.rehomed);
  $('#ledger-reports').textContent=number(totals.reports);
  $('#ledger-routes').textContent=number(totals.routesDone);
  $('#ledger-open').textContent=number(totals.openTasks);
  $('#ledger-replacement').textContent=formatBDT(state.ledger.reduce((sum,row)=>sum+Number(row.replacementValue||0),0));
  $('#ledger-table-body').innerHTML=state.ledger.slice(0,30).map(row=>`<tr><td>${safeText(row.activity)}</td><td>${safeText(row.pathway)}</td><td>${number(row.weight,1)} kg</td><td>${Number(row.replacementValue||0)>0?formatBDT(row.replacementValue):'—'}</td><td><span class="table-status">${safeText(row.status)}</span></td><td>${safeText(row.date)}</td></tr>`).join('');
}
function renderAll(){renderDashboard();renderListings();renderDemand();renderReports();renderRoutes();renderLedger();}
function addListing(form){
  const data=new FormData(form);
  const title=String(data.get('title')||'').trim();
  if(!title)return;
  const category=String(data.get('category'));
  const palette={'School supplies':'#eef0dc','Books':'#e8e9f3','Everyday':'#e7f0ed','Materials':'#f1eadf'};
  const emoji={'School supplies':'✏️','Books':'📚','Everyday':'🫙','Materials':'📦'};
  const item={id:`i${Date.now()}`,title,category,condition:String(data.get('condition')),quantity:Math.max(1,Math.min(100,Number(data.get('quantity'))||1)),weight:Math.max(0,Math.min(1000,Number(data.get('weight'))||0)),area:String(data.get('area')).trim(),description:String(data.get('description')||'').trim(),emoji:emoji[category]||'♧',tone:palette[category]||'#eef3e9',status:'available',owner:'Community member'};
  state.listings.unshift(item);state.activity.unshift({icon:'↗',title:`${title} listed for reuse`,meta:`SecondLife Exchange · ${item.area}`,value:`${item.quantity} item(s)`});
  persist();form.reset();$('#listing-modal').hidden=true;renderAll();showToast('Your item is on the community shelf.');
}
function addLitterReport(form){
  const data=new FormData(form);
  const area=String(data.get('area')||'').trim();
  if(!area)return;
  const report={id:`r${Date.now()}`,area,type:String(data.get('type')),size:String(data.get('size')),description:String(data.get('description')||'').trim(),status:'Needs assessment',date:new Date().toLocaleDateString('en-US',{month:'short',day:'2-digit'})};
  state.reports.push(report);state.activity.unshift({icon:'⌖',title:'New litter hotspot reported',meta:`LitterSignal · ${area}`,value:'1 report'});
  persist();form.reset();renderAll();showToast('Report saved locally. It has not been sent to a cleanup team.');
}
function exportCsv(){
  const rows=[['Activity','Pathway','Weight (kg)','Estimated replacement value (BDT)','Status','Date'],...state.ledger.map(row=>[row.activity,row.pathway,Number(row.weight||0),Number(row.replacementValue||0),row.status,row.date])];
  const csv=rows.map(row=>row.map(value=>`"${String(value??'').replace(/"/g,'""')}"`).join(',')).join('\r\n');
  const blob=new Blob(['\uFEFF'+csv],{type:'text/csv;charset=utf-8;'});
  const url=URL.createObjectURL(blob);const link=document.createElement('a');link.href=url;link.download='reloop-impact-ledger.csv';document.body.appendChild(link);link.click();link.remove();URL.revokeObjectURL(url);showToast('Impact ledger exported as CSV.');
}
function resetDemo(){
  if(!window.confirm('Reset all RE:LOOP prototype changes and restore the original demo data?'))return;
  state=clone(DEMO);persist();renderAll();showToast('Demo data restored.');
}

// Navigation and global actions
$$('.nav-link').forEach(button=>button.addEventListener('click',()=>goTo(button.dataset.page)));
$$('[data-go]').forEach(button=>button.addEventListener('click',()=>goTo(button.dataset.go)));
$('#mobile-menu').addEventListener('click',()=>$('#sidebar').classList.toggle('open'));
$('#notification-button').addEventListener('click',()=>showToast('You are viewing a self-contained demo. No live notifications are connected.'));
$('#reset-demo').addEventListener('click',resetDemo);

// SortSense
function runSortSearch(){renderSortResult($('#sort-search').value);}
$('#sort-search-button').addEventListener('click',runSortSearch);
$('#sort-search').addEventListener('keydown',event=>{if(event.key==='Enter'){event.preventDefault();runSortSearch();}});
$$('[data-sort-term]').forEach(button=>button.addEventListener('click',()=>{$('#sort-search').value=button.dataset.sortTerm;runSortSearch();}));
$('#material-grid').addEventListener('click',event=>{const card=event.target.closest('[data-material]');if(!card)return;const item=MATERIALS.find(entry=>entry.name===card.dataset.material);$('#sort-search').value=item?item.name:'';runSortSearch();window.scrollTo({top:0,behavior:'smooth'});});
renderMaterialCards();

// SecondLife Exchange
$('#exchange-filters').addEventListener('click',event=>{const tab=event.target.closest('[data-filter]');if(!tab)return;activeFilter=tab.dataset.filter;$$('.filter-tab').forEach(button=>button.classList.toggle('active',button===tab));renderListings();});
$('#exchange-search').addEventListener('input',renderListings);
$('#listing-grid').addEventListener('click',event=>{const button=event.target.closest('[data-reserve]');if(button)reserveListing(button.dataset.reserve);});
$('#open-listing-form').addEventListener('click',()=>{$('#listing-modal').hidden=false;setTimeout(()=>$('#listing-form [name="title"]').focus(),30);});
$$('[data-close-modal]').forEach(button=>button.addEventListener('click',()=>$('#listing-modal').hidden=true));
$('#listing-modal').addEventListener('click',event=>{if(event.target===$('#listing-modal'))$('#listing-modal').hidden=true;});
document.addEventListener('keydown',event=>{if(event.key==='Escape'){$('#listing-modal').hidden=true;$('#need-modal').hidden=true;}});
$('#listing-form').addEventListener('submit',event=>{event.preventDefault();if(!event.currentTarget.reportValidity())return;addListing(event.currentTarget);});

// Demand Radar: transparent supply-to-need matching.
$('#open-need-form').addEventListener('click',()=>{$('#need-modal').hidden=false;setTimeout(()=>$('#need-form [name="title"]').focus(),30);});
$$('.need-modal-close').forEach(button=>button.addEventListener('click',()=>$('#need-modal').hidden=true));
$('#need-modal').addEventListener('click',event=>{if(event.target===$('#need-modal'))$('#need-modal').hidden=true;});
$('#need-form').addEventListener('submit',event=>{event.preventDefault();if(!event.currentTarget.reportValidity())return;addNeed(event.currentTarget);});
$('#demand-board').addEventListener('click',event=>{const button=event.target.closest('[data-propose-match]');if(button)proposeMatch(button.dataset.proposeMatch,button.dataset.listingMatch);});

// LitterSignal
$('#litter-form').addEventListener('submit',event=>{event.preventDefault();if(!event.currentTarget.reportValidity())return;addLitterReport(event.currentTarget);});

// Recovery tasks and impact ledger
$('#route-list').addEventListener('click',event=>{const button=event.target.closest('[data-complete-route]');if(button)completeRoute(button.dataset.completeRoute);});
$('#export-csv').addEventListener('click',exportCsv);

// A local service worker makes the static interface available offline after its first visit.
if('serviceWorker' in navigator && location.protocol.startsWith('http')){
  window.addEventListener('load',()=>navigator.serviceWorker.register('./service-worker.js').catch(error=>console.warn('Offline cache registration failed:',error)));
}
renderAll();
