import { featured, notes } from './ask-notes.mjs';
import { searchNotes, semanticScores, warmSemanticSearch } from './ask-search.mjs';

const root = document.getElementById('block-market');
const select = selector => root.querySelector(selector);
const intro = select('.bm-intro');
const start = select('.bm-start');
const dock = select('.bm-dock');
const shop = select('.bm-shop');
const popup = select('.bm-dialog');
const ask = select('.bm-ask');
const profileDialogs={
  about:select('#bm-about-dialog'),
  contact:select('#bm-contact-dialog')
};
const profileOpen=()=>Object.values(profileDialogs).some(dialog=>dialog.open);
let profileOrigin;
root.querySelectorAll('[data-bm-profile]').forEach(trigger=>{
  trigger.addEventListener('click',()=>{
    release();
    if(!profileOpen()) profileOrigin=trigger;
    Object.values(profileDialogs).forEach(dialog=>{ if(dialog.open) dialog.close(); });
    profileDialogs[trigger.dataset.bmProfile].showModal();
  });
});
Object.values(profileDialogs).forEach(dialog=>{
  dialog.querySelector('.bm-dialog-close').addEventListener('click',()=>dialog.close());
  dialog.addEventListener('close',()=>{
    if(!profileOpen()) profileOrigin?.focus({preventScroll:true});
  });
});
let mode = 'intro';
let release = () => {};
const repo = name => 'https://github.com/varnica-sharma/' + name;
const paper = 'https://doi.org/10.1109/CIEES66347.2025.11300080';
const linkedin = 'https://www.linkedin.com/in/varnica-sharma/';
const stallData = [
  { id:'studio', name:'Engineering Studio', sign:'ENGINEERING', x:0,z:-16.8,angle:0,tone:['#8064a2','#aa78bd','#f9c6ec','#422456','#ff94d1'], cases:['role','jjt','ecrf'] },
  { id:'forecast', name:'Forecast Depot', sign:'FORECAST', x:16.4,z:-3.2,angle:-Math.PI/2,tone:['#be477b','#d7609a','#ffe2ae','#5c184f','#ffbb80'], cases:['forecast'] },
  { id:'nlp', name:'IEEE Publication', sign:'IEEE PAPER', x:-16.4,z:-5.4,angle:Math.PI/2,tone:['#4e81a5','#6580ce','#d3f7f9','#2d466c','#8cf7fa'], cases:['nlp'] },
  { id:'clinic', name:'Research Lab', sign:'RESEARCH LAB', x:16.4,z:10.4,angle:-Math.PI/2,tone:['#56987f','#6bac9a','#c1f6b5','#20534b','#d6f696'], cases:['gcn','chemo'] },
  { id:'wiki', name:'Research Library', sign:'RESEARCH WIKI', x:-16.4,z:10.4,angle:Math.PI/2,tone:['#8670a9','#a092d5','#ecdbfb','#3d305d','#cba7ff'], cases:['wiki'] }
];
const work = {
  forecast:{
    title:'Intermittent demand forecasting', role:'Applied machine learning · Retail forecasting',
    problem:'E-commerce flash sales create sharp spikes in a series that often has zero demand. I compared nine forecasting approaches across ordinary and promotional periods.',
    detail:'I compared nine approaches and tested whether signals such as promotions, holidays, recent sales and oil prices helped model the timing and size of demand.' ,
    outcome:'',
    links:[['Forecasting project and analysis',repo('Intermittent-Demand-Forecasting')]]
  },
  nlp:{
    title:'Public perception of government policy', role:'Co-authored research · IEEE CIEES 2025',
    problem:'I studied how people in South Karnataka discussed government policies online, with two questions in mind: how they felt and what they were talking about.',
    detail:'I benchmarked TF-IDF classifiers and DistilBERT, examined errors against human-labelled examples, and compared K-Means and BERTopic for thematic discovery across 1,196 comments.',
    outcome:'The co-authored conference paper reports the model comparison in a regional setting with limited labelled data.',
    challenge:'Annotate what the model can miss', intro:'Read each fictional comment, then label the emotion in context. The feedback separates the subject of the comment from how the writer feels.',
    learned:'A model can identify the subject and still miss the emotion, especially when a writer uses sarcasm or indirect phrasing.',
    links:[['IEEE paper',paper],['Research repository',repo('public-perception-nlp')]],kind:'choices',
    rounds:[
      {prompt:'“Wonderful. The permit portal crashed after my payment went through.”',buttons:['Gratitude','Frustration','Neutral'],answer:1,reason:'“Wonderful” suggests gratitude in isolation. The crash after payment makes the frustration clear.'},
      {prompt:'“The bus came on time all week. I could finally make my first class.”',buttons:['Relief','Anger','Neutral'],answer:0,reason:'Bus reliability is the topic. Relief is the emotion. The two labels answer different questions.'},
      {prompt:'“The notice says the clinic will open at 8 a.m. on Monday.”',buttons:['Excitement','Anger','Neutral'],answer:2,reason:'The comment has a topic without expressing a clear emotion.'}
    ]
  },
  role:{
    title:'Product Engineer', role:'Johnson & Johnson · Current role',
    problem:'I work as a Product Engineer at Johnson & Johnson.',
    detail:'My earlier JJT internship at Johnson & Johnson is documented in its own case study.',
    outcome:'',
    links:[['Experience on LinkedIn',linkedin]]
  },
  jjt:{
    title:'JJT Intern', role:'Johnson & Johnson · Previous internship',
    problem:'I built a prototype to extract and organize relevant text, tables, and figures from PDFs for a Quality Overall Summary.',
    detail:'I mapped source pages to a section template, handled scanned pages, and used AI for bounded interpretation. The pipeline copied source values, repaired split tables, cropped figures, applied Word formatting, and preserved source references.',
    outcome:'',
    challenge:'These were some of the challenges', intro:'Illustrated with fictional examples.' ,
    learned:'Reviewers could trace copied values to the source while the template kept the draft consistent.',
    links:[['Experience on LinkedIn',linkedin]],kind:'documents'
  },
  ecrf:{
    title:'Automated eCRF document compilation', role:'Novo Nordisk Hackathon · 2025',
    problem:'Our tool started with the baseline form, applied additions and removals from later versions, and produced one final PDF.',
    detail:'',
    outcome:'',
    challenge:'One baseline. One final PDF.', intro:'Select a version to see how its changes carry forward. Fictional example.',
    links:[],kind:'toc'
  },
  gcn:{
    title:'Multimodal Alzheimer’s research', role:'Research prototype · Graph neural networks',
    problem:'My thesis explored how to combine multiple measurements in a patient-similarity graph for cognitive-status classification.',
    detail:'I built a graph convolutional network using baseline ADNI records and clinical, cognitive, MRI and biomarker features. I compared feature subsets, inspected explanations and reported subgroup performance.',
    outcome:'The project includes an evaluation notebook and a Streamlit research interface.',
    challenge:'Inspect the similarity graph', intro:'Toggle inputs and connect fictional records to the target. Compare how the strongest match changes as you include different measurements.',
    learned:'A graph model sees both the features and the neighborhood you construct. Changing the inputs can change which records influence a prediction.',
    links:[['Multimodal research repository',repo('Multi-Modal-Alzheimer-Diagnosis')]],kind:'graph'
  },
  chemo:{
    title:'Chemo-response predictor', role:'Research prototype · Model explainability',
    problem:'Estimate a drug-response summary from public cancer cell-line data.',
    detail:'I trained a PyTorch model using Genomics of Drug Sensitivity in Cancer data, built a Streamlit interface and used SHAP to inspect feature contributions.',
    outcome:'The repository includes the research interface and explains the inputs behind its estimates.',
    challenge:'Read the explanation behind an estimate', intro:'Compare two fictional model explanations. Select a bar to see which direction the input pushes the estimate.',
    learned:'A feature contribution explains a model estimate for a particular sample. The same input can contribute differently across samples.',
    links:[['Chemo-response repository',repo('Chemo-Response-Predictor')]],kind:'explanation'
  },
  wiki:{
    title:'Alzheimer’s Research Wiki', role:'Research tooling · LLM-assisted knowledge base',
    problem:'My thesis notes were spread across notebooks, papers and reports, which made it hard to trace a finding back to its source.',
    detail:'I built a local pipeline that compiles material into linked Obsidian pages. A Flask interface supports research queries, and a linting step flags broken links, orphan pages and coverage gaps.',
    outcome:'The project repository documents the compile, query and lint workflow and shows example research queries.',
    challenge:'Trace an answer to its source', intro:'Pick a question, inspect the retrieved note, and try answering with and without that evidence.',
    learned:'A good research answer should point to the source that supports it. Missing evidence should change whether the system answers.',
    links:[['Research wiki repository',repo('alzheimer-research-wiki')]],kind:'retrieve'
  }
};

