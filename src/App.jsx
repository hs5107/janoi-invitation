import {useEffect,useRef,useState} from 'react'
import C from './config'
import './styles.css'

/* ===== data (all from config.js, every key optional) ===== */
const A = C.art || {}      // elephant, sprig, floralTop, flourish, divider, hero, farewell
const boys = C.boyNames || ['ઓમ','ક્રિશિવ']
const boysEn = C.boyNamesEn || ['Om','Krishiv']
const photos = C.photos || []
const dt = C.dateISO ? new Date(C.dateISO) : null
const dparts = dt ? [['DATE',String(dt.getDate())],['MONTH',dt.toLocaleDateString('gu-IN',{month:'long'})],['YEAR',String(dt.getFullYear())]] : null
const yr = dt ? dt.getFullYear() : 2026
const pools = [
  Array.from({length:31},(_,i)=>String(i+1)),
  Array.from({length:12},(_,i)=>new Date(2000,i,1).toLocaleDateString('gu-IN',{month:'long'})),
  Array.from({length:7},(_,i)=>String(yr-3+i)),
]
const mapsUrl = C.mapLink || 'https://www.google.com/maps/search/?api=1&query=' + encodeURIComponent([C.mapQuery||C.venue, C.address].filter(Boolean).join(', ') || 'Surat')
const wa = C.whatsapp ? `https://wa.me/${C.whatsapp}?text=` : ''
const program = (C.program && C.program.length ? C.program : [
  ['ગણેશ સ્થાપના','સવારે ૦૭:૦૦'],['માતૃ ભોજન','સવારે ૦૮:૦૦'],['યજ્ઞોપવીત વિધિ','સવારે ૦૯:૦૦'],
  ['હવન અને વૈદિક વિધિ','સવારે ૧૦:૩૦'],['આશીર્વાદ સમારોહ','બપોરે ૧૨:૦૦']]).map(([a,b,c,d])=>({name:a,time:b,art:c,venue:d||C.venue}))
const parents = C.parents || []
const grand = C.grand || []
const notes = C.notes || 'કૃપા કરીને કાર્યક્રમના સમયે પધારવા વિનંતી.'
const comp = C.compliments || []
const norm = g => typeof g === 'string' ? {type:'photo',image:g} : g
const items = C.gallery && C.gallery.length ? C.gallery.map(norm) : [
  {type:'photo',image:photos[0],caption:'#'+boysEn[0]},
  {type:'story',text:'ગાયત્રી મંત્રની દીક્ષા સાથે જીવનની એક નવી, પવિત્ર યાત્રાનો આરંભ.'},
  {type:'photo',image:photos[1],caption:'#'+(boysEn[1]||'blessings')},
  {type:'story',text:'ॐ यज्ञोपवीतमसि यज्ञस्य त्वोपवीतेनोपनह्यामि।।'},
  {type:'photo',image:photos[2],caption:'#family'},
  {type:'story',text:'આપના આશીર્વાદથી આ પ્રસંગ વધુ શુભ બનશે.'}]
const imgs = items.filter(i=>i.type!=='story'&&i.image).map(i=>i.image)

