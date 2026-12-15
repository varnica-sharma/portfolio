import { notes } from './ask-notes.mjs';

const stop = new Set('a an and any are as at about be can could did do does for from how i in is it me of on or she that the their them there they this to use was were what when where which who why will with would you your public file files project projects make made doing used using varnica sharma'.split(' '));
const facet = new Set('data dataset source model outcome result finding method metric accuracy evaluation language tool measured built'.split(' '));
const normalize = text => text.toLowerCase().normalize('NFKD').replace(/\p{M}/gu,'')
  .replace(/[’']/g,'').replace(/j\s*&\s*j/g,'johnson').replace(/\bm\.sc\b/g,'msc').replace(/\bb\.sc\b/g,'bsc')
  .replace(/[^\p{L}\p{N}]+/gu,' ').trim();
const tokenize = text => normalize(text).split(/ +/).filter(word=>word.length>1&&!stop.has(word))
  .map(word=>word.length>4&&word.endsWith('s')&&!word.endsWith('ss')?word.slice(0,-1):word);
const noteText = note => [note.title,note.question,note.keywords,note.answer].join(' ');
const index = notes.map(note=>{
  const tokens=tokenize(noteText(note));
  const counts=new Map();
  tokens.forEach(word=>counts.set(word,(counts.get(word)||0)+1));
  return {note,counts,length:tokens.length,phrases:note.keywords.split(',').map(normalize)};
});
const average = index.reduce((sum,item)=>sum+item.length,0)/index.length;
const idf = new Map();
for(const {counts} of index) for(const token of counts.keys()) idf.set(token,(idf.get(token)||0)+1);
for(const [token,frequency] of idf) idf.set(token,Math.log1p((index.length-frequency+.5)/(frequency+.5)));

function rank(query, semantic, topic) {
  const words=[...new Set(tokenize(query))];
  const phrase=' '+normalize(query)+' ';
  return index.map(({note,counts,length,phrases},i)=>{
    const bm25=words.reduce((score,word)=>{
      const frequency=counts.get(word);
      return frequency?score+idf.get(word)*(frequency*2.35)/(frequency+1.35*(.3+.7*length/average)):score;
    },0);
    const exact=phrases.reduce((score,alias)=>{
      if(!phrase.includes(' '+alias+' ')) return score;
      return Math.max(score,alias.includes(' ')?.37:.20);
    },0);
    const similarity=semantic?.[i]||0;
    const lexical=bm25/(bm25+4)+exact;
    const meaning=Math.min(1,Math.max(0,(similarity-.28)/.52));
    const confidence=lexical+(lexical>0?.32:.78)*meaning+(topic&&note.topic===topic?.36:0);
    return {note,confidence,lexical,similarity,bm25,exact};
  }).sort((a,b)=>b.confidence-a.confidence);
}

function qualifies(result) {
  return result.exact>0||result.bm25>=1.4||result.similarity>=.39;
}

export function searchNotes(question, {semantic, priorTopic}={}) {
  const direct=notes.find(note=>normalize(question)===normalize(note.question));
  if(direct) return [direct];
  const terms=tokenize(question);
  const topicFacet=Boolean(priorTopic&&terms.length&&terms.every(term=>facet.has(term)));
  const followup=/^(?:(?:and|also)\b|(?:what|which|how|why|where)\b.*\b(?:it|that|this|those|there|they)\b)/i.test(question)||
    topicFacet;
  const segments=question.split(/\s+(?:and what|and how|versus|vs\.?|compared with|as well as)\s+|[?;]\s*/i)
    .map(part=>part.trim()).filter(part=>tokenize(part).length);
  if(segments.length>1) {
    const evidence=segments.slice(0,3).map(part=>rank(part,null,null)[0]).filter(qualifies);
    if(evidence.length>1) return [...new Set(evidence.map(result=>result.note))].slice(0,2);
  }
  const ranked=rank(question,semantic,followup?priorTopic:null);
  const items=topicFacet?ranked.filter(item=>item.note.topic===priorTopic):ranked;
  const best=items[0];
  if(!qualifies(best)&&!(followup&&priorTopic&&best.note.topic===priorTopic)) return [];
  const second=items.find(item=>item.note.topic!==best.note.topic);
  const compare=/\b(?:compare|difference|versus|both|and)\b/i.test(question);
  const includeSecond=compare&&terms.length>=4&&second?.exact>0&&second.confidence>=best.confidence*.70;
  return includeSecond?[best.note,second.note]:[best.note];
}

let worker, initialize, semanticTask, workerUnavailable=false;
let requestId=0;
const pending=new Map();
let workerTimer;

function getWorker() {
  if(workerUnavailable||typeof Worker==='undefined') return null;
  if(!worker) {
    const stopWorker=()=>{
      clearTimeout(workerTimer);
      worker?.terminate();
      worker=null;
      workerUnavailable=true;
      for(const resolve of pending.values()) resolve(null);
      pending.clear();
    };
    try {
      worker=new Worker(new URL('./ask-semantic.mjs',import.meta.url),{type:'module'});
      worker.addEventListener('message',({data})=>{
        if(data.error) {
          stopWorker();
          return;
        }
        clearTimeout(workerTimer);
        pending.get(data.id)?.(data.scores||[]);
        pending.delete(data.id);
      });
      worker.addEventListener('error',stopWorker);
      workerTimer=setTimeout(stopWorker,45000);
    } catch {
      stopWorker();
      return null;
    }
  }
  return worker;
}

function sendWorker(target,message) {
  return new Promise(resolve=>{
    const id=++requestId;
    pending.set(id,resolve);
    target.postMessage({id,...message});
  });
}

export function warmSemanticSearch() {
  const target=getWorker();
  if(!target) return Promise.resolve(null);
  initialize ??= sendWorker(target,{documents:notes.map(note=>[note.question,note.title,note.answer,note.keywords].join(' '))});
  return initialize;
}

export async function semanticScores(question) {
  const ready=await warmSemanticSearch();
  const target=getWorker();
  if(!ready||!target) return null;
  // Only one inference at a time on the shared WASM pipeline.
  const task=(semanticTask||Promise.resolve()).then(()=>getWorker()?sendWorker(target,{question}):null);
  semanticTask=task;
  return task;
}