const element=(tag,text='',className='') => {
  const node=document.createElement(tag);
  if(text) node.textContent=text;
  if(className) node.className=className;
  return node;
};
const button=(label,run,primary=false) => {
  const node=element('button',label,primary?'bm-game-button bm-run':'bm-game-button');
  node.type='button';
  node.addEventListener('click',run);
  return node;
};
function linkList(links) {
  const row=element('div','','bm-link-list');
  links.forEach(([label,url]) => {
    const a=element('a',label+' ↗');
    a.href=url;
    a.target='_blank';
    a.rel='noopener noreferrer';
    row.append(a);
  });
  return row;
}
function range(parent,label,min,max,value,update) {
  const wrapper=element('label','','bm-range');
  const caption=element('span',label);
  const output=element('strong',String(value));
  const input=element('input');
  input.type='range';
  input.min=min; input.max=max; input.value=value;
  input.addEventListener('input',() => { output.textContent=input.value; update(Number(input.value)); });
  wrapper.append(caption,output,input);
  parent.append(wrapper);
  return input;
}
function toggle(parent,label,initial,change) {
  const b=button(label(initial),() => {
    const active=b.getAttribute('aria-pressed')!=='true';
    b.setAttribute('aria-pressed',String(active));
    b.textContent=label(active);
    change(active);
  });
  b.setAttribute('aria-pressed',String(initial));
  parent.append(b);
  return b;
}
function chipRow(parent) {
  const row=element('div','','bm-game-controls');
  parent.append(row);
  return row;
}
function cell(parent,label,text) {
  const div=element('div','','bm-data-cell');
  const title=element('strong',label);
  const detail=element('span',text);
  div.append(title,detail);
  parent.append(div);
  return detail;
}
function createGames() {
  return {
    choices({item,body,finish,report}) {
      let round=0;
      const prompt=element('blockquote','','bm-quote');
      body.append(prompt);
      const row=chipRow(body);
      const advance=button('Next example ↗',()=>{ round=(round+1)%item.rounds.length; render(); row.firstElementChild.focus(); });
      advance.hidden=true;
      body.append(advance);
      function render() {
        const sample=item.rounds[round];
        prompt.textContent=sample.prompt;
        advance.hidden=true;
        report('');
        row.replaceChildren(...sample.buttons.map((label,i)=>button(label,event=>{
          [...row.children].forEach(node=>node.setAttribute('aria-pressed',String(node===event.currentTarget)));
          finish((i===sample.answer?'Exactly. ':'Try '+sample.buttons[sample.answer]+'. ')+sample.reason);
          advance.hidden=item.rounds.length<2;
        })));
      }
      render();
    },
    graph({body,finish,report}) {
      const signals=new Set(['Cognition']);
      let edges=new Set();
      const candidates=[
        {name:'A',profile:[.83,.29,.51],position:[.16,.23]},
        {name:'B',profile:[.34,.83,.35],position:[.81,.16]},
        {name:'C',profile:[.58,.56,.87],position:[.82,.75]},
        {name:'D',profile:[.66,.47,.39],position:[.17,.78]}
      ];
      const fields=['Cognition','MRI','Biomarkers'];
      const focusRecord=[.8,.72,.64];
      const canvas=element('canvas','','bm-graph'); canvas.width=560; canvas.height=220;
      canvas.setAttribute('role','img'); canvas.setAttribute('aria-label','Similarity graph of one target and four fictional records');
      const inputs=chipRow(body);
      fields.forEach(field=>toggle(inputs,on=>field+(on?' ✓':''),signals.has(field),on=>{
        if(on) signals.add(field); else signals.delete(field);
        draw(); report('The similarity readout changed. Which connections now make the most sense?');
      }));
      body.append(canvas);
      const nodes=chipRow(body);
      body.append(element('p','Brighter lines connect more similar fictional records. Toggle any connection to inspect your selected neighborhood.','bm-graph-key'));
      candidates.forEach((node,i)=>toggle(nodes,on=>(on?'Remove ':'Connect ')+node.name,false,on=>{
        if(on) edges.add(i); else edges.delete(i);
        draw(); report('');
      }));
      canvas.addEventListener('click',event=>{
        const rect=canvas.getBoundingClientRect();
        const scale=Math.min(rect.width/canvas.width,rect.height/canvas.height);
        const x=(event.clientX-rect.left-(rect.width-canvas.width*scale)/2)/scale;
        const y=(event.clientY-rect.top-(rect.height-canvas.height*scale)/2)/scale;
        const index=candidates.findIndex(p=>Math.hypot(x-p.position[0]*canvas.width,y-p.position[1]*canvas.height)<26);
        if(index>=0) nodes.children[index].click();
      });
      nodes.append(button('Inspect neighbors',()=>{
        if(!signals.size||!edges.size) { report('Select at least one source and connect a record first.'); return; }
        const top=[...edges].map(i=>[candidates[i].name,score(candidates[i])]).sort((a,b)=>b[1]-a[1])[0];
        finish('Record '+top[0]+' is the strongest connected match ('+top[1]+'% toy similarity) with '+[...signals].join(', ')+'. Change the features and compare.');
      },true));
      function score(point) {
        const selected=fields.map((field,i)=>signals.has(field)?i:-1).filter(i=>i!==-1);
        if(!selected.length) return 0;
        const mean=selected.reduce((sum,i)=>sum+Math.abs(focusRecord[i]-point.profile[i]),0)/selected.length;
        return Math.round((1-mean)*100);
      }
      function draw() {
        const c=canvas.getContext('2d');
        const mx=280,my=110;
        c.clearRect(0,0,560,220);
        c.fillStyle='#2a1c43'; c.fillRect(0,0,560,220);
        c.strokeStyle='#514266'; c.lineWidth=1;
        for(let x=0;x<560;x+=24) { c.beginPath(); c.moveTo(x,0); c.lineTo(x,220); c.stroke(); }
        for(let y=0;y<220;y+=24) { c.beginPath(); c.moveTo(0,y); c.lineTo(560,y); c.stroke(); }
        const top=signals.size?[...edges].sort((a,b)=>score(candidates[b])-score(candidates[a]))[0]:undefined;
        for(let i=0;i<candidates.length;i++) {
          const p=candidates[i],x=p.position[0]*560,y=p.position[1]*220;
          c.strokeStyle=i===top?'#dcf386':edges.has(i)?'#d0adf9':'#806596';
          c.lineWidth=edges.has(i)?2+score(p)/34:1;
          c.setLineDash(edges.has(i)?[]:[4,5]);
          c.beginPath(); c.moveTo(mx,my); c.lineTo(x,y); c.stroke(); c.setLineDash([]);
          c.fillStyle=i===top?'#dcf386':edges.has(i)?'#c49aea':'#745d8f';
          c.fillRect(x-17,y-17,34,34);
          c.font='bold 17px monospace'; c.textAlign='center'; c.textBaseline='middle';
          c.fillStyle=i===top||edges.has(i)?'#281941':'#f5ecff'; c.fillText(p.name,x,y);
          c.fillStyle='#f1e3fa'; c.font='bold 14px monospace'; c.fillText(score(p)+'%',x,y+25);
        }
        c.fillStyle='#eeabc8'; c.fillRect(mx-33,my-18,66,36);
        c.fillStyle='#2b2040'; c.font='bold 14px monospace'; c.fillText('TARGET',mx,my);
        canvas.setAttribute('aria-label',candidates.map(p=>'Record '+p.name+' '+score(p)+' percent toy similarity').join(', '));
      }
      draw();
    },
    documents({body}) {
      const add=(tag,label='',style='')=>element(tag,label,style);
      const sequence=(title)=>{
        const article=add('figure','','bm-poster-experiment');
        article.append(add('figcaption',title));
        const flow=add('div','','bm-art-sequence');
        article.append(flow);
        body.append(article);
        return {article,flow};
      };
      const frame=(label)=>{
        const figure=add('div','','bm-art-frame');
        const image=add('div','','bm-art-staging');
        figure.append(image,add('span',label,'bm-art-caption'));
        return {figure,image};
      };
      const arrow=()=>{const icon=add('span','→','bm-art-arrow');icon.setAttribute('aria-hidden','true');return icon;};
      function shape(){
        const mark=add('div','','bm-crop-shapes');
        mark.setAttribute('aria-label','Illustrative diagram with three connected shapes');
        mark.setAttribute('role','img');
        mark.append(add('i'),add('i'),add('i'));
        return mark;
      }
      function picturePage(type) {
        const paper=add('div','','bm-demo-paper bm-demo-'+type);
        if(type!=='crop') paper.append(add('div','','bm-demo-page-head'));
        const window=add('div','','bm-demo-image-window');
        window.append(shape());
        paper.append(window);
        if(type!=='crop') paper.append(add('div','','bm-demo-page-foot'));
        return paper;
      }
      const figure=sequence('Extract a figure');
      figure.article.classList.add('bm-figure-experiment');
      const source=frame('Source page'), crop=frame('Clean crop'), draft=frame('In the draft');
      source.image.append(picturePage('source'));crop.image.append(picturePage('crop'));draft.image.append(picturePage('output'));
      figure.flow.append(source.figure,arrow(),crop.figure,arrow(),draft.figure);
      const figureActions=add('div','','bm-art-actions');
      figure.article.append(figureActions);
      const figureState=add('small','The crop keeps the figure and drops the page header and footer.');
      toggle(figureActions,on=>on?'Hide crop boundary':'Show crop boundary',false,on=>source.figure.classList.toggle('bm-crop-shown',on));
      figureActions.append(figureState);

      const tables=sequence('Repair a split table');
      tables.flow.classList.add('bm-table-sequence');
      const before=frame('Two source pages'),after=frame('One table in the draft');
      function sampleTable(rows){
        const table=add('table','','bm-example-table');
        const head=add('thead');const header=add('tr');head.append(header);
        ['Item','Count'].forEach(label=>header.append(add('th',label)));
        const tbody=add('tbody');
        rows.forEach(row=>{const tr=add('tr');row.forEach(cell=>tr.append(add('td',cell)));tbody.append(tr);});
        table.append(head,tbody);
        return table;
      }
      const groups=[[['A','12'],['B','4']],[['C','8'],['D','3']]];
      const spread=add('div','','bm-demo-spread');
      groups.forEach((rows,i)=>{
        const paper=add('div','','bm-table-page');
        paper.append(add('small','Page '+(i+1)),sampleTable(rows));
        spread.append(paper);
      });
      before.image.append(spread);
      const result=add('div','','bm-table-page bm-table-merged');
      result.append(sampleTable(groups.flat()));
      after.image.append(result);
      tables.flow.append(before.figure,arrow(),after.figure);
      const tableActions=add('div','','bm-art-actions');
      tables.article.append(tableActions);
      const tableState=add('small','The repeated header is removed. The values stay the same.');
      toggle(tableActions,on=>on?'Hide matching rows':'Highlight matching rows',false,on=>tables.article.classList.toggle('bm-match-rows',on));
      tableActions.append(tableState);
    },
    toc({body}) {
      const baseline=[
        {id:'enrollment',title:'Enrollment',questions:['Study ID','Site code']},
        {id:'visit',title:'Visit',questions:['Visit date']},
        {id:'checklist',title:'Checklist',questions:['Reviewed by']}
      ];
      const revisions=[
        [
          {type:'removeQuestion',page:'enrollment',question:'Site code',label:'Remove a question'},
          {type:'addQuestion',page:'visit',question:'Visit type',label:'Add a question'}
        ],
        [
          {type:'removePage',page:'checklist',label:'Remove a page'},
          {type:'addPage',page:{id:'follow-up',title:'Follow-up',questions:['Follow-up date']},label:'Add a page'}
        ]
      ];
      const stages=[
        {name:'V1 · Baseline',notes:['Original form']},
        {name:'V2 · Changes',notes:revisions[0].map(change=>change.label)},
        {name:'V3 · Changes',notes:revisions[1].map(change=>change.label)},
        {name:'Final PDF',notes:['All changes applied']}
      ];
      const path=element('div','','bm-version-flow');
      const preview=element('div','','bm-compiled-sheet');
      preview.setAttribute('aria-live','polite');
      let stage=3;
      const steps=stages.map((item,i)=>{
        const choice=button(item.name,()=>{ stage=i; draw(); });
        choice.classList.add('bm-version-step');
        if(i===3) choice.classList.add('bm-compiled-step');
        item.notes.forEach(note=>choice.append(element('small',note)));
        path.append(choice);
        if(i<stages.length-1) {
          const arrow=element('span','→','bm-version-arrow');
          arrow.setAttribute('aria-hidden','true');
          path.append(arrow);
        }
        return choice;
      });
      body.append(path,preview);
      function compile() {
        let pages=baseline.map(page=>({...page,questions:[...page.questions]}));
        revisions.slice(0,Math.min(stage,2)).flat().forEach(change=>{
          if(change.type==='removePage') pages=pages.filter(page=>page.id!==change.page);
          else if(change.type==='addPage') pages.push({...change.page,questions:[...change.page.questions]});
          else {
            const page=pages.find(item=>item.id===change.page);
            if(change.type==='removeQuestion') page.questions=page.questions.filter(question=>question!==change.question);
            else page.questions.push(change.question);
          }
        });
        return pages;
      }
      function draw(){
        const pages=compile();
        steps.forEach((step,i)=>step.setAttribute('aria-pressed',String(i===stage)));
        const resultTitle=element('strong',stage===3?'Compiled PDF':stages[stage].name);
        const sheets=element('div','','bm-compiled-pages');
        pages.forEach(page=>{
          const card=element('div','','bm-compiled-page');
          card.append(element('b',page.title));
          page.questions.forEach(question=>card.append(element('span',question)));
          sheets.append(card);
        });
        if(stage===3){
          const toc=element('div','','bm-compiled-page bm-compiled-toc');
          toc.append(element('b','Contents'));
          pages.forEach((page,i)=>toc.append(element('span',page.title+' · p. '+(i+2))));
          sheets.prepend(toc);
        }
        preview.replaceChildren(resultTitle,sheets);
      }
      draw();
    },
    explanation({body,finish,report}){
      const profiles=[
        {label:'Sample A',terms:[['Cell-line context',-.18],['Compound',.26],['Concentration context',.08]]},
        {label:'Sample B',terms:[['Cell-line context',.29],['Compound',-.10],['Concentration context',-.07]]}
      ];
      let profile=0,term=-1;
      const row=chipRow(body);
      const profileButtons=profiles.map((entry,index)=>button(entry.label,()=>{profile=index; term=-1; draw();}));
      row.append(...profileButtons);
      const plot=element('div','','bm-contributions');
      body.append(plot);
      const selected=element('p','Select a bar to inspect its contribution.','bm-graph-key');
      body.append(selected);
      chipRow(body).append(button('Compare both explanations',()=>{
        if(term===-1) {report('Select a contribution first, then compare that input between the samples.');return;}
        const [label,a]=profiles[0].terms[term];
        const b=profiles[1].terms[term][1];
        finish(label+' shifts from '+what(a)+' in A to '+what(b)+' in B. In this toy example, the same feature can push two estimates in different directions.');
      },true));
      const what=value=>(value>=0?'+':'−')+Math.abs(value).toFixed(2);
      function draw(){
        profileButtons.forEach((item,i)=>item.setAttribute('aria-pressed',String(i===profile)));
        plot.replaceChildren(...profiles[profile].terms.map(([label,value],i)=>{
          const b=button(label,()=>{
            term=i;
            [...plot.children].forEach((item,j)=>item.setAttribute('aria-pressed',String(i===j)));
            selected.textContent=label+' '+(value<0?'lowers':'raises')+' this fictional estimate by '+Math.abs(value).toFixed(2)+' toy units.';
            report('');
          });
          const graphic=element('span','','bm-contribution-track');
          const bar=element('i','','bm-contribution-bar');
          bar.style.setProperty('--amount',Math.round(Math.abs(value)*145)+'%');
          bar.classList.toggle('bm-negative',value<0);
          graphic.append(bar);
          b.append(graphic,element('small',what(value)));
          b.setAttribute('aria-pressed',String(i===term));
          return b;
        }));
        selected.textContent='Select a bar to inspect its contribution. Values are illustrative.';
        report('');
      }
      draw();
    },
    retrieve({body,finish,report,item}){
      const source=[
        {q:'Which inputs did the thesis use?',topic:'Thesis methods',snippet:'Baseline ADNI measurements combined MRI volumes, cerebrospinal fluid biomarkers and cognitive scores.',type:'Methods',href:repo('alzheimer-research-wiki')+'#what-this-is',answer:'The thesis combined MRI, CSF and cognitive inputs.'},
        {q:'How does the wiki find gaps?',topic:'Wiki maintenance',snippet:'The lint tool checks for broken links, orphaned pages and gaps.',type:'Tools',href:repo('alzheimer-research-wiki')+'#project-structure',answer:'The lint tool flags broken links, orphan pages and gaps.'}
      ];
      let current=0,enabled=true;
      const row=chipRow(body);
      const questions=source.map((value,i)=>button(value.q,()=>{current=i; update();}));
      row.append(...questions);
      toggle(row,on=>on?'Evidence included':'Evidence excluded',true,on=>{enabled=on;update();});
      const evidence=element('div','','bm-evidence');
      body.append(evidence);
      chipRow(body).append(button('Trace the answer',()=>{
        if(!enabled) {report('No relevant source is available. Leave the question unanswered rather than guessing.');return;}
        finish(source[current].answer+' The retrieved note supplies the evidence for that answer.');
      },true));
      function update(){
        const value=source[current];
        questions.forEach((b,i)=>b.setAttribute('aria-pressed',String(i===current)));
        evidence.replaceChildren(element('strong',enabled?value.topic:'No matching evidence'));
        if(enabled) evidence.append(element('p',value.snippet),linkList([[value.type+' in the repository',value.href]]));
        report('');
      }
      update();
    }
  };
}
const games=createGames();
const visited=new Set();
const diagrams={
  forecast:[['Sales history','Sparse daily demand'],['Model comparison','Seasonal baseline and boosting'],['Holdout','Error and spike detection']],
  nlp:[['Collect','Regional policy discussions'],['Classify','TF-IDF and DistilBERT'],['Analyze','Themes and model errors']],
  jjt:[['Map','Source pages and section template'],['Extract & repair','Copy values and rebuild tables'],['Compile & trace','Word draft and source references']],
  ecrf:[['Assemble','Merge document versions'],['Index','Rebuild table of contents'],['Optimize','Compress while preserving usability']],
  gcn:[['Measure','Cognition, MRI and biomarkers'],['Connect','Build a similarity graph'],['Evaluate','Compare features and subgroups']],
  chemo:[['Input','GDSC cell-line data'],['Estimate','PyTorch IC50 model'],['Explain','SHAP feature contributions']],
  wiki:[['Compile','Notebooks, papers and reports'],['Link','Structured Obsidian pages'],['Query & audit','Flask interface and link checks']]
};
let openCase=null;
let quickVisit;
const directory=select('.bm-directory-dialog');
const directoryButton=select('.bm-directory-button');
const projectTabs=select('.bm-case-tabs');
const cardGame=select('.bm-case-game');
const caseResult=select('.bm-case-result');
const stallLabel=select('.bm-shop-label');

