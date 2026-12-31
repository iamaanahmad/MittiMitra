import {extract} from './model.mjs';
self.onmessage=async event=>{const {data,choice}=event.data;try{const output=await extract(data,progress=>self.postMessage({type:'progress',progress}),choice);self.postMessage({type:'result',output})}catch(error){self.postMessage({type:'error',message:error?.message||'Model inference failed'})}};