/* ===== icons / ornaments ===== */
const P = {
  cal:<path d="M5 4h14v16H5zM5 9h14M9 2v4M15 2v4"/>,
  pin:<path d="M12 21s7-6.2 7-11.5A7 7 0 0 0 5 9.5C5 14.8 12 21 12 21zM12 12a2.5 2.5 0 1 0 0-5 2.5 2.5 0 0 0 0 5z"/>,
  insta:<path d="M7 3h10a4 4 0 0 1 4 4v10a4 4 0 0 1-4 4H7a4 4 0 0 1-4-4V7a4 4 0 0 1 4-4zM12 8a4 4 0 1 0 0 8 4 4 0 0 0 0-8zM17.5 6.5h.01"/>,
  sound:<path d="M4 9v6h4l5 4V5L8 9zM16 9a4 4 0 0 1 0 6"/>,
  mute:<path d="M4 9v6h4l5 4V5L8 9zM17 9l4 6M21 9l-4 6"/>,
  close:<path d="M6 6l12 12M18 6L6 18"/>,
  prev:<path d="M15 5l-7 7 7 7"/>, next:<path d="M9 5l7 7-7 7"/>,
  share:<path d="M12 15V4M8 8l4-4 4 4M5 13v7h14v-7"/>,
  chat:<path d="M4 5h16v11H9l-5 4zM8 9.5h8M8 12.5h5"/>,
}
const Ic = ({n}) => <svg className="ic" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round">{P[n]}</svg>
const Lotus = ({cls=''}) => <svg className={'lotus '+cls} viewBox="0 0 100 62" fill="none" stroke="currentColor" strokeWidth="1.3">{[-62,-31,0,31,62].map(r=><path key={r} d="M50 56C38 42 38 20 50 4C62 20 62 42 50 56Z" transform={`rotate(${r} 50 56)`}/>)}<path d="M22 59h56"/></svg>
const Art = ({src,cls,fb}) => src ? <img className={cls} src={src} alt="" draggable="false"/> : (fb||null)
const Plq = ({k='box',children,className=''}) => (
  <span className={'plq '+k+' '+className}>
    <svg viewBox={k==='box'?'0 0 200 130':'0 0 200 44'} preserveAspectRatio="none"><path d={k==='box'?'M18 1H182Q182 15 199 15V115Q182 115 182 129H18Q18 115 1 115V15Q18 15 18 1Z':'M16 1H184Q184 9 199 9V35Q184 35 184 43H16Q16 35 1 35V9Q16 9 16 1Z'}/></svg>
    <span className="in">{children}</span>
  </span>)
const Divider = () => <div className="div rv"><Art src={A.divider} cls="divimg" fb={<><i/><Lotus cls="dl"/><i/></>}/></div>
const Roll = ({v,go,pool,delay=0}) => {
  const [t,setT]=useState(v), [st,setSt]=useState('')
  useEffect(()=>{
    if(!go)return
    let iv,n=0
    const to=setTimeout(()=>{
      setSt('spin')
      iv=setInterval(()=>{
        setT(pool[Math.floor(Math.random()*pool.length)])
        if(++n>14){clearInterval(iv);setT(v);setSt('land')}
      },70)
    },delay)
    return()=>{clearTimeout(to);clearInterval(iv)}
  },[go])
  return <b className={'rl '+st}>{t}</b>
}

/* ===== helpers ===== */
function Count(){
  const [t,s]=useState(0)
  useEffect(()=>{const f=()=>s(new Date(C.dateISO)-new Date());f();const i=setInterval(f,1000);return()=>clearInterval(i)},[])
  const v=Math.max(0,t), p=n=>String(Math.floor(n)).padStart(2,'0')
  return <div className="cd">{[['દિવસ',v/864e5],['કલાક',v/36e5%24],['મિનિટ',v/6e4%60],['સેકન્ડ',v/1e3%60]].map(([l,n])=><div key={l}>{p(n)}<small>{l}</small></div>)}</div>
}
function saveDate(){
  const d=new Date(C.dateISO),f=x=>x.toISOString().replace(/[-:]|\.\d+/g,'')
  const ics=`BEGIN:VCALENDAR\nVERSION:2.0\nBEGIN:VEVENT\nSUMMARY:જનોઈ સંસ્કાર – ${boys.join(' & ')}\nDTSTART:${f(d)}\nDTEND:${f(new Date(+d+4*36e5))}\nLOCATION:${C.venue||''}\nEND:VEVENT\nEND:VCALENDAR`
  const a=document.createElement('a');a.href=URL.createObjectURL(new Blob([ics],{type:'text/calendar'}));a.download='janoi.ics';a.click()
}
const sendText = text => {
  if(wa) open(wa+encodeURIComponent(text),'_blank')
  else if(navigator.share) navigator.share({text}).catch(()=>{})
  else if(navigator.clipboard) navigator.clipboard.writeText(text).then(()=>alert('સંદેશ કોપી થઈ ગયો'))
}

