import * as original from './caption-renderer.20261123.mjs';
import * as current from './caption-renderer.20261125.mjs';
const useCurrent=p=>!!p?.estateFlash||p?.luxeVariant==='villa';
export const renderCaptionText=(text,preset,block,context)=> (useCurrent(preset)?current:original).renderCaptionText(text,preset,block,context);
export const buildCaptionBlocks=(words,preset)=> (useCurrent(preset)?current:original).buildCaptionBlocks(words,preset);
export const splitCaptionText=original.splitCaptionText;
export const drawEstateLayer=original.drawEstateLayer;
