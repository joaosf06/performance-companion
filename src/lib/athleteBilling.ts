export type Extra = { name: string; rate: number; quantity: number };
export type BillingMode = 'month'|'half'|'week'|'session'|'hour';
export const billingModes: {key:BillingMode;label:string}[] = [{key:'month',label:'Mês'},{key:'half',label:'Meio mês'},{key:'week',label:'Semanas'},{key:'session',label:'Treinos realizados'},{key:'hour',label:'Horas realizadas'}];
export function calculateBilling(rate:number,units:number,multiplier:number,discount:number,extras:Extra[]) {
 if (![rate,units,multiplier,discount,...extras.flatMap(e=>[e.rate,e.quantity])].every(Number.isFinite) || rate<0 || units<0 || multiplier<0 || discount<0 || discount>100 || extras.some(e=>e.rate<0||e.quantity<0)) throw new Error('Valores inválidos');
 const round=(v:number)=>Math.round((v+Number.EPSILON)*100)/100;
 const base=round(rate*units), adjusted=round(base*multiplier*(1-discount/100));
 const extrasTotal=round(extras.reduce((s,e)=>s+round(e.rate*e.quantity),0));
 return {base,adjusted,extrasTotal,total:round(adjusted+extrasTotal)};
}
export function calculateAutomaticSessionCharge(mode:'session'|'hour',sessionRate:number,hourlyRate:number,durationMinutes:number,multiplier:number,discount:number) {
 if (!Number.isFinite(durationMinutes)||durationMinutes<1||durationMinutes>1440) throw new Error('Duração inválida');
 return calculateBilling(mode==='session'?sessionRate:hourlyRate,mode==='session'?1:durationMinutes/60,multiplier,discount,[]);
}