/* soft tanpura-style drone (used when config.music is empty) */
function startDrone(x){
  if(!x.ctx){const ctx=new (window.AudioContext||window.webkitAudioContext)(),m=ctx.createGain();m.gain.value=0;m.connect(ctx.destination);x.ctx=ctx;x.m=m}
  const {ctx,m}=x;ctx.resume();m.gain.cancelScheduleValues(ctx.currentTime);m.gain.linearRampToValueAtTime(.5,ctx.currentTime+1.5)
  const notes=[196,261.63,261.63,130.81];let i=0
  const pluck=()=>{const t=ctx.currentTime,f=notes[i++%4]
    ;[1,2,3].forEach((h,k)=>{const o=ctx.createOscillator(),g=ctx.createGain();o.type=k?'sine':'triangle';o.frequency.value=f*h*(1+k*.0015)
      g.gain.setValueAtTime(0,t);g.gain.linearRampToValueAtTime([.16,.07,.04][k],t+.03);g.gain.exponentialRampToValueAtTime(.0001,t+3.4)
      o.connect(g);g.connect(m);o.start(t);o.stop(t+3.5)})}
  pluck();x.t=setInterval(pluck,1300)
}
function stopDrone(x){if(!x.ctx)return;clearInterval(x.t);x.m.gain.cancelScheduleValues(x.ctx.currentTime);x.m.gain.linearRampToValueAtTime(0,x.ctx.currentTime+.6)}

/* ===== NEW: music ===== */
const snd = {}
const startMusic = () => {
  if (C.music) {
    if (!snd.a) { snd.a = new Audio(C.music); snd.a.loop = true; snd.a.volume = .5 }
    snd.a.play().catch(()=>{})
  } else startDrone(snd)
}
const stopMusic = () => { if (snd.a) snd.a.pause(); stopDrone(snd) }

function Music(){
  const [on,setOn]=useState(false)
  useEffect(()=>{
    const h=()=>setOn(true)
    window.addEventListener('music:on',h)
    return()=>window.removeEventListener('music:on',h)
  },[])
  const toggle=()=>{ if(on){stopMusic();setOn(false)} else {startMusic();setOn(true)} }
  return <button className="mute" onClick={toggle} aria-label={on?'Mute music':'Unmute music'}><Ic n={on?'sound':'mute'}/></button>
}
/* ===== end of new music ===== */

function Lightbox({i,set}){
  const sx=useRef(0), n=imgs.length, go=d=>set((i+d+n)%n)
  useEffect(()=>{const k=e=>{if(e.key==='Escape')set(-1);if(e.key==='ArrowRight')go(1);if(e.key==='ArrowLeft')go(-1)};addEventListener('keydown',k);return()=>removeEventListener('keydown',k)})
  return <div className="lb" onPointerDown={e=>sx.current=e.clientX} onPointerUp={e=>{const d=e.clientX-sx.current;if(Math.abs(d)>50)go(d<0?1:-1)}}>
    <button className="lb-x" onClick={()=>set(-1)} aria-label="Close"><Ic n="close"/></button>
    <img src={imgs[i]} alt="" draggable="false"/>
    {n>1&&<><button className="lb-n l" onClick={()=>go(-1)} aria-label="Previous"><Ic n="prev"/></button><button className="lb-n r" onClick={()=>go(1)} aria-label="Next"><Ic n="next"/></button></>}
    <div className="lb-c">{i+1} / {n}</div>
  </div>
}

/* ===== maroon scroll with gold rods ===== */
const Rod = () => <div className="rod"><i/><b/><i/></div>
/* door side image: shows your image if given in config.js art, otherwise an empty dashed frame */
const Slot = ({src,cls,m,label}) => src
  ? <img className={cls+(m?' mir':'')} src={src} alt="" draggable="false"/>
  : <div className={cls+' slot'}><span>{label}</span></div>
