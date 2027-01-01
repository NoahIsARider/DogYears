// A private notebook, deliberately separate from the story save.
import './keepsakes.css';
const places=['The kitchen cup','The red collar','The garden gate'];
const prompts=['Something you did together every morning…','A small sound you still remember…','The last place you walked together…'];
const key=i=>'dogyears.keepsake.v1.'+i;
const example='Write something here, and the afternoon will keep it.';
export function keepsakes(){
  const panel=document.createElement('dialog');
  panel.id='keepsakes';
  panel.innerHTML=`
    <header><h2>A place to remember</h2><button id="leave-card">Back</button></header>
    <nav aria-label="Memory objects"></nav>
    <canvas width="1440" height="900" aria-label="Your illustrated postcard"></canvas>
    <label>One memory per object · <output></output>
      <textarea maxlength="220" rows="3" spellcheck="true"></textarea>
    </label>
    <footer><button id="keep">Save on this device</button>
      <button id="download">Download PNG</button><button id="forget">Erase</button></footer>
    <div role="status">Only you choose what to save. Nothing is sent.</div>`;
  const get=s=>panel.querySelector(s), field=get('textarea'), status=get('[role=status]');
  document.body.append(panel);
  const canvas=get('canvas');
  const drafts=places.map((_,i)=>{
    try{return localStorage.getItem(key(i))||''}catch{return ''}
  });
  const saved=[...drafts];
  let index=0, confirm=false;
  function paint(){
    drafts[index]=field.value;
    get('output').textContent=field.value.length+' / 220';
    drawCard(canvas,index,field.value.trim()||example);
    get('#download').disabled=!field.value.trim();
    get('#keep').disabled=!field.value.trim();
    get('#forget').disabled=!field.value&&!saved[index];
  }
  function notice(text){
    confirm=false;get('#forget').textContent='Erase';status.textContent=text;
  }
  function choose(i){
    index=i;
    get('nav').querySelectorAll('button').forEach((el,j)=>el.setAttribute('aria-pressed',String(i===j)));
    field.value=drafts[i];field.placeholder=prompts[i];
    notice(saved[i]?'Saved in this browser. New edits need saving.':'Only you choose what to save. Nothing is sent.');
    paint();
  }
  places.forEach((name,i)=>{
    const b=document.createElement('button');b.textContent=name;b.onclick=()=>choose(i);
    get('nav').append(b);
  });
  field.oninput=()=>{notice('Draft only. Save before leaving.');paint()};
  get('#keep').onclick=()=>{
    try{
      localStorage.setItem(key(index),field.value);saved[index]=field.value;
      notice('Saved here. Anyone using this browser profile can read it.');
    }catch{notice('Storage unavailable. Download a postcard to keep a copy.')}
    paint();
  };
  get('#forget').onclick=()=>{
    if(!confirm){confirm=true;get('#forget').textContent='Confirm erase';status.textContent='Erase this object’s draft and saved note?';return}
    try{localStorage.removeItem(key(index));field.value='';saved[index]='';paint();notice('Erased from this browser.')}
    catch{notice('Could not access browser storage.')}
  };
  get('#download').onclick=()=>{
    const a=document.createElement('a');
    a.download='afternoon-'+(index+1)+'.png';a.href=canvas.toDataURL('image/png');a.click();
    notice('The image includes your words. Share it only if you wish.');
  };
  function leave(){
    if(drafts.some((s,i)=>s!==saved[i])&&!window.confirm('Discard unsaved edits and return to the title?'))return;
    panel.close();panel.remove();
  }
  panel.oncancel=e=>{e.preventDefault();leave()};
  panel.addEventListener('keydown',e=>e.stopPropagation());
  get('#leave-card').onclick=leave;
  panel.showModal();choose(0);
  document.fonts.ready.then(()=>{if(panel.isConnected)paint()});
}

