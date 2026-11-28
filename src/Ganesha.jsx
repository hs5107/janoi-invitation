import img from './assets/ganesha.webp'
const L="polygon(31.6% 18.7%,23.2% 19.7%,14.7% 25.0%,11.6% 31.7%,16.8% 40.1%,27.4% 44.7%,36.2% 44.7%,40.0% 37.6%,40.4% 25.0%)", R="polygon(63.2% 18.7%,72.6% 19.2%,83.8% 24.2%,88.0% 30.9%,82.5% 42.6%,72.6% 49.2%,66.5% 48.4%,62.7% 40.1%,61.5% 25.0%)"
const sp=[[4,18],[92,12],[-2,55],[98,50],[12,88],[86,86],[50,-3],[30,6],[72,4]]
export default function Ganesha(){
  const im={backgroundImage:`url(${img})`}, mk={WebkitMaskImage:`url(${img})`,maskImage:`url(${img})`}
  return (
    <div className="stage">
      <div className="aura"/>
      <svg className="raysv" viewBox="-200 -200 400 400">
        <g>{Array.from({length:36},(_,i)=><path key={i} d={`M0 0L0 -${i%2?150:200}`} transform={`rotate(${i*10})`} stroke="#e8c06a" strokeWidth={i%2?.6:1.3}/>)}</g>
        <circle r="170" fill="none" stroke="#e8c06a" strokeWidth=".8" strokeDasharray="3 5"/>
      </svg>
      <div className="reveal"><div className="float"><div className="sway">
        <div className="fig" style={im}/>
        <div className="ear eL" style={{clipPath:L}}><div className="fig" style={im}/></div>
        <div className="ear eR" style={{clipPath:R}}><div className="fig" style={im}/></div>
        <div className="shim" style={mk}/>
      </div></div></div>
      <div className="floorglow"/>
      {sp.map(([x,y],i)=><i key={i} className="sp" style={{left:x+'%',top:y+'%',animationDelay:i*.5+'s'}}/>)}
    </div>
  )
}