function updatePassport() {
  select('.bm-passport').textContent=visited.size+' / '+stallData.length+' stalls visited';
  select('.bm-directory-count').textContent=visited.size+' of '+stallData.length+' stalls visited';
}
function openProjectCard(stall,id) {
  visited.add(stall.id);
  updatePassport();
  stallLabel.textContent=stall.name;
  select('.bm-case-picker').hidden=stall.cases.length===1;
  select('.bm-exit').textContent=quickVisit?'← Back to the board':'← Back to Work Map';
  projectTabs.replaceChildren(...stall.cases.map(key => {
    const label={role:'Current role',jjt:'JJT internship',ecrf:'eCRF hackathon',gcn:'Alzheimer’s graph model',chemo:'Chemo-response model'}[key]||work[key].title;
    const tab=button(label,()=>{
      renderCase(key);
      shop.scrollTop=0;
    });
    tab.dataset.project=key;
    return tab;
  }));
  renderCase(id||stall.cases[0]);
  shop.hidden=false;
  shop.scrollTop=0;
  select('#bm-shop-title').focus({preventScroll:true});
}
function renderCase(id) {
  openCase=id;
  const item=work[id];
  [...projectTabs.children].forEach(tab=>tab.setAttribute('aria-pressed',String(tab.dataset.project===id)));
  select('.bm-case-role').textContent=item.role;
  select('#bm-shop-title').textContent=item.title;
  select('.bm-case-detail').textContent=item.problem;
  select('.bm-method-detail').textContent=item.detail;
  select('.bm-case-outcome').textContent=item.outcome;
  select('.bm-case-notes').open=false;
  select('.bm-case-links').replaceChildren(linkList(item.links));
  select('.bm-method-visual').replaceChildren(...(diagrams[id]||[]).map(([label,copy],i)=>{
    const step=element('div','','bm-method-step');
    step.append(element('span',['■','◆','▦'][i],'bm-step-icon'),element('strong',label),element('span',copy));
    step.firstElementChild.setAttribute('aria-hidden','true');
    return step;
  }));
  const outcome=select('.bm-case-outcome');
  outcome.hidden=!item.outcome;
  const details=select('.bm-case-notes');
  details.hidden=['role','jjt','ecrf'].includes(id);
  shop.classList.toggle('bm-compact-case',id==='jjt'||id==='ecrf');
  const method=select('.bm-method-visual');
  method.hidden=['role','jjt','ecrf','forecast'].includes(id);
  const visual=select('.bm-case-visual');
  visual.replaceChildren();
  visual.hidden=id!=='forecast'&&id!=='role';
  if(id==='forecast') visual.append(demandStory());
  if(id==='role') {
    const path=element('div','','bm-role-now');
    path.append(element('span','Earlier at Johnson & Johnson','bm-paper-kicker'),element('strong','JJT internship'));
    path.append(button('Explore the internship project ↗',()=>{
      renderCase('jjt');
      shop.scrollTop=0;
      select('#bm-shop-title').focus({preventScroll:true});
    },true));
    visual.append(path);
  }
  const playable=Boolean(item.kind);
  select('.bm-play-card').hidden=!playable;
  cardGame.replaceChildren();
  if(!playable) return;
  select('.bm-case-challenge').textContent=item.challenge;
  select('.bm-case-intro').textContent=item.intro;
  select('.bm-case-lesson').hidden=true;
  const report=copy=>{ caseResult.textContent=copy; };
  const finish=copy=>{
    report(copy);
    const lesson=select('.bm-case-lesson');
    lesson.textContent=item.learned;
    lesson.hidden=false;
  };
  report('');
  games[item.kind]({item,body:cardGame,finish,report});
}
function demandStory() {
  const sales=[0,0,0,0,0,0,0,28,2,0,0,1,0,0];
  const chart=element('figure','','bm-demand-chart');
  chart.append(element('figcaption','Illustrative sales for one item · 14 days'));
  const key=element('div','','bm-demand-legend');
  key.append(element('strong','Days 1–7 · no orders'),element('strong','Day 8 · flash sale: 28 orders'));
  chart.append(key);
  const bars=element('div','','bm-demand-bars');
  bars.setAttribute('role','img');
  bars.setAttribute('aria-label',sales.map((orders,i)=>'Day '+(i+1)+': '+orders+' orders').join('; '));
  sales.forEach((orders,i)=>{
    const day=element('div','','bm-demand-day'+(i===7?' bm-spike':''));
    const bar=element('i');
    bar.style.setProperty('--value',(orders/28*57)+'px');
    day.append(bar,element('span',String(i+1)));
    day.setAttribute('aria-hidden','true');
    bars.append(day);
  });
  chart.append(bars,element('p','After a week of zero sales, a forecast based on recent orders has little to go on. A promotion can signal when demand might jump, but its size is still uncertain.','bm-demand-note'));
  return chart;
}
function visitFromMap(stall,id) {
  directory.close();
  if(quickVisit) quickVisit(stall,id);
  else {
    openProjectCard(stall,id);
    mode='shop';
  }
}
function openDirectory() {
  release();
  updatePassport();
  const plan=select('.bm-plan');
  plan.replaceChildren(...stallData.map(stall=>{
    const choice=button(stall.name+(visited.has(stall.id)?' ✓':''),()=>visitFromMap(stall,stall.cases[0]));
    choice.style.setProperty('--plan-x',(50+stall.x*2.05)+'%');
    choice.style.setProperty('--plan-z',(50+stall.z*2.0)+'%');
    choice.style.setProperty('--plan-color',stall.tone[2]);
    return choice;
  }));
  const grid=select('.bm-directory-grid');
  grid.replaceChildren(...stallData.map(stall=>{
    const group=element('section','','bm-directory-stall');
    group.style.setProperty('--stall-accent',stall.tone[2]);
    group.append(element('h3',stall.name+(visited.has(stall.id)?' ✓':'')));
    stall.cases.forEach(id=>{
      const b=button(work[id].title,()=>visitFromMap(stall,id));
      group.append(b);
    });
    return group;
  }));
  directory.showModal();
}
for(const trigger of root.querySelectorAll('.bm-directory-button, .bm-map, .bm-fallback-map')) {
  trigger.addEventListener('click',openDirectory);
}
select('.bm-directory-close').addEventListener('click',()=>directory.close());
select('.bm-exit').addEventListener('click',()=>{
  if(quickVisit) return;
  shop.hidden=true;
  mode='intro';
  directoryButton.focus({preventScroll:true});
  openDirectory();
});