const Scr = ({children}) => <div className="scr"><Rod/><div className="scr-b"><div className="scr-i"><div className="scr-c">{children}</div></div></div><Rod/></div>

/* ===== door intro ===== */
function Doors({stage,open}){
  const half = m => <div className={'dr-h '+(m?'r':'l')}>
    <i className="seam"/>
    <Slot src={A.sprig} cls="spr" m={m} label="IMAGE 1"/>
    <Slot src={A.elephant} cls="ele" m={m} label="IMAGE 2"/>
  
  </div>
  return <div className={'dr '+stage}>
    {half(0)}{half(1)}
    <div className="dr-c">
      <Art src={C.ganesha} cls="gan" fb={<div className="om">ॐ</div>}/>
      <h2>શ્રી ગણેશાય નમઃ</h2>
      <p>શુભ યજ્ઞોપવીત સંસ્કાર નિમિત્તે આપને સહપરિવાર પધારવા ભાવભર્યું નિમંત્રણ…</p>
      <button className="plq btn" onClick={open}><Plq k="btn">Tap to open</Plq></button>
    </div>
  </div>
}

export default function App(){
  const [stage,setStage]=useState('closed'), [lb,setLb]=useState(-1), [rev,setRev]=useState(false)
  const [f,setF]=useState({name:'',phone:'',n:1,wish:'',r:{}}), [err,setErr]=useState(false)
  const track=useRef()
  const open=()=>{if(stage!=='closed')return;startMusic();window.dispatchEvent(new Event('music:on'));setStage('opening');setTimeout(()=>{setStage('gone');scrollTo(0,0)},1900)}
  useEffect(()=>{document.body.style.overflow=stage==='gone'?'':'hidden'},[stage])
  useEffect(()=>{
    const mk=(sel,th,mg)=>{const io=new IntersectionObserver(es=>es.forEach(e=>{if(e.isIntersecting){e.target.classList.add('on');io.unobserve(e.target)}}),{threshold:th,rootMargin:mg||'0px'});document.querySelectorAll(sel).forEach(e=>io.observe(e));return io}
    const x=mk('.rv',.12),y=mk('.scr',.5,'0px 0px -8% 0px')   // scrolls open only when well inside the screen
    return()=>{x.disconnect();y.disconnect()}
  },[])
  // drag-to-scroll for the hanging frames (mouse)
  useEffect(()=>{
    const el=track.current;if(!el)return;let d=false,x=0,s=0
    const dn=e=>{if(e.pointerType==='touch')return;d=true;x=e.clientX;s=el.scrollLeft}
    const mv=e=>{if(d)el.scrollLeft=s-(e.clientX-x)},up=()=>{d=false}
    el.addEventListener('pointerdown',dn);addEventListener('pointermove',mv);addEventListener('pointerup',up)
    return()=>{el.removeEventListener('pointerdown',dn);removeEventListener('pointermove',mv);removeEventListener('pointerup',up)}
  },[])
     // frames sway like pendulums when the gallery is moved sideways
  useEffect(()=>{
    const el=track.current;if(!el)return
    let last=el.scrollLeft,ang=0,vel=0,raf=0,run=false
    const K=0.035, C=0.2          // spring pull, damping (higher C = settles faster)
    const tick=()=>{
      vel+=-K*ang-C*vel           // pendulum: pulled to centre, slowed by air
      ang+=vel
      ang=Math.max(-5,Math.min(5,ang))
      el.style.setProperty('--sway',ang.toFixed(3))
      if(Math.abs(ang)<0.01&&Math.abs(vel)<0.01){el.style.setProperty('--sway',0);run=false;return}
      raf=requestAnimationFrame(tick)
    }
    const onScroll=()=>{
      const d=el.scrollLeft-last;last=el.scrollLeft
      vel+=Math.max(-0.6,Math.min(0.6,-d*0.03))   // moving pushes the frame the opposite way
      if(!run){run=true;raf=requestAnimationFrame(tick)}
    }
    el.addEventListener('scroll',onScroll,{passive:true})
    return()=>{el.removeEventListener('scroll',onScroll);cancelAnimationFrame(raf)}
  },[])
  const live=stage==='gone'||stage==='opening'
  const submit=()=>{
    if(!f.name.trim()){setErr(true);return}
    setErr(false)
    sendText(['જય સ્વામિનારાયણ! 🙏','જનોઈ સંસ્કાર RSVP','નામ: '+f.name,f.phone&&'ફોન: '+f.phone,'આવનાર સભ્યો: '+f.n,...program.map(p=>p.name+': '+(f.r[p.name]||'—')),f.wish&&'શુભેચ્છા: '+f.wish].filter(Boolean).join('\n'))
  }
  const setR=(k,v)=>setF(s=>({...s,r:{...s.r,[k]:v}}))

  return <>
    <svg width="0" height="0" style={{position:'absolute'}}><defs><clipPath id="ogee" clipPathUnits="objectBoundingBox"><path d="M0 1V0.3C0 0.21 0.06 0.19 0.12 0.19C0.24 0.19 0.3 0.15 0.38 0.08C0.43 0.03 0.47 0.01 0.5 0C0.53 0.01 0.57 0.03 0.62 0.08C0.7 0.15 0.76 0.19 0.88 0.19C0.94 0.19 1 0.21 1 0.3V1Z"/></clipPath></defs></svg>
    <Music/>
    <Doors stage={stage} open={open}/>
    <div className={'site'+(live?' live':'')}>

      {/* HERO */}
      <header className="hero">
       {A.hero?<picture><source media="(max-width:700px)" srcSet={A.heroMobile||A.hero}/><img className="hero-i" src={A.hero} alt="" draggable="false"/></picture>:<div className="sky"><i/><i/><i/></div>}
        <h1 className="hero-n hx"><span>{boysEn[0]}</span>{boysEn[1]&&<><em>&amp;</em><span>{boysEn[1]}</span></>}</h1>
        <p className="hero-s hx" style={{'--d':'.5s'}}>શુભ યજ્ઞોપવીત સંસ્કાર</p>
        <div className="hero-f"/>
      </header>

      {/* FAMILY SCROLL */}
      <section className="sec cream">
        <Scr>
          <div className="sc-n">ચિ. {boys[0]}{boys[1]&&<> &amp; ચિ. {boys[1]}</>}</div>
          {parents.length>0&&<><div className="sc-l">સુપુત્રો</div>{parents.map((p,i)=><div key={i}>{i>0&&<div className="sc-a">&amp;</div>}<div className="sc-p">{p}</div></div>)}</>}
          {grand.length>0&&<><div className="sc-l g">પૌત્રો</div>{grand.map((p,i)=><div key={i}>{i>0&&<div className="sc-a">&amp;</div>}<div className="sc-p">{p}</div></div>)}</>}
          {!parents.length&&!grand.length&&<div className="sc-p">{C.family}</div>}
          <Art src={A.flourish} cls="flo" fb={<Lotus cls="flo gold"/>}/>
        </Scr>
      </section>

      {/* REVEAL THE DATE */}
      <section className="sec cream reveal" id="date">
        <Art src={A.floralTop} cls="ftop" fb={<Lotus cls="ftop wine"/>}/>
        {dparts?<div className="plqs">{dparts.map(([l,v],i)=><div key={l} className="pbox" style={{'--d':i*.35+'s'}}><span className="tab">{l}</span><Plq k="box" className={rev?'lit':''}><Roll v={v} go={rev} pool={pools[i]} delay={i*350}/></Plq></div>)}</div>
          :<div className="plqs"><div className="pbox one"><span className="tab">DATE</span><Plq k="box"><b className="show">{C.date}</b></Plq></div></div>}
        <div className="elrow">
          <Art src={A.elephant} cls="el" fb={<Lotus cls="el wine"/>}/>
          <div className="mid">
            {!rev&&dt?<button className="plq btn big" onClick={()=>setRev(true)}><Plq k="btn">Reveal the Date</Plq></button>
              :<div className="after">
                  <div className="eb">{day(C)}</div>
                  <div className="tm">{C.time}</div>
                  {dt&&<Count/>}
                  {dt&&<button className="plq btn" onClick={saveDate}><Plq k="btn">Save the Date</Plq></button>}
               </div>}
          </div>
          <Art src={A.elephant} cls="el mir" fb={<Lotus cls="el wine mir"/>}/>
        </div>
      </section>

      {/* HANGING FRAMES */}
      <section className="sec parch gal" id="gallery">
          <div className="swipe"><i>←</i>Swipe<i>→</i></div>
        <div className="gtrack" ref={track}><div className="gin">
          {items.map((it,i)=>{
            const st=it.type==='story', ls=it.type==='landscape', r=[-3,2,-2,3,-1.5,2.5][i%6]
            return <div key={i} className={'fr rv'+(st?' story':ls?' land':'')} style={{'--r':r+'deg','--d':i%3*.12+'s',animationDelay:-i*.7+'s'}}>
              <svg className="str" viewBox="0 0 100 50" preserveAspectRatio="none"><path d="M50 4L14 50M50 4L86 50" stroke="#c9953f" strokeWidth="1.6" fill="none" vectorEffect="non-scaling-stroke"/></svg><i className="hook"/>
              <div className="fr-o"><div className="fr-m">
                {st?<p>{it.text}</p>:<>
                  <div className={'fr-p'+(it.image?'':' emp')} style={it.image?{backgroundImage:`url(${it.image})`,backgroundPosition:it.focus||'50% 10%'}:{}} onClick={()=>it.image&&setLb(imgs.indexOf(it.image))}>{!it.image&&'ॐ'}</div>
                  {it.caption&&<div className="cap">{it.caption}</div>}</>}
              </div></div>
            </div>})}
        </div></div>
      </section>

      {/* CEREMONIES */}
      <section className="sec wine" id="program">
        <Art src={A.sprig} cls="cor tl" fb={null}/><Art src={A.sprig} cls="cor tr mir" fb={null}/>
        <h2 className="ttl rv">કાર્યક્રમ</h2>
        {Array.from({length:Math.ceil(program.length/3)},(_,k)=>program.slice(k*3,k*3+3)).map((row,k)=><div key={k}>
          {k>0&&<Divider/>}
          <div className="arcs">{row.map((p,i)=><div key={p.name} className="arc rv" style={{'--d':i*.15+'s'}}><div className="arc-i">
            <div className="arc-a"><Art src={p.art} cls="arc-img" fb={<Lotus cls="gold"/>}/></div>
            <h3>{p.name}</h3>
            <div className="arc-v"><span>{p.venue}</span><a className="pinb" href={mapsUrl} target="_blank" rel="noopener" aria-label="Map"><Ic n="pin"/></a></div>
            <div className="arc-d"><span>{C.date}</span><small>{p.time}</small></div>
          </div></div>)}</div>
        </div>)}
      </section>

      {/* COMPLIMENTS + NOTES */}
      

      {/* FAREWELL */}
      <section className="fw">
  {A.farewell&&<picture><source media="(max-width:700px)" srcSet={A.farewellMobile||A.farewell}/><img className="fw-i" src={A.farewell} alt="" draggable="false"/></picture>}
      </section>

      {/* RSVP */}
      
      {lb>=0&&<Lightbox i={lb} set={setLb}/>}
    </div>
  </>
}
const day = c => c.day || (dt ? dt.toLocaleDateString('gu-IN',{weekday:'long'}) : '')