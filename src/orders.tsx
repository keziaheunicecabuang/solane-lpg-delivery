import {useState} from 'react'
import {money,orderState,orderTabs,products,stamp,steps,type Order,type Refund} from './data'
import {Badge,Btn,Card,Empty,Icon} from './ui'

export function Tabs({items,active,onChange,label}:{items:string[];active:string;onChange:(s:string)=>void;label:string}) {
  return <div className="flex flex-wrap gap-2" aria-label={label}>{items.map(t=><Btn key={t} variant={active===t?'primary':'outline'} aria-pressed={active===t} onClick={()=>onChange(t)}>{t}</Btn>)}</div>
}
export function PageTitle({title,desc,action}:{title:string;desc:string;action?:React.ReactNode}) {
  return <div className="mb-6 flex flex-wrap items-end justify-between gap-3"><div><h1 className="font-display text-[clamp(1.9rem,4vw,2.8rem)] leading-tight tracking-[-.055em] text-ink">{title}</h1><p className="mt-1 text-sm leading-relaxed text-muted sm:text-base">{desc}</p></div>{action}</div>
}
export default function Orders({orders,order,onOpen,tab,onTab,next,onCancel,onHelp,onReorder,onRate,onReceipt,onRefund,refunds,advanceRefund,onDelay}:{orders:Order[];order?:Order;onOpen:(id:string)=>void;tab:string;onTab:(t:string)=>void;next:(o:Order)=>void;onCancel:(o:Order)=>void;onHelp:()=>void;onReorder:(o:Order)=>void;onRate:(o:Order)=>void;onReceipt:(o:Order)=>void;onRefund:()=>void;refunds:Refund[];advanceRefund:(id:number)=>void;onDelay:(o:Order)=>void}) {
  const [logExpanded,setLogExpanded]=useState(true)
  const list=orders.filter(o=>tab==='All'||orderState(o.status)===tab)
  if(order){
    const cancelled=order.status<0
    const done=order.status===4
    return <>
      <Btn variant="quiet" className="mb-3 !pl-1" onClick={()=>onOpen('')}><Icon name="back" size={18}/> Back to orders</Btn>
      <PageTitle title={`Order #${order.id}`} desc={`Placed ${stamp(order.at)}`} action={<Badge tone={cancelled?'red':done?'green':'blue'}>{orderState(order.status)}</Badge>}/>
      {order.delay&&!done&&!cancelled&&<div role="status" className="mb-5 flex gap-3 rounded-2xl bg-[#fff0b8] p-4 text-sm text-[#654800]"><Icon name="info"/><div><strong>Delivery delayed</strong><p>Your rider is running behind. The estimated arrival has been updated.</p></div></div>}
      <div className="grid items-start gap-5 xl:grid-cols-[1.2fr_1fr]">
        <Card><h2 className="mb-2 font-display text-lg">Delivery tracking</h2>
          {cancelled?<div className="rounded-xl bg-[#ffebeb] p-4 text-sm text-[#a61f25]"><strong>Order cancelled</strong><p className="mt-1">{order.reason}</p></div>:<>
            <p className="mb-5 text-sm text-muted">{done?`Delivered ${stamp(order.times[4])}`:`ETA · ${stamp(order.at+(order.delay?150:90)*60000)}`}</p>
            <ol className="grid" aria-label="Tracking timeline">{steps.map((step,i)=><li key={step} aria-current={i===order.status?'step':undefined} className="relative flex min-h-[64px] gap-3"><div className={`z-10 grid size-8 shrink-0 place-items-center rounded-full border text-sm font-bold ${i<=order.status?'border-brand bg-brand text-white':'border-[#b6c9dd] bg-white text-muted'}`}>{i<order.status?<Icon name="check" size={16}/>:i+1}</div>{i<4&&<span className={`absolute top-8 bottom-0 left-[15px] w-0.5 ${i<order.status?'bg-brand':'bg-[#c6d8e8]'}`}/>}<div><p className={`font-bold ${i===order.status?'text-brand':'text-ink'}`}>{step}</p><p className="text-sm text-muted">{order.times[i]?stamp(order.times[i]):'Pending'}</p></div></li>)}</ol>
            {order.status>=2&&<div className="mb-4 rounded-xl bg-skywash p-3 text-sm"><strong>Rider: Mika Santos</strong><p>Solane delivery partner · unit SLN 228</p></div>}
            {!done&&<div className="flex flex-wrap gap-2"><Btn onClick={()=>next(order)}>Simulate next status</Btn><Btn variant="outline" onClick={()=>onDelay(order)} disabled={order.delay}>Simulate delay</Btn></div>}
          </>}
        </Card>
        <Card><h2 className="mb-4 font-display text-lg">Order summary</h2><div className="grid gap-3">{order.items.map(({index,qty})=><div key={index} className="flex justify-between gap-3 border-b border-[#e3ecf4] pb-3 text-sm"><span>{qty} × {products[index].name}</span><strong>{money(products[index].price*qty)}</strong></div>)}<div className="flex justify-between gap-3"><strong>Paid / due</strong><strong>{money(order.total)}</strong></div><p className="flex items-start gap-2 text-sm text-muted"><Icon name="pin" size={17}/>{order.address}</p><p className="flex items-start gap-2 text-sm text-muted"><Icon name="card" size={17}/>{order.payment}</p></div>
          <div className="mt-5 flex flex-wrap gap-2"><Btn variant="outline" onClick={()=>onReceipt(order)}>View Receipt</Btn><Btn variant="outline" onClick={()=>onReorder(order)}>Reorder</Btn>{done&&<Btn variant="outline" onClick={()=>onRate(order)}>{order.rating?`Rated ${order.rating}/5`:'Rate Order'}</Btn>}</div>
          {!cancelled&&!done&&<div className="mt-3">{order.status<3?<Btn variant="danger" onClick={()=>onCancel(order)}>Cancel Order</Btn>:<Btn onClick={onHelp}>Contact support</Btn>}</div>}
        </Card>
      </div>
      <Card className="mt-5"><div className="flex items-center justify-between gap-2"><h2 className="font-display text-lg">Order Activity Log</h2><Btn variant="quiet" aria-expanded={logExpanded} onClick={()=>setLogExpanded(!logExpanded)}>{logExpanded?'Hide':'Show'}</Btn></div>{logExpanded&&<ol className="mt-2 divide-y divide-[#e3ecf4]">{[...order.log].reverse().map((entry,i)=><li key={`${entry.at}-${i}`} className="flex flex-wrap justify-between gap-x-3 gap-y-1 py-3 text-sm"><strong>{entry.text}</strong><time className="text-muted" dateTime={new Date(entry.at).toISOString()}>{stamp(entry.at)}</time></li>)}</ol>}</Card>
    </>
  }
  return <><PageTitle title="My Orders" desc="Manage deliveries and view your order history."/><Tabs items={orderTabs} active={tab} onChange={onTab} label="Filter orders"/>
    <div className="mt-5 grid gap-3">{tab==='Returns & Refunds'?<>
      <Card className="flex flex-wrap items-center justify-between gap-3"><div><h2 className="font-display text-lg">Returns & Refunds</h2><p className="mt-1 text-sm text-muted">Request a return for a delivered order and track your refund.</p></div><Btn onClick={onRefund}>Request a return</Btn></Card>
      <h3 className="mt-2 font-display text-base">Transaction history</h3>
      {refunds.length?refunds.map(r=><Card key={r.id}><div className="flex flex-wrap items-center justify-between gap-2"><strong>Return #{r.id.toString().slice(-6)} · #{r.order}</strong><Badge tone={r.stage===3?'green':'blue'}>{['Requested','Reviewing','Approved','Refunded'][r.stage]}</Badge></div><p className="mt-2 text-sm text-muted">{r.reason} · {stamp(r.at)}</p><p className="mt-1 text-sm text-muted break-all">Photo: {r.photo}</p><ol className="my-4 flex flex-wrap gap-2">{['Requested','Reviewing','Approved','Refunded'].map((s,i)=><li key={s}><Badge tone={i<=r.stage?'green':'blue'}>{i+1}. {s}</Badge></li>)}</ol>{r.stage<3&&<Btn variant="outline" onClick={()=>advanceRefund(r.id)}>Simulate next update</Btn>}</Card>):<Empty title="No returns or refunds">Your return requests will appear here.</Empty>}
    </>:list.length?list.map((o,i)=><Card key={o.id} className="flex flex-wrap items-center justify-between gap-4"><div className="flex min-w-0 items-start gap-3"><span className="grid size-11 shrink-0 place-items-center rounded-2xl bg-skywash text-sm font-bold text-brand">{String(i+1).padStart(2,'0')}</span><div><h2 className="font-bold">Order #{o.id}</h2><p className="mt-1 text-sm text-muted">{o.items.map(({index,qty})=>`${qty} × ${products[index].name}`).join(', ')}</p><p className="mt-1 text-sm text-muted">{stamp(o.at)} · {money(o.total)}</p></div></div><div className="flex flex-wrap items-center gap-2"><Badge tone={o.status<0?'red':o.status===4?'green':'blue'}>{orderState(o.status)}</Badge><Btn variant="outline" onClick={()=>onOpen(o.id)}>View order <Icon name="chevron" size={17}/></Btn></div></Card>):<Empty title="No orders here yet">Orders in this category will appear here.</Empty>}</div>
  </>
}
