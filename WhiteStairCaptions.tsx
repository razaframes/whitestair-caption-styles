import React, {useEffect, useLayoutEffect, useMemo, useRef, useState} from 'react';
import {cancelRender, continueRender, delayRender, staticFile, useCurrentFrame, useVideoConfig} from 'remotion';
import {buildCaptionBlocks, renderCaptionText, drawEstateLayer} from './caption-renderer.mjs';
import './captions.css';

type Word = {text?:string; word?:string; start:number; end:number};
export type CaptionProps = {
  words:Word[]; preset:any; position?:'top'|'center'|'bottom';
  plane?:'full'|'front-main'; videoRef?:React.RefObject<HTMLVideoElement|null>;
  wordStyles?:Record<string,any>;
};
let fontsReady:Promise<void>|null=null;
function loadFonts(){
  if(fontsReady)return fontsReady;
  fontsReady=new Promise<void>((resolve,reject)=>{
    const link=document.createElement('link');link.rel='stylesheet';link.href=staticFile('whitestair/fonts.css');
    link.onload=async()=>{
      try {
        // Keep concurrent local requests bounded across parallel Remotion tabs.
        const faces=Array.from(document.fonts);
        for(let i=0;i<faces.length;i+=12) await Promise.all(faces.slice(i,i+12).map(face=>face.load()));
        resolve();
      } catch(error) { reject(error); }
    };
    link.onerror=()=>reject(new Error('Caption font files could not be loaded.'));
    document.head.appendChild(link);
  });return fontsReady;
}
export const WhiteStairCaptions:React.FC<CaptionProps>=({words,preset,position,plane='full',videoRef,wordStyles={}})=>{
  const frame=useCurrentFrame(),{fps,width,height}=useVideoConfig(),time=frame/fps;
  const [fontHandle]=useState(()=>delayRender('Loading WhiteStair caption fonts'));
  const surface=useRef<HTMLDivElement>(null),content=useRef<HTMLDivElement>(null),[loaded,setLoaded]=useState(false);
  useEffect(()=>{let cancelled=false;loadFonts().then(()=>{if(!cancelled)setLoaded(true);}).catch(e=>{if(!cancelled)cancelRender(e);});return()=>{cancelled=true;continueRender(fontHandle);};},[fontHandle]);
  const blocks=useMemo(()=>buildCaptionBlocks(words,preset),[words,preset]);
  const block=blocks.find((b:any)=>time>=b.start&&time<b.end);
  useLayoutEffect(()=>{if(!loaded)return;const node=content.current;if(node){node.style.transform='translate(-50%,-50%)';const first=node.firstElementChild as HTMLElement|null;const range=document.createRange();range.selectNodeContents(node);const bounds=range.getBoundingClientRect();const w=Math.max(first?.getBoundingClientRect().width||0,bounds.width);const h=Math.max(first?.getBoundingClientRect().height||0,bounds.height);const anchor=position||preset.position||'bottom';const maxHeight=height*(anchor==='center'?.7:anchor==='top'?.32:.36);const fit=Math.min(1,width*.9/Math.max(1,w),maxHeight/Math.max(1,h));node.style.transform=`translate(-50%,-50%) scale(${fit})`;}
    surface.current?.querySelectorAll('canvas[data-estate-text]').forEach(canvas=>drawEstateLayer(canvas,videoRef?.current));continueRender(fontHandle);},[loaded,time,block,videoRef,fontHandle,width,height,position,preset]);
  if(!block||preset.noCaption)return null;
  const anchor=position||preset.position||'bottom';
  const y=anchor==='top'?18:anchor==='center'?50:80;
  const text=renderCaptionText(block.text,preset,block,{time,videoRef,wordStyles,Qn:{width,height},scale:1});
  if(preset.cook)return <div ref={surface} className="whitestair-surface" data-caption-style={preset.id}
    style={{position:'absolute',inset:0,pointerEvents:'none',overflow:'hidden',fontFamily:preset.fontFamily,fontSize:preset.fontSize}}>{text}</div>;
  return <div ref={surface} className={'whitestair-surface '+(plane==='front-main'?'whitestair-front-main':'')} data-caption-style={preset.id}
    style={{position:'absolute',inset:0,pointerEvents:'none',overflow:'hidden'}}>
    <div ref={content} key={block.blockId} style={{position:'absolute',left:'50%',top:y+'%',transform:'translate(-50%,-50%)',width:'max-content',
      textAlign:'center',fontFamily:preset.fontFamily||'Lato',fontSize:Math.max(1,Number(preset.fontSize)||40)*width/360,
      fontWeight:preset.fontWeight||700,color:preset.color||'#fff',lineHeight:preset.lineHeight||1.2,
      WebkitTextStroke:preset.fontBorderWidth?`${Number(preset.fontBorderWidth)*width/360}px ${preset.fontBorderColor||'#000'}`:undefined,
      paintOrder:'stroke fill',...preset.customCSS}}>{text}</div>
  </div>;
};
