const model='Xenova/all-MiniLM-L6-v2';
const revision='751bff37182d3f1213fa05d7196b954e230abad9';
let extractor, documents;

async function embed(input) {
  return (await extractor(input,{pooling:'mean',normalize:true})).tolist();
}

self.addEventListener('message',async({data})=>{
  try {
    if(data.documents) {
      const {env,pipeline}=await import('https://cdn.jsdelivr.net/npm/@huggingface/transformers@3.7.2');
      env.allowLocalModels=false;
      env.backends.onnx.wasm.numThreads=1;
      extractor=await pipeline('feature-extraction',model,{dtype:'q8',device:'wasm',revision});
      documents=await embed(data.documents);
      self.postMessage({id:data.id});
      return;
    }
    const [query]=await embed([data.question]);
    const scores=documents.map(vector=>vector.reduce((sum,value,i)=>sum+value*query[i],0));
    self.postMessage({id:data.id,scores});
  } catch(error) {
    console.warn('Ask Varnica semantic search could not load.',error);
    self.postMessage({id:data.id,error:true});
  }
});
