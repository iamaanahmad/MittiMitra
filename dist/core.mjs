export const ACRE_TO_HA = 0.40468564224;
export const FIXTURE = {crop:'Wheat',basis:'field-specific',alternatives:[{label:'Option A',rows:[{product:'Urea',rate:100,unit:'kg/ha'},{product:'DAP',rate:50,unit:'kg/ha'}]},{label:'Option B',rows:[{product:'Urea',rate:120,unit:'kg/ha'},{product:'SSP',rate:100,unit:'kg/ha'}]}]};
export function inspect(data){
 if (!data || typeof data !== 'object' || data.basis !== 'field-specific') throw new Error('Only a field-specific recommendation can be used. Check with an extension worker.');
 if (typeof data.crop !== 'string' || !data.crop.trim()) throw new Error('Crop is missing or unclear.');
 if (!Array.isArray(data.alternatives)||!data.alternatives.length||data.alternatives.length>4) throw new Error('No clearly separated printed option was found.');
 const labels = new Set();
 for(const option of data.alternatives){
   if(!option || typeof option.label!=='string'||!option.label.trim()||labels.has(option.label.trim().toLowerCase())||!Array.isArray(option.rows)||!option.rows.length||option.rows.length>12) throw new Error('An option is unclear or duplicated.');
   labels.add(option.label.trim().toLowerCase()); const products=new Set();
   for(const row of option.rows){
      if(!row||typeof row.product!=='string'||!row.product.trim()||row.product.length>80||products.has(row.product.trim().toLowerCase())||!Number.isFinite(row.rate)||row.rate<=0||row.rate>10000||!['kg/ha','kg/acre'].includes(row.unit)) throw new Error('Product, rate or unit is unclear, duplicated or unsupported.');
      products.add(row.product.trim().toLowerCase());
   }
 }
 return data;
}
export function parseExtraction(text){
 if(typeof text!=='string'||text.length>16000) throw new Error('Invalid model response.');
 const cleaned=text.trim().replace(/^```(?:json)?\s*/i,'').replace(/\s*```$/,'');
 return inspect(JSON.parse(cleaned));
}
export function calculate(data, optionIndex, area, areaUnit, confirmed){
 inspect(data); if(confirmed!==true) throw new Error('Confirm the printed fields and plot-specific recommendation first.');
 if(!Number.isInteger(optionIndex)||!data.alternatives[optionIndex]) throw new Error('Choose exactly one printed option.');
 if(typeof area!=='number'||!Number.isFinite(area)||area<=0||area>100000||!['acre','ha'].includes(areaUnit)) throw new Error('Enter a valid area in acres or hectares.');
 const hectares=areaUnit==='acre'?area*ACRE_TO_HA:area;
 return data.alternatives[optionIndex].rows.map(row=>({...row,quantity:row.rate*(row.unit==='kg/ha'?hectares:hectares/ACRE_TO_HA)}));
}
export const formatQty=n=>Number(n.toPrecision(6)).toLocaleString('en-IN',{maximumFractionDigits:6});