function drawCard(canvas,index,text){
  const c=canvas.getContext('2d');
  const box=(x,y,w,h,color)=>{c.fillStyle=color;c.fillRect(x,y,w,h)};
  const oval=(x,y,a,b,color,rotate=0)=>{
    c.beginPath();c.ellipse(x,y,a,b,rotate,0,2*Math.PI);c.fillStyle=color;c.fill();
  };
  const ink='#413b2b',gold='#dfa155',rust='#983e27';
  box(0,0,1440,900,'#f6ecd5');
  c.save();c.beginPath();c.rect(34,34,690,832);c.clip();
  const sky=c.createLinearGradient(0,0,0,860);
  sky.addColorStop(0,'#819992');sky.addColorStop(.45,'#ffdaa2');sky.addColorStop(1,'#dfa663');
  box(0,0,740,880,sky);oval(541,265,89,89,'#fff4bd');
  for(let i=0;i<34;i++){
    const y=405+Math.sin(i*.6)*35+Math.cos(i*.9)*17;
    oval(i*25,y,79,54,'#9c9a62');oval(i*25,504+Math.cos(i*.43)*44,80,85,'#66744d');
  }
  box(0,548,740,350,'#606b42');
  for(let i=0;i<560;i++){
    const x=i*193%732,y=500+i*83%388;
    oval(x,y,2,7+i%12,i%5?'#40492862':'#f5c066a3',.21*Math.sin(i));
  }
  if(index===2){
    for(let i=0;i<9;i++){
      const x=64+i*76;
      box(x,417,54,330,'#473729');box(x,417,41,330,'#804836');
      box(x,417,8,327,'#d78c50');
    }
    for(const y of [470,661])box(55,y,672,39,'#4d3325');
    c.save();c.translate(123,652);c.rotate(-.29);box(0,0,555,36,'#ad6740');c.restore();
    box(525,477,115,16,'#262b23');oval(545,485,5,5,gold);
  }else{
    for(const x of [66,290,681]){box(x,12,26,563,'#503c29');box(x,12,7,563,'#e9ae61')}
    box(0,320,731,26,'#644a32');box(0,557,734,330,'#af6940');
    for(let y=555;y<900;y+=80)box(0,y,734,4,'#85472c');
    c.save();c.transform(1,0,-.52,1,300,0);
    for(const x of [104,330])box(x,558,x===104?185:320,350,'#ffcd7966');
    c.restore();
    oval(311,708,232,38,'#542f226b',-.08);
    if(index===0){
      oval(474,596,79,84,'#ffedc6');oval(477,596,51,56,'#ae7045');
      box(224,506,228,167,'#f8e3b8');oval(338,669,114,39,'#f8e3b8');
      box(224,506,60,168,'#c49f77');oval(338,507,114,43,'#ffedcd');
      oval(338,507,99,33,'#60412d');oval(346,512,82,23,'#76523b');
      box(224,603,228,8,'#577773');box(224,622,228,4,'#577773');
    }else{
      for(let j=0;j<26;j++){
        c.beginPath();c.ellipse(380,607+j,201,86,-.13,0,2*Math.PI);
        c.lineWidth=28;c.strokeStyle=j<3?'#eb9850':rust;c.stroke();
      }
      box(418,662,95,62,'#edba64');box(429,672,72,42,rust);
      oval(384,749,42,42,'#f1bf65');oval(384,738,7,7,ink);
    }
  }
  let seed=52;
  for(let i=0;i<17000;i++){
    seed=(seed*16807)%2147483647;
    box(seed%740,(seed>>11)%880,2,2,i%2?'#fff5cf29':'#301b0c15');
  }
  c.restore();c.fillStyle=ink;c.font='26px monospace';
  c.fillText('DOGYEARS   /   AFTERNOON 0'+(index+1),790,126);
  box(790,163,550,2,'#9d8461');
  // Bound by measured glyph widths, including unbroken words and CJK.
  let lines=[];
  for(let size=47;size>=19;size-=2){
    c.font=size+'px HouseBook, Georgia, serif';
    lines=[''];
    for(const ch of text.replace(/\s+/gu,' ')){
      if(c.measureText(lines.at(-1)+ch).width>548){
        const last=lines.at(-1),gap=last.lastIndexOf(' ');
        if(gap>last.length*.55){
          lines[lines.length-1]=last.slice(0,gap);lines.push(last.slice(gap+1));
        }else lines.push('');
      }
      if(ch!==' '||lines.at(-1))lines[lines.length-1]+=ch;
    }
    const dy=size*1.3;
    if(lines.length*dy<=480||size===19){
      lines.forEach((s,i)=>c.fillText(s,790,436+(i-(lines.length-1)/2)*dy,550));break;
    }
  }
  box(790,735,550,2,'#9d8461');c.font='40px HouseInk, cursive';c.fillText(places[index],790,804);
}
