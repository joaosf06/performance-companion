import { useState } from 'react';
import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogDescription } from '@/components/ui/dialog';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Textarea } from '@/components/ui/textarea';
import { localDate } from '@/lib/athleteManagement';
export type RegisterFormKind = 'atletas'|'sessoes'|'pagamentos'|'equipamentos';
export type FieldValues = Record<string,string>;
export function RegisterDialog({kind, athletes, initial, pending, close, save}: {
 kind:RegisterFormKind; athletes:{id:string;full_name:string}[]; initial?:FieldValues; pending:boolean;
 close:()=>void; save:(values:FieldValues)=>void;
}) {
 const [v,setV] = useState<FieldValues>({date:localDate(),paid_date:localDate(),status:'Pendente',quantity:'1',delivered:'false',...initial});
 const titles = {atletas:initial?.id?'Editar atleta':'Novo atleta',sessoes:'Pacote de sessões',pagamentos:'Registar pagamento',equipamentos:'Compra de equipamento'};
 const field = (key:string,label:string,type='text',required=false) => <div className="space-y-1.5"><Label htmlFor={'reg-'+key}>{label}</Label><Input id={'reg-'+key} type={type} required={required} value={v[key]||''} onChange={e=>setV({...v,[key]:e.target.value})} min={type==='number'?(key==='amount'?0:1):undefined} step={key==='amount'?'0.01':undefined}/></div>;
 const select = (key:string,label:string,options:{value:string;label:string}[]) => <div className="space-y-1.5"><Label htmlFor={'reg-'+key}>{label}</Label><select id={'reg-'+key} required value={v[key]||''} onChange={e=>setV({...v,[key]:e.target.value})} className="h-10 w-full rounded-md border bg-background px-3 text-sm"><option value="">Selecionar</option>{options.map(o=><option key={o.value} value={o.value}>{o.label}</option>)}</select></div>;
 return <Dialog open onOpenChange={open=>!open&&!pending&&close()}><DialogContent className="max-h-[90dvh] overflow-y-auto sm:max-w-xl"><DialogHeader><DialogTitle>{titles[kind]}</DialogTitle><DialogDescription>{kind==='atletas'?'Registo interno: não cria uma conta nem envia convites.':'Estes registos são privados do teu acompanhamento.'}</DialogDescription></DialogHeader><form onSubmit={e=>{e.preventDefault();save(v)}} className="space-y-4">
 {kind==='atletas'? <div className="grid gap-4 sm:grid-cols-2">{field('full_name','Nome completo','text',true)}{field('birth_date','Data de nascimento','date')}{field('phone','Telemóvel','tel')}{field('guardian_phone','Telemóvel do encarregado','tel')}{field('instagram','Instagram')}{field('position','Posição')}{field('age_group','Escalão')}{field('current_club','Clube atual')}</div>:<>
 {select('athlete_id','Atleta',athletes.map(a=>({value:a.id,label:a.full_name})))}
 <div className="grid gap-4 sm:grid-cols-2">
 {kind==='sessoes'?<>{field('title','Nome do pacote','text',true)}{field('purchased_sessions','Sessões adquiridas','number',true)}{field('date','Data de início','date',true)}</>:kind==='pagamentos'?<>{field('description','Descrição','text',true)}{field('amount','Valor (€)','number',true)}{field('date','Data de vencimento','date',true)}{select('status','Estado',[{value:'Pendente',label:'Pendente'},{value:'Pago',label:'Pago'}])}{v.status==='Pago'&&field('paid_date','Data de pagamento','date',true)}</>:<>{field('item','Equipamento','text',true)}{field('size','Tamanho')}{field('quantity','Quantidade','number',true)}{field('amount','Valor total (€)','number',true)}{field('date','Data de compra','date',true)}{select('delivered','Entrega',[{value:'false',label:'Por entregar'},{value:'true',label:'Entregue'}])}</>}
 </div><div className="space-y-1.5"><Label htmlFor="reg-notes">Observações</Label><Textarea id="reg-notes" value={v.notes||''} onChange={e=>setV({...v,notes:e.target.value})}/></div></>}
 <div className="flex justify-end gap-2"><Button type="button" variant="outline" disabled={pending} onClick={close}>Cancelar</Button><Button disabled={pending}>{pending?'A guardar…':'Guardar'}</Button></div></form></DialogContent></Dialog>;
}
