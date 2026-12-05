'use strict';
// Pure calculations. All lengths in inches; R-value is nominal foam only.
function calculate({height, foam, type, strap, drywall, removed, drop}) {
  const loss = foam + strap + drywall - removed;
  const finished = height - loss;
  const clearance = finished - drop;
  return {loss, finished, clearance, rvalue: foam * type,
    alternative: clearance + foam, maxDrop: finished - 84,
    status: clearance < 84 ? 'bad' : clearance < 85 ? 'edge' : 'good'};
}
function formatHeight(n) {
  const rounded = Math.round(n * 1000) / 1000;
  const feet = Math.floor(rounded / 12);
  return `${feet}′ ${Number((rounded - feet * 12).toFixed(3))}″`;
}
function inches(n) { return `${Number(n.toFixed(3))}″`; }
if (typeof module !== 'undefined') module.exports = {calculate, formatHeight};
if (typeof document !== 'undefined') {
  const $ = id => document.getElementById(id);
  const ids = ['height','foam','type','strap','drywall','removed','drop'];
  const defaults = {height:102,foam:1,type:5,strap:.75,drywall:.5,removed:0,drop:10};
  const attr = (id, values) => Object.entries(values).forEach(([k,v]) => $(id).setAttribute(k,v));
  function update() {
    const v = Object.fromEntries(ids.map(id => [id, Number($(id).value)]));
    const r = calculate(v);
    for (const id of ['height','removed','drop']) $(id+'Value').textContent = id==='height' ? formatHeight(v[id]) : inches(v[id]);
    $('finished').textContent = formatHeight(r.finished);
    $('clearance').textContent = formatHeight(r.clearance);
    $('loss').textContent = r.loss < 0 ? `+${inches(-r.loss)} gain` : inches(r.loss);
    $('rvalue').textContent = `~R-${Number(r.rvalue.toFixed(2))}`;
    $('alternative').textContent = formatHeight(r.alternative);
    $('maxDrop').textContent = r.maxDrop < 0 ? 'None' : inches(r.maxDrop);
    const difference = r.clearance - 84;
    $('status').className = r.status;
    $('status').textContent = r.status==='bad' ? `Below the 7′ blade guideline by ${inches(-difference)}. Change the assembly or fan.` : r.status==='edge' ? `Meets 7′ by ${inches(difference)}, with little margin. Verify actual dimensions.` : `Above the 7′ blade guideline by ${inches(difference)}. Check the fan manual before building.`;
    // Floor is fixed; vertical geometry scales consistently across inputs.
    const floor=320, scale=2.35, y=n=>floor-n*scale;
    const top=y(v.height+v.removed), ceiling=y(r.finished), blade=y(r.clearance), old=y(v.height), limit=y(84);
    const svg=$('layers'); svg.replaceChildren();
    function rect(x,yy,w,h,fill){ const e=document.createElementNS('http://www.w3.org/2000/svg','rect'); for(const [k,val] of Object.entries({x,y:yy,width:w,height:h,fill})) e.setAttribute(k,val); svg.append(e); }
    rect(30,top-13,358,13,'url(#wood)');
    let pos=top;
    for(const [thick,color] of [[v.foam,'#d989b5'],[v.strap,'#c69a65'],[v.drywall,'#dbe4e5']]){ if(thick>0){rect(30,pos,358,thick*scale,color);pos+=thick*scale;} }
    attr('oldCeiling',{y1:old,y2:old});attr('oldLabel',{y:old-4});
    attr('threshold',{y1:limit,y2:limit});attr('thresholdLabel',{y:limit+13});
    attr('rod',{d:`M170 ${ceiling}V${Math.max(ceiling,blade-8)}`});attr('canopy',{y:ceiling});attr('motor',{y:blade-14});attr('blades',{d:`M79 ${blade-2.5}H261`});
    const color=r.status==='bad'?'#ff9292':r.status==='edge'?'#f5b957':'#69d6b0';
    attr('dim',{y1:blade,y2:floor,stroke:color});attr('dimEnds',{d:`M288 ${blade}h12M288 ${floor}h12`,stroke:color});
    const middle=(blade+floor)/2;attr('dimBg',{y:middle-12});attr('dimText',{y:middle+4});$('dimText').textContent=formatHeight(r.clearance);
    $('diagram-desc').textContent=`Finished ceiling ${formatHeight(r.finished)}. Blade clearance ${formatHeight(r.clearance)}. Seven foot reference.`;
  }
  ids.forEach(id=>$(id).addEventListener('input',update));
  document.querySelectorAll('[data-drop]').forEach(btn=>btn.addEventListener('click',()=>{$('drop').value=btn.dataset.drop;update();}));
  $('reset').addEventListener('click',()=>{for(const id of ids) $(id).value=defaults[id];update();});
  update();
}