const askOutput=select('.bm-answer');
const askStatus=select('.bm-ask-status');
const askExamples=select('.bm-example');
const askInput=select('.bm-ask-form input');
let answerRequest=0;
let previousTopic=null;

function suggestedQuestions(topics) {
  const candidates=[
    ...notes.filter(note=>topics.includes(note.topic)),
    ...featured.map(topic=>notes.find(note=>note.topic===topic))
  ];
  const choices=[...new Set(candidates)].slice(0,4);
  askExamples.replaceChildren(...choices.map(note=>button(note.question,()=>{
    askInput.value=note.question;
    answer(note.question);
  })));
}

function renderAnswer(matches) {
  askOutput.replaceChildren();
  if(!matches.length) {
    askOutput.append(
      element('h3','Explore Varnica’s work'),
      element('p','Ask about her work at Johnson & Johnson, education, published research, or a project. For example, try “How did you find similar patients?” or “What did you build at the hackathon?”'),
      linkList([['Public résumé','Varnica_Sharma_Resume.pdf'],['LinkedIn',linkedin]])
    );
    return;
  }
  for(const note of matches) {
    const section=element('section','','bm-answer-section');
    section.append(element('h3',note.title),element('p',note.answer),linkList(note.sources));
    if(note.project) section.append(button('Open project ↗',()=>{
      const stall=stallData.find(entry=>entry.cases.includes(note.project));
      popup.close();
      visitFromMap(stall,note.project);
    }));
    askOutput.append(section);
  }
}

async function answer(question) {
  const query=question.trim().slice(0,350);
  if(!query) return;
  const request=++answerRequest;
  const priorTopic=previousTopic;
  let current=searchNotes(query,{priorTopic});
  renderAnswer(current);
  if(current.length) previousTopic=current[0].topic;
  askStatus.textContent=current.length?'':'Checking for related topics…';
  const statusTimer=setTimeout(()=>{
    if(request===answerRequest) askStatus.textContent='';
  },5500);
  const scores=await semanticScores(query).catch(()=>null);
  clearTimeout(statusTimer);
  if(request!==answerRequest) return;
  askStatus.textContent='';
  if(!scores) return;
  const blended=searchNotes(query,{semantic:scores,priorTopic});
  if(blended.length&&blended.some((note,i)=>note!==current[i])) {
    current=blended;
    renderAnswer(current);
    previousTopic=current[0].topic;
  }
}

ask.addEventListener('click',()=>{
  release();
  ++answerRequest;
  previousTopic=null;
  askOutput.replaceChildren();
  askStatus.textContent='';
  askInput.value='';
  suggestedQuestions(notes.filter(note=>note.project===openCase).map(note=>note.topic));
  popup.showModal();
  void warmSemanticSearch().catch(()=>{});
});
select('.bm-ask-form').addEventListener('submit',event=>{
  event.preventDefault();
  answer(askInput.value);
});
popup.querySelector('.bm-dialog-close').addEventListener('click',()=>popup.close());
popup.addEventListener('close',()=>{
  ++answerRequest;
  if(mode!=='shop'&&mode!=='arrive') ask.focus({preventScroll:true});
});
updatePassport();

