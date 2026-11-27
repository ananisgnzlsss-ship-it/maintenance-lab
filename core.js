export function metrics(d){
 const {planned,down,failures,rate,total,good,horizon,repair}=d;
 if([planned,down,failures,rate,total,good,horizon,repair].some(v=>!Number.isFinite(v)))throw Error('Completa todos los campos con números finitos.');
 if(planned<=0||down<0||down>planned||!Number.isInteger(failures)||failures<0)throw Error('Revisa las horas y el número entero de fallas. Las paradas no pueden superar el tiempo planificado.');
 if((failures===0)!==(down===0))throw Error('El modelo requiere cero horas de parada si no hubo fallas, y duración positiva si las hubo.');
 if(rate<=0||!Number.isInteger(total)||!Number.isInteger(good)||total<0||good<0||good>total||horizon<0||repair<0)throw Error('Revisa la producción: unidades enteras, buenas ≤ totales, velocidad positiva y tiempos no negativos.');
 const run=planned-down;
 if(total>run*rate+1e-7)throw Error('La producción supera la capacidad ideal durante las horas operativas. Revisa la velocidad ideal o las unidades.');
 const mtbf=failures?run/failures:null,mttr=failures?down/failures:null,lambda=run>0?failures/run:null;
 const availability=run/planned,performance=run>0?total/(run*rate):null,quality=total>0?good/total:null;
 const oee=good/(planned*rate);
 return {run,mtbf,mttr,lambda,availability,performance,quality,oee,effective:rate*oee,capacity:planned*rate,reliability:failures>0&&lambda!==null?Math.exp(-lambda*horizon):null,maintainability:mttr>0?1-Math.exp(-repair/mttr):null};
}
export function economic(d){
 const {initial,annual,salvage,years,discount}=d;
 if([initial,annual,salvage,years,discount].some(v=>!Number.isFinite(v))||initial<0||annual<0||salvage<0||!Number.isInteger(years)||years<1||years>100||discount<0||discount>100)throw Error('Costos no negativos, vida entera de 1 a 100 años y descuento entre 0 y 100 %.');
 const i=discount/100,pvFactor=i===0?years:-Math.expm1(-years*Math.log1p(i))/i;
 const pvSalvage=salvage/((1+i)**years),can=initial+annual*pvFactor-pvSalvage;
 return {can,cae:can/pvFactor,pvAnnual:annual*pvFactor,pvSalvage};
}
export function availabilityGrade(v){return v<=.93?'red':v<.95?'yellow':v===.95?'yellow':'green';}
export function priority(rows){return rows.map(r=>({...r,score:r.severity*r.occurrence*r.detection})).sort((a,b)=>b.score-a.score);}
