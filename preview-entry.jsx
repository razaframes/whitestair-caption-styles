import React,{useEffect,useLayoutEffect,useState,useRef} from 'react';
import {createRoot} from 'react-dom/client';
import {buildCaptionBlocks,renderCaptionText,drawEstateLayer} from './caption-renderer.mjs';
import './captions.css';
const presets=await fetch('./presets.json').then(r=>r.json()).then(x=>x.presets);
function App(){
 const params=new URLSearchParams(location.search),initial=params.get('id')||'dyn-luxe';
 const [id,setId]=useState(initial),[text,setText]=useState('Make your videos look amazing. Every single word can tell a better story. Create something worth watching today.'),[time,setTime]=useState(0),[playing,setPlaying]=useState(true),[behind,setBehind]=useState(false),[mainOnly,setMainOnly]=useState(false);
 const videoRef=useRef(null),preset=presets.find(p=>p.id===id)||presets[0];
 const words=text.split(/\s+/).filter(Boolean).map((word,i)=>({word,start:i*.36,end:(i+1)*.36})),blocks=buildCaptionBlocks(words,preset),duration=words.length*.36;
 useEffect(()=>{if(!playing)return;let raf,start=performance.now();function tick(now){setTime(((now-start)/1000)%Math.max(1,duration));raf=requestAnimationFrame(tick);}raf=requestAnimationFrame(tick);return()=>cancelAnimationFrame(raf);},[playing,duration,id]);
 const block=blocks.find(b=>time>=b.start&&time<b.end),y=preset.position==='center'?50:preset.position==='top'?18:80;
 useLayoutEffect(()=>{document.querySelectorAll('[data-fit-caption]').forEach(node=>{node.style.transform='translate(-50%,-50%)';const range=document.createRange();range.selectNodeContents(node);const b=range.getBoundingClientRect(),fit=Math.min(1,324/Math.max(1,b.width),(y===50?448:205)/Math.max(1,b.height));node.style.transform='translate(-50%,-50%) scale('+fit+')';});document.querySelectorAll('canvas[data-estate-text]').forEach(c=>drawEstateLayer(c,videoRef.current));},[time,id,text]);
 const caption=block?renderCaptionText(block.text,preset,block,{time,Qn:{width:360,height:640},videoRef}):null;
 const layer=(front=false)=><div className={'whitestair-surface '+(front?'whitestair-front-main':'')} style={{position:'absolute',inset:0,pointerEvents:'none'}}>{preset.cook?caption:<div data-fit-caption key={block?.blockId} style={{position:'absolute',top:y+'%',left:'50%',width:'max-content',transform:'translate(-50%,-50%)',textAlign:'center',fontSize:preset.fontSize,fontFamily:preset.fontFamily,fontWeight:preset.fontWeight,color:preset.color,lineHeight:1.2,...preset.customCSS}}>{caption}</div>}</div>;
 return <main><div className="controls"><select aria-label="Caption style" value={id} onChange={e=>setId(e.target.value)}>{presets.map(p=><option key={p.id} value={p.id}>{p.name}{p.dynamicLayout?' · Dynamic':''}</option>)}</select><input aria-label="Sample caption text" value={text} onChange={e=>setText(e.target.value)}/><button onClick={()=>setPlaying(!playing)}>{playing?'Pause':'Play'}</button><label><input type="checkbox" checked={behind} onChange={e=>setBehind(e.target.checked)}/>Subject demo</label><label><input type="checkbox" checked={mainOnly} onChange={e=>setMainOnly(e.target.checked)}/>Main word only</label></div><div className="stage"><div className="scene"></div>{layer()}{behind&&<div className="subject"><div className="head"></div><div className="torso"></div></div>}{behind&&mainOnly&&layer(true)}</div><footer>{preset.name} · {preset.fontFamily} · {Math.floor(time*10)/10}s</footer></main>;
}
createRoot(document.getElementById('app')).render(<App/>);