async function makeMarket() {
  const t = await import('https://cdn.jsdelivr.net/npm/three@0.160.0/build/three.module.js');
  const reduced=matchMedia('(prefers-reduced-motion: reduce)');
  const scene=new t.Scene();
  scene.background=new t.Color('#23213f');
  scene.fog=new t.Fog('#23213f',41,95);
  const view=select('.bm-view');
  const camera=new t.PerspectiveCamera(49,1,.1,110);
  const renderer=new t.WebGLRenderer({antialias:true,powerPreference:'low-power'});
  renderer.setPixelRatio(Math.min(devicePixelRatio,1.65));
  renderer.outputColorSpace=t.SRGBColorSpace;
  renderer.domElement.tabIndex=0;
  renderer.domElement.setAttribute('aria-label','Interactive project map. Click a stall or ride with the arrow keys or WASD and press E beside a stall.');
  view.append(renderer.domElement);
  scene.add(new t.HemisphereLight('#f1deff','#5c3480',2.05));
  const key=new t.DirectionalLight('#ffe1cb',2.35);
  key.position.set(-5,13,7);
  scene.add(key);
  const fill=new t.DirectionalLight('#a699ff',1.25);
  fill.position.set(12,7,-13);
  scene.add(fill);
  const resize = () => {
    const w=Math.max(1,view.clientWidth), h=Math.max(1,view.clientHeight);
    camera.aspect=w/h;
    camera.updateProjectionMatrix();
    renderer.setSize(w,h,false);
  };
  new ResizeObserver(resize).observe(view);
  resize();
  const solids=[];
  const cache=new Map();
  const blockGeo=new t.BoxGeometry(1,1,1);
  const mat=(color,glow=false) => {
    const id=color+glow;
    if (!cache.has(id)) cache.set(id,glow?new t.MeshBasicMaterial({color}):new t.MeshStandardMaterial({color,roughness:.76}));
    return cache.get(id);
  };
  function box(parent,x,y,z,w,h,d,color,glow=false) {
    const mesh=new t.Mesh(blockGeo,mat(color,glow));
    mesh.position.set(x,y,z);
    mesh.scale.set(w,h,d);
    parent.add(mesh);
    return mesh;
  }
  function flatSign(parent,text,x,y,z,w,h,color='#30224c',ink='#fcecfc') {
    const board=document.createElement('canvas');
    board.width=512;
    board.height=128;
    const c=board.getContext('2d');
    c.fillStyle=color;
    c.fillRect(0,0,512,128);
    c.strokeStyle=ink;
    c.lineWidth=5;
    c.strokeRect(12,12,488,104);
    c.font='bold 49px monospace';
    c.textAlign='center';
    c.textBaseline='middle';
    c.fillStyle=ink;
    c.fillText(text,256,65,463);
    const tex=new t.CanvasTexture(board);
    tex.colorSpace=t.SRGBColorSpace;
    const mesh=new t.Mesh(new t.PlaneGeometry(w,h),new t.MeshBasicMaterial({map:tex}));
    mesh.position.set(x,y,z);
    parent.add(mesh);
    return mesh;
  }
  function tileMat() {
    const tile=document.createElement('canvas');
    tile.width=256;
    tile.height=256;
    const c=tile.getContext('2d');
    const colors=['#322742','#362a48','#392c4c','#3c2b4d'];
    for(let row=0;row<8;row++) for(let col=0;col<8;col++) {
      c.fillStyle=colors[(row*13+col*7+Math.floor(row*col/2))%4];
      c.fillRect(col*32,row*32,31,31);
      c.fillStyle='#312339';
      c.fillRect(col*32,row*32+30,32,2);
      c.fillRect(col*32+30,row*32,2,32);
    }
    const texture=new t.CanvasTexture(tile);
    texture.colorSpace=t.SRGBColorSpace;
    texture.wrapS=texture.wrapT=t.RepeatWrapping;
    texture.repeat.set(4,4);
    return new t.MeshStandardMaterial({map:texture,roughness:.95});
  }
  const pavement=new t.Mesh(new t.PlaneGeometry(47,45),tileMat());
  pavement.rotation.x=-Math.PI/2;
  pavement.position.y=.005;
  scene.add(pavement);
  box(scene,0,-.48,0,48,.95,46,'#3e2a55');
  box(scene,0,-1.04,0,48.6,.18,46.6,'#a8387f');
  for(let i=-5;i<=5;i++) {
    box(scene,i*4.1,.05,21.3,3.89,.1,.29,'#79678d');
    box(scene,i*4.1,.12,-21.3,3.89,.23,.28,'#5f4d7d');
  }
  for(let side of [-1,1]) for(let i=-4;i<=4;i++) box(scene,side*22.5,.065,i*4.6,.25,.13,4.34,'#70537f');
  function collision(x,z,hx,hz) { solids.push({x,z,hx,hz}); }
  function crate(parent,x,y,z,color='#d69c6c',size=.73) {
    const node=new t.Group();
    node.position.set(x,y,z);
    parent.add(node);
    box(node,0,0,0,size,size,size,color);
    box(node,0,size*.03,size*.51,size*.71,size*.67,.027,'#9d605e');
    for(const d of [-1,1]) box(node,d*size*.36,0,size*.535,size*.11,size*.96,.035,'#edb890');
    return node;
  }
  function stall(x,z,rotation,theme,label,featured=false) {
    const g=new t.Group();
    g.position.set(x,0,z);
    g.rotation.y=rotation;
    scene.add(g);
    const w=featured?7.2:5.4;
    const depth=featured?4.1:3.4;
    box(g,0,.16,0,w,.32,depth,'#ba7794');
    box(g,0,1.72,-depth/2+.15,w,3.25,.28,theme.wall);
    for(const side of [-1,1]) {
      box(g,side*(w/2-.13),1.77,0,.25,3.2,depth,theme.wall);
      box(g,side*(w/2-.19),1.94,depth/2+.08,.23,3.65,.25,theme.roof);
      box(g,side*(w/2+.02),.72,depth/2+.29,.44,1.1,.46,theme.roof);
    }
    box(g,0,3.53,0,w+.5,.49,depth+.6,theme.roof);
    box(g,0,3.89,-.22,w-.3,.23,depth+.05,theme.trim);
    for(let i=0;i<9;i++) {
      const awning=box(g,(i-4)*(w+.45)/9,3.18,depth/2+.44,(w+.43)/9,.2,1.35,i%2?theme.trim:theme.wall);
      awning.rotation.x=.14;
    }
    box(g,0,1.03,depth/2-.14,w-.39,1.34,.34,theme.wall);
    box(g,0,1.7,depth/2-.05,w-.32,.19,.62,theme.trim);
    box(g,0,4.03,depth/2+.1,w*.71,.87,.17,'#251c3a');
    flatSign(g,label,0,4.03,depth/2+.194,w*.68,.77,theme.sign,theme.ink);
    for(const side of [-1,1]) {
      box(g,side*(w*.385),3.02,depth/2+.42,.33,.43,.34,theme.lamp,true);
      box(g,side*(w*.385),3.28,depth/2+.42,.12,.12,.12,'#40314d');
    }
    for(const c of [-1,0,1]) crate(g,c*1.11,.56,-.71,c===0?'#dba678':'#b78378',.78);
    if(!featured) {
      for(let row=0;row<2;row++) {
        box(g,0,1.73+row*.49,-1,w-1.0,.13,.59,theme.trim);
        for(let i=-2;i<=2;i++) box(g,i*.57,1.95+row*.49,-.98,.34,.34+(i%2)*.09,.35,i%2?theme.trim:theme.lamp);
      }
    }
    const turn=Math.abs(Math.sin(rotation))>.5;
    collision(x,z,(turn?depth:w)/2+.08,(turn?w:depth)/2+.08);
    return g;
  }
  const worldStalls = stallData.map(station=>{
    const [wall,roof,trim,sign,lamp]=station.tone;
    const big=station.id==='studio';
    const depth=big?4.1:3.4;
    const g=stall(station.x,station.z,station.angle,{wall,roof,trim,sign,lamp,ink:'#fff2e9'},station.sign,big);
    const shutter=new t.Group();
    shutter.position.set(0,1.79,depth/2-.09);
    g.add(shutter);
    for(let i=0;i<7;i++) box(shutter,0,i*.187,0,big?6.43:4.8,.175,.105,i%2?roof:wall);
    const door=new t.Vector3(station.x+Math.sin(station.angle)*(depth/2+1.65),0,station.z+Math.cos(station.angle)*(depth/2+1.65));
    const ring=new t.Mesh(new t.RingGeometry(.84,.92,24),new t.MeshBasicMaterial({color:trim,side:t.DoubleSide,transparent:true,opacity:.76}));
    ring.rotation.x=-Math.PI/2;
    ring.position.copy(door);
    ring.position.y=.035;
    scene.add(ring);
    const emblem=new t.Group();
    emblem.position.set(0,3.75,-.86);
    g.add(emblem);
    if(station.id==='clinic') {
      box(emblem,0,.57,0,.96,.31,.29,lamp,true);
      box(emblem,0,.57,0,.31,.96,.29,lamp,true);
    } else if(station.id==='nlp') {
      box(emblem,0,.62,0,1.28,.61,.26,trim,true);
      box(emblem,-.34,.21,0,.28,.32,.25,trim,true);
      for(let i=-1;i<=1;i++) box(emblem,i*.32,.62,.145,.12,.12,.055,sign,true);
    } else if(station.id==='forecast') {
      for(let i=0;i<3;i++) box(emblem,(i-1)*.3,.18+i*.12,0,.2,.36+i*.23,.21,lamp,true);
    } else if(station.id==='wiki') {
      for(let i=-1;i<=1;i++) box(emblem,i*.26,.43,0,.22,.66,.52, i===0?lamp:trim,true).rotation.z=i*.1;
    } else {
      box(emblem,0,.48,0,.84,.71,.41,lamp,true);
      box(emblem,0,.43,.23,.48,.08,.08,sign,true);
      box(emblem,0,.60,.23,.48,.08,.08,sign,true);
    }
    return {...station,g,shutter,door,ring,emblem};
  });
  const main=worldStalls[0].g;
  const labels=['MAP','REPAIR','TRACE'];
  labels.forEach((label,i)=>{
    const x=(i-1)*1.82;
    box(main,x,2.21,.89,1.48,.85,.18,'#3e2856');
    flatSign(main,label,x,2.22,.994,1.35,.49,'#653a80','#fff2f7');
    box(main,x,1.85,1.31,1.08,.08,.53,'#ecd8f1');
  });
  const forecastStall=worldStalls.find(stall=>stall.id==='forecast').g;
  const dataBoard=new t.Group();
  dataBoard.position.set(0,1.71,.83);
  forecastStall.add(dataBoard);
  box(dataBoard,0,.61,-.04,2.95,.92,.19,'#442851');
  [.22,.64,.83].forEach((level,i)=>box(dataBoard,(i-1)*.54,.27+level/2,.12,.27,level,.13,'#ff9eb6',true));
  for(let i=0;i<10;i++) {
    const v=box(scene,0,.026,8-i*2.05,.52,.027,.33,'#f888ac',true);
    v.rotation.y=Math.PI/4;
  }
  const starShape=new t.Shape();
  for(let i=0;i<10;i++) {
    const angle=Math.PI/2+i*Math.PI/5;
    const radius=i%2===0?.58:.26;
    const x=radius*Math.cos(angle),y=radius*Math.sin(angle);
    if(i===0) starShape.moveTo(x,y);
    else starShape.lineTo(x,y);
  }
  starShape.closePath();
  const starGeometry=new t.ExtrudeGeometry(starShape,{depth:.15,bevelEnabled:false});
  starGeometry.translate(0,0,-.075);
  const starRing=new t.RingGeometry(.70,.80,24);
  const skyStars=worldStalls.map((stall,i)=>{
    const x=i===0?0:stall.door.x+Math.sin(stall.angle)*3.25;
    const z=i===0?5:stall.door.z+Math.cos(stall.angle)*3.25;
    const color=['#ffe380','#ff9ec0','#9defff','#dcf59b','#c9b8ff'][i];
    const marker=new t.Group();
    marker.position.set(x,0,z);
    const star=new t.Mesh(starGeometry,mat(color,true));
    star.position.y=2.12;
    marker.add(star);
    const ring=new t.Mesh(starRing,new t.MeshBasicMaterial({color,side:t.DoubleSide,transparent:true,opacity:.64}));
    ring.rotation.x=-Math.PI/2;
    ring.position.y=.037;
    marker.add(ring);
    scene.add(marker);
    return {marker,star,x,z,color};
  });
  worldStalls.slice(1).forEach(stall=>{
    const side=Math.sign(stall.x);
    for(let i=0;i<6;i++) {
      box(scene,side*(4.4+i*1.42),.022,stall.door.z,.36,.022,.24,stall.tone[2]).rotation.y=Math.PI/4;
    }
  });
  function planter(x,z) {
    box(scene,x,.26,z,1.14,.52,1.18,'#9d6d90');
    box(scene,x,.54,z,1.21,.16,1.24,'#cf91a8');
    box(scene,x,.75,z,.12,.64,.12,'#966080');
    box(scene,x,.99,z,.72,.57,.61,'#75ae82');
    box(scene,x+.27,1.22,z-.16,.66,.43,.57,'#91c394');
    box(scene,x-.25,1.44,z+.04,.52,.42,.52,'#b7cf9b');
    collision(x,z,.60,.60);
  }
  [[-12.6,-12.8],[12.6,-12.8],[-19.1,2.2],[19.1,3.8],[-9.3,16.7],[9.3,16.7]].forEach(([x,z]) => planter(x,z));
  function lamp(x,z) {
    box(scene,x,1.7,z,.19,3.4,.19,'#ad82a8');
    box(scene,x,3.46,z,.6,.18,.51,'#c980ab');
    box(scene,x,3.62,z,.42,.22,.39,'#ffc393',true);
  }
  [[-8.7,-10.4],[8.7,-10.4],[-8.7,5.3],[8.7,5.3],[-6.2,-18.2],[6.2,-18.2]].forEach(([x,z]) => lamp(x,z));
  const pendant=['#ff9ab4','#ffce95','#8fd8e9','#d7adff'];
  function stringLights(z,x1,x2,height) {
    const points=[];
    for(let i=0;i<=10;i++) {
      const k=i/10,x=x1+(x2-x1)*k,y=height-.56*Math.sin(k*Math.PI);
      points.push(new t.Vector3(x,y,z));
      if(i%2===1) {
        box(scene,x,y-.17,z,.24,.29,.24,pendant[i%4],true);
        box(scene,x,y-.35,z,.13,.08,.14,'#f5add4');
      }
    }
    scene.add(new t.Line(new t.BufferGeometry().setFromPoints(points),new t.LineBasicMaterial({color:'#99829c'})));
  }
  stringLights(6.5,-11.5,11.5,6.1);
  stringLights(-4.9,-11.4,11.4,6.4);
  stringLights(-13,-10.5,10.5,7.1);
  const windowColors=['#f6ad92','#b1a3eb','#8bd7d4'];
  const windows=windowColors.map(()=>[]);
  function skyline(count,offset,angle,colors,seed) {
    const row=new t.Group();
    row.rotation.y=angle;
    scene.add(row);
    for(let i=0;i<count;i++) {
      const index=i+seed;
      const x=(i-(count-1)/2)*4.1,z=-offset-(index%4)*3.9;
      const h=4.8+(index*17%13)*1.18,w=2.5+(index%4)*.53;
      box(row,x,h/2-.45,z,w,h,3.2,colors[index%colors.length]);
      for(let y=1.65;y<h-.6;y+=1.13) for(let dx=-w*.34;dx<w*.34+.05;dx+=.64) {
        if((Math.round(y*4)+index+Math.round(dx*4))%3===0) continue;
        windows[index%windowColors.length].push({x:x+dx,y,z:z+1.62,angle});
      }
    }
  }
  skyline(19,31,0,['#392d57','#30264c','#47325f'],0);
  skyline(19,30,Math.PI,['#3e3058','#4b3560','#343158'],5);
  skyline(13,35,Math.PI/2,['#3a315c','#353454'],3);
  skyline(13,35,-Math.PI/2,['#433260','#342e57'],9);
  const windowShape=new t.Object3D();
  windowShape.scale.set(.24,.36,.04);
  windows.forEach((lights,index)=>{
    const mesh=new t.InstancedMesh(blockGeo,mat(windowColors[index],true),lights.length);
    lights.forEach(({x,y,z,angle},i)=>{
      windowShape.position.set(x*Math.cos(angle)+z*Math.sin(angle),y,z*Math.cos(angle)-x*Math.sin(angle));
      windowShape.rotation.y=angle;
      windowShape.updateMatrix();
      mesh.setMatrixAt(i,windowShape.matrix);
    });
    mesh.instanceMatrix.needsUpdate=true;
    scene.add(mesh);
  });

  for(const x of [-4.8,4.8]) {
    box(scene,x,1.85,21.65,.48,3.7,.48,'#745b89');
    box(scene,x,2.05,21.38,.14,2.9,.055,'#e999d0',true);
  }
  box(scene,0,3.76,21.65,10.14,.38,.54,'#795e9d');
  box(scene,0,3.76,21.34,8.2,.09,.06,'#a5e6dc',true);
  lamp(-10.8,20.7);
  lamp(10.8,20.7);

  function skyVehicle({z,y,phase,speed,color,metro=false,slope=0,trim='#a3ece0'}) {
    const vehicle=new t.Group();
    const carLength=metro?3.25:2.85;
    vehicle.rotation.y=-Math.atan(slope)+(speed<0?Math.PI:0);
    if(metro) box(vehicle,0,.02,0,.75,.24,.52,'#76688d');
    for(const x of metro?[-1.87,1.87]:[0]) {
      box(vehicle,x,0,0,carLength,.46,1.02,color);
      box(vehicle,x-.10,.34,0,carLength*.77,.42,.78,'#3a315e');
      for(const side of [-1,1]) {
        box(vehicle,x,-.16,side*.57,carLength*.77,.16,.23,'#59517c');
        box(vehicle,x-.12,-.23,side*.57,carLength*.74,.08,.15,trim,true);
        box(vehicle,x,.09,side*.52,carLength*.64,.07,.045,trim,true);
        for(const windowX of [-.69,0,.69]) {
          box(vehicle,x+windowX,.32,side*.40,.48,.18,.04,'#bbe9ff',true);
        }
      }
    }
    const nose=metro?3.47:1.38;
    box(vehicle,nose-.13,.12,0,.51,.37,.67,color);
    box(vehicle,nose+.14,.13,0,.055,.14,.46,'#fff2c5',true);
    box(vehicle,-nose,0,0,.10,.14,.68,'#ed8bad',true);
    vehicle.position.set(phase,y,z+phase*slope);
    scene.add(vehicle);
    return {vehicle,y,z,phase,speed,slope};
  }
  const skyTraffic=[
    skyVehicle({z:-25,y:7,phase:-9,speed:5.4,color:'#9270ba'}),
    skyVehicle({z:-31,y:8.1,phase:15,speed:-4.2,color:'#bd718f',metro:true}),
    skyVehicle({z:24,y:6.5,phase:10,speed:-5.0,color:'#699caa'}),
    skyVehicle({z:31,y:7.3,phase:-19,speed:3.9,color:'#9775aa',metro:true}),
    skyVehicle({z:-16,y:7.2,phase:-5,speed:5.8,slope:.46,color:'#427c9d',trim:'#a6fffb',metro:true}),
    skyVehicle({z:-23,y:8.3,phase:8,speed:-6.6,slope:-.43,color:'#b9628c',trim:'#ffc486'}),
    skyVehicle({z:22,y:6.8,phase:11,speed:-5.5,slope:.42,color:'#745db8',trim:'#edd0ff',metro:true})
  ];
  let flightTime=0;
  for(let i=0;i<55;i++) {
    const x=(i*7.35%70)-35, y=8+(i*3.18%18);
    box(scene,x,y,-52-(i%4),.11+(i%4)*.035,.11,.12,i%3?'#a49cce':'#ffd8bb',true);
  }
  box(scene,16,17,-42,4.0,4.0,.22,'#ffbca8',true);
  box(scene,17.4,18.25,-41.85,2.65,3.3,.24,'#23213f',true);

  const avatar=new t.Group();
  scene.add(avatar);
  const board=box(avatar,0,.36,0,.73,.17,1.62,'#f16d98');
  box(avatar,0,.45,-.05,.59,.065,1.31,'#ffd090');
  const boardGlow=box(avatar,0,.292,0,.57,.072,1.43,'#abf2df',true);
  boardGlow.material=boardGlow.material.clone();
  box(avatar,0,.52,-.59,.58,.12,.20,'#f16d98');
  const rider=new t.Group();
  avatar.add(rider);
  box(rider,-.17,.58,.17,.21,.35,.27,'#443668');
  box(rider,.18,.57,-.23,.21,.35,.27,'#443668');
  box(rider,-.16,.44,.18,.27,.12,.36,'#dff397');
  box(rider,.18,.44,-.28,.27,.12,.36,'#dff397');
  box(rider,0,.94,.04,.54,.51,.34,'#a86bf0');
  box(rider,0,.94,.28,.33,.32,.17,'#503a82');
  box(rider,-.35,1.01,.02,.2,.18,.32,'#c187f5').rotation.z=.27;
  box(rider,.35,1.01,.02,.2,.18,.32,'#c187f5').rotation.z=-.27;
  box(rider,0,1.39,.01,.47,.43,.42,'#ffca9c');
  box(rider,0,1.58,.025,.56,.22,.53,'#db5789');
  box(rider,0,1.44,-.23,.40,.13,.065,'#50436e');
  box(rider,0,1.58,-.269,.43,.07,.31,'#ef8d9e');
  const shadow=new t.Mesh(new t.CircleGeometry(.76,24),new t.MeshBasicMaterial({color:'#130d22',transparent:true,opacity:.36}));
  shadow.rotation.x=-Math.PI/2;
  shadow.scale.y=1.36;
  scene.add(shadow);
  const spawn=new t.Vector3(0,0,9.8);
  const position=spawn.clone();
  let heading=0;
  let speed=0;
  let lift=0;
  let liftSpeed=0;
  const caughtStars=new Set();
  let catchFeedback=0;
  let near=null;
  let selectedStall=null;
  let selectedCase=null;
  let travel=null;
  const keyMap={ArrowUp:'forward',w:'forward',ArrowDown:'reverse',s:'reverse',ArrowLeft:'left',a:'left',ArrowRight:'right',d:'right'};
  const held=new Set();
  const pads=new Set();
  const padTimers=new Map();
  const map=select('.bm-map');
  const mapContext=map.querySelector('canvas').getContext('2d');
  const park=select('.bm-open');
  const hopButton=select('.bm-hop');
  const worldHelp=select('.bm-world-help');
  const passport=select('.bm-passport');
  const starsStatus=select('.bm-stars');
  const restart=select('.bm-restart');
  const message=select('.bm-instruction');
  const gentle=(a,b,k,dt) => a+(b-a)*(1-Math.exp(-k*dt));
  const offset=new t.Vector3();
  const desired=new t.Vector3();
  const look=new t.Vector3(0,1.5,-3);
  const targetLook=new t.Vector3();
  const mobile=() => view.clientWidth < 641;

  function syncInputs() {
    root.querySelectorAll('[data-drive]').forEach(b => b.toggleAttribute('data-press',controls(b.dataset.drive)));
  }
  release=() => {
    held.clear();
    pads.clear();
    padTimers.forEach(clearTimeout);
    padTimers.clear();
    syncInputs();
  };
  function closestStar() {
    return skyStars.find(item=>!caughtStars.has(item)&&Math.hypot(position.x-item.x,position.z-item.z)<1.25);
  }
  function updateStarScore() {
    starsStatus.textContent=caughtStars.size===skyStars.length?
      '★ All '+skyStars.length+' caught':'★ '+caughtStars.size+' / '+skyStars.length+' stars';
  }
  function hop() {
    if(mode!=='ride'||lift>0||liftSpeed>0) return;
    liftSpeed=reduced.matches?3.3:4.85;
  }
  hopButton.addEventListener('click',hop);
  function openShop(destination=near, caseId=null, direct=false) {
    if(!destination||(!direct&&mode!=='ride')) return;
    release();
    selectedStall=destination;
    selectedCase=caseId;
    if(direct&&position.distanceTo(destination.door)>.1) {
      position.copy(destination.door);
      heading=destination.angle;
    }
    destination.ring.material.color.set('#c9ff90');
    speed=0;
    lift=0;
    liftSpeed=0;
    shop.hidden=true;
    intro.hidden=true;
    mode='arrive';
    dock.hidden=true;
    map.hidden=true;
    worldHelp.hidden=false;
    passport.hidden=true;
    starsStatus.hidden=true;
    shop.style.setProperty('--stall-accent',destination.tone[2]);
    travel={start:performance.now(),from:camera.position.clone(),aim:look.clone()};
  }
  quickVisit=(stall,id)=>openShop(worldStalls.find(sceneStall=>sceneStall.id===stall.id),id,true);
  function leaveShop() {
    if(mode!=='shop') return;
    mode='depart';
    shop.hidden=true;
    travel={start:performance.now(),from:camera.position.clone(),aim:look.clone()};
  }
  function showRideControls() {
    mode='ride';
    updateNearbyStall();
    dock.hidden=false;
    worldHelp.hidden=false;
    passport.hidden=false;
    starsStatus.hidden=false;
    map.hidden=false;
    renderer.domElement.focus({preventScroll:true});
  }
  start.addEventListener('click',()=>{
    intro.hidden=true;
    showRideControls();
  });
  restart.addEventListener('click',()=>{
    release();
    mode='intro';
    position.copy(spawn);
    heading=0;
    speed=0;
    lift=0;
    liftSpeed=0;
    caughtStars.clear();
    catchFeedback=0;
    skyStars.forEach(item=>{item.marker.visible=true;});
    boardGlow.scale.set(.57,.072,1.43);
    boardGlow.material.color.set('#abf2df');
    updateStarScore();
    rider.rotation.z=0;
    board.rotation.z=0;
    near=null;
    selectedStall=null;
    selectedCase=null;
    openCase=null;
    travel=null;
    visited.clear();
    worldStalls.forEach(stall=>{
      stall.ring.material.color.set(stall.tone[2]);
      stall.shutter.position.y=1.79;
    });
    updatePassport();
    shop.hidden=true;
    dock.hidden=true;
    map.hidden=true;
    worldHelp.hidden=true;
    intro.hidden=false;
    follow();
    camera.position.copy(desired);
    look.copy(targetLook);
    start.focus({preventScroll:true});
  });
  select('.bm-exit').addEventListener('click',leaveShop);
  park.addEventListener('click',()=>{
    if(near) openShop();
    else openDirectory();
  });
  renderer.domElement.addEventListener('webglcontextlost',event => {
    event.preventDefault();
    release();
    cancelAnimationFrame(frame);
    quickVisit=null;
    intro.hidden=true; dock.hidden=true; map.hidden=true;
    worldHelp.hidden=true;
    select('.bm-fail').hidden=false;
    if(mode==='arrive') openProjectCard(selectedStall,selectedCase);
    if(!shop.hidden) select('.bm-exit').textContent='← Back to Work Map';
    mode=shop.hidden?'intro':'shop';
  });
  root.querySelectorAll('[data-drive]').forEach(b => {
    const dir=b.dataset.drive;
    let pressedAt=0;
    b.addEventListener('pointerdown',event => {
      if(event.button!==0||mode!=='ride') return;
      event.preventDefault();
      clearTimeout(padTimers.get(dir));
      padTimers.delete(dir);
      pressedAt=performance.now();
      pads.add(dir);
      b.setPointerCapture(event.pointerId);
      syncInputs();
    });
    function releasePad() {
      pads.delete(dir);
      syncInputs();
    }
    function nudge() {
      clearTimeout(padTimers.get(dir));
      pads.add(dir);
      syncInputs();
      padTimers.set(dir,setTimeout(()=>{
        padTimers.delete(dir);
        releasePad();
      },175));
    }
    b.addEventListener('pointerup',()=>{
      if(!pads.has(dir)) return;
      if(mode==='ride'&&performance.now()-pressedAt<120) nudge();
      else releasePad();
    });
    b.addEventListener('pointercancel',releasePad);
    b.addEventListener('lostpointercapture',()=>{
      if(!padTimers.has(dir)) releasePad();
    });
    b.addEventListener('click',event=>{
      if(mode==='ride'&&event.detail===0) nudge();
    });
  });
  document.addEventListener('keydown',event => {
    if(!root.contains(event.target)&&event.target!==document.body) return;
    if(popup.open||directory.open||profileOpen()||event.altKey||event.metaKey||event.ctrlKey||mode!=='ride') return;
    const k=event.key.length===1?event.key.toLowerCase():event.key;
    if(keyMap[k]) {
      event.preventDefault();
      held.add(k);
      syncInputs();
    }
    if(k===' ' && (event.target===renderer.domElement||event.target===document.body)) { event.preventDefault(); if(!event.repeat) hop(); }
    if(k==='e' && near) { event.preventDefault(); openShop(); }
  });
  document.addEventListener('keyup',event => {
    const k=event.key.length===1?event.key.toLowerCase():event.key;
    if(keyMap[k]) { held.delete(k); syncInputs(); }
  });
  window.addEventListener('blur',release);
  document.addEventListener('visibilitychange',() => { if(document.hidden) release(); });

  function controls(dir) { return pads.has(dir)||Array.from(held).some(key=>keyMap[key]===dir); }
  function free(x,z) {
    return Math.abs(x)<21.5 && z<20.3 && z>-20.2 &&
      !solids.some(s => Math.abs(s.x-x)<s.hx+.36 && Math.abs(s.z-z)<s.hz+.36);
  }
  function ride(dt) {
    if(popup.open||directory.open||profileOpen()) { speed=gentle(speed,0,13,dt); return; }
    const steer=Number(controls('left'))-Number(controls('right'));
    const accel=Number(controls('forward'))-Number(controls('reverse'));
    speed=gentle(speed,accel>0?8.1:accel<0?-3.05:0,accel?3.8:5.1,dt);
    if(steer) heading+=steer*(1.38+Math.min(Math.abs(speed),5)*.085)*dt;
    const dx=-Math.sin(heading)*speed*dt,dz=-Math.cos(heading)*speed*dt;
    if(free(position.x+dx,position.z)) position.x+=dx;
    else speed*=.68;
    if(free(position.x,position.z+dz)) position.z+=dz;
    else speed*=.68;
    if(lift>0||liftSpeed>0) {
      liftSpeed-=10.8*dt;
      lift=Math.max(0,lift+liftSpeed*dt);
      if(lift===0) liftSpeed=0;
    }
    catchFeedback=Math.max(0,catchFeedback-dt);
    if(lift>=.24) {
      const item=closestStar();
      if(item) {
        caughtStars.add(item);
        item.marker.visible=false;
        catchFeedback=1.65;
        updateStarScore();
        if(caughtStars.size===skyStars.length) {
          boardGlow.scale.set(.75,.16,1.55);
          boardGlow.material.color.set('#ffe380');
        }
      }
    }
    rider.rotation.z=gentle(rider.rotation.z,-steer*.24*Math.min(1,Math.abs(speed)/3),9,dt);
    board.rotation.z=rider.rotation.z*.43;
    updateNearbyStall();
  }
  function updateNearbyStall() {
    if(!near||position.distanceTo(near.door)>2.55) {
      near=worldStalls.find(stall=>position.distanceTo(stall.door)<2)||null;
    }
    const action=near?'Open '+near.name+' ↗':'Open Work Map ↗';
    if(park.textContent!==action) park.textContent=action;
    let copy='Ride under a star. Press Space or tap Hop.';
    if(caughtStars.size===skyStars.length) copy='All five caught! Your board is glowing gold.';
    else if(catchFeedback>0) copy='Star caught! Find the others by the stalls.';
    else if(closestStar()) copy='Hop now! Press Space or tap Hop.';
    else if(near) copy='Click the stall or press E.';
    if(message.textContent!==copy) message.textContent=copy;
  }
  function follow() {
    const narrow=mobile();
    offset.set(narrow?1.05:2.15,narrow?5.4:5.2,narrow?8.9:8.4);
    offset.applyAxisAngle(up,heading);
    desired.copy(position).add(offset);
    desired.x=Math.max(-24,Math.min(24,desired.x));
    desired.z=Math.max(-25,Math.min(27,desired.z));
    targetLook.set(position.x-Math.sin(heading)*2.1,1.45,position.z-Math.cos(heading)*3.6);
  }
  function mapDraw() {
    if(!mapContext||map.hidden) return;
    const c=mapContext;
    const px=x=>80+x*2.94;
    const pz=z=>65+z*2.52;
    c.clearRect(0,0,160,129);
    c.fillStyle='#47385a'; c.fillRect(17,10,126,108);
    c.fillStyle='#82628f';
    c.fillRect(73,13,14,101);
    worldStalls.slice(1).forEach(stall=>{
      const x=px(stall.door.x),z=pz(stall.door.z);
      c.fillRect(Math.min(80,x),z-2.5,Math.abs(x-80),5);
    });
    c.fillStyle='#9c759f'; solids.forEach(s => c.fillRect(px(s.x-s.hx),pz(s.z-s.hz),s.hx*8.4,s.hz*7.2));
    worldStalls.forEach(stall=>{
      c.fillStyle=visited.has(stall.id)?'#c9ff90':stall.tone[2];
      c.fillRect(px(stall.door.x)-3,pz(stall.door.z)-3,6,6);
    });
    for(const item of skyStars) {
      if(caughtStars.has(item)) continue;
      const x=px(item.x),z=pz(item.z);
      c.fillStyle=item.color;
      c.beginPath();
      c.moveTo(x,z-3.4); c.lineTo(x+3.4,z); c.lineTo(x,z+3.4); c.lineTo(x-3.4,z);
      c.closePath();
      c.fill();
    }
    c.fillStyle='#fff0ff'; c.beginPath(); c.arc(px(position.x),pz(position.z),4.6,0,Math.PI*2); c.fill();
  }
  const ray=new t.Raycaster();
  const pointer=new t.Vector2();
  const stallMeshes=worldStalls.map(stall=>stall.g);
  function stallAtPointer(event) {
    if((mode!=='ride'&&mode!=='intro')||directory.open||popup.open||profileOpen()) return null;
    const bounds=renderer.domElement.getBoundingClientRect();
    pointer.set((event.clientX-bounds.left)/bounds.width*2-1,1-(event.clientY-bounds.top)/bounds.height*2);
    ray.setFromCamera(pointer,camera);
    const hit=ray.intersectObjects(stallMeshes,true)[0];
    if(!hit) return null;
    let object=hit.object;
    while(object.parent&&object.parent!==scene) object=object.parent;
    return worldStalls.find(entry=>entry.g===object);
  }
  renderer.domElement.addEventListener('pointermove',event=>{
    if(event.pointerType==='mouse') renderer.domElement.style.cursor=stallAtPointer(event)?'pointer':'';
  });
  renderer.domElement.addEventListener('click',event=>{
    const stall=stallAtPointer(event);
    if(stall) {
      renderer.domElement.style.cursor='';
      openShop(stall,null,mode==='intro'||stall!==near);
    }
  });
  const up=new t.Vector3(0,1,0);
  const prev=new t.Vector3();
  follow();
  camera.position.copy(desired);
  look.copy(targetLook);
  let previous=performance.now();
  let frame;
  function draw(time) {
    const dt=Math.min(.05,Math.max(0,(time-previous)/1000));
    previous=time;
    if(!reduced.matches) flightTime+=dt;
    for(const {vehicle,y,z,phase,speed,slope} of skyTraffic) {
      const x=((phase+50+flightTime*speed)%100+100)%100-50;
      vehicle.position.set(x,y+(reduced.matches?0:Math.sin(flightTime*1.6+phase)*.11),z+x*slope);
    }
    for(let i=0;i<skyStars.length;i++) {
      const {star}=skyStars[i];
      star.rotation.y=reduced.matches?.34:flightTime*.65+i*.6;
      star.position.y=2.12+(reduced.matches?0:Math.sin(flightTime*2.1+i)*.10);
    }
    if(mode==='ride') ride(dt);
    avatar.position.copy(position);
    avatar.position.y=lift+(reduced.matches?0:.08+Math.sin(time*.005)*.047);
    avatar.rotation.y=heading;
    shadow.position.set(position.x,.021,position.z);
    shadow.material.opacity=.36-lift*.16;
    const inside=mode==='arrive'||mode==='shop';
    worldStalls.forEach(stall=>{
      stall.shutter.position.y=gentle(stall.shutter.position.y,inside&&selectedStall===stall?3.55:1.79,6,dt);
    });
    if(inside) {
      const narrow=mobile();
      desired.set(narrow?2.95:5.1,narrow?4.8:4.35,narrow?8.4:8.95).applyAxisAngle(up,selectedStall.angle).add(selectedStall.g.position);
      targetLook.set(narrow?.05:2.27,narrow?1.40:2.02,.9).applyAxisAngle(up,selectedStall.angle).add(selectedStall.g.position);
    } else follow();
    if(travel) {
      const u=reduced.matches?1:Math.min(1,(time-travel.start)/940);
      const k=u*u*(3-2*u);
      const arc=mode==='arrive'?1.36:-.95;
      prev.lerpVectors(travel.from,desired,k);
      prev.x+=Math.sin(Math.PI*k)*arc;
      prev.y+=Math.sin(Math.PI*k)*.67;
      camera.position.copy(prev);
      look.lerpVectors(travel.aim,targetLook,k);
      if(u>=1) {
        travel=null;
        if(mode==='arrive') {
          mode='shop';
          openProjectCard(selectedStall,selectedCase);
        } else {
          showRideControls();
        }
      }
    } else {
      camera.position.lerp(desired,reduced.matches?1:1-Math.exp(-5.9*dt));
      look.lerp(targetLook,reduced.matches?1:1-Math.exp(-7*dt));
    }
    camera.lookAt(look);
    mapDraw();
    renderer.render(scene,camera);
    frame=requestAnimationFrame(draw);
  }
  frame=requestAnimationFrame(draw);
  start.disabled=false;
  start.textContent='Explore my work ↗';
}
makeMarket().catch(error => {
  console.warn('The portfolio 3D scene could not start.',error);
  quickVisit=null;
  intro.hidden=true;
  select('.bm-fail').hidden=false;
});
