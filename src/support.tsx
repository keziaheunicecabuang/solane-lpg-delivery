import {useEffect,useRef,useState} from 'react'
import {stamp,uid,type Order} from './data'
import {Badge,Btn,Card,Dialog,Empty,Field,Icon,Select,inputStyle} from './ui'

const quick=['Where is my order?','How can I place order?','What payment methods are accepted?','I need help with my account']
type Message={id:number;text:string;file?:string;reply?:string;seen:boolean;at:number;agent:boolean}
type Ticket={id:number;category:string;order:string;description:string;attachment:string;status:number}
export default function Support({open,onClose,orders}:{open:boolean;onClose:()=>void;orders:Order[]}) {
  const [tab,setTab]=useState('Chat')
  const [agent,setAgent]=useState(false)
  const [online,setOnline]=useState(true)
  const [messages,setMessages]=useState<Message[]>([])
  const [text,setText]=useState('')
  const [file,setFile]=useState('')
  const [tickets,setTickets]=useState<Ticket[]>([])
  const [category,setCategory]=useState('Delivery')
  const [number,setNumber]=useState('')
  const [description,setDescription]=useState('')
  const [attachment,setAttachment]=useState('')
  const [error,setError]=useState('')
  const chatEnd=useRef<HTMLDivElement>(null)
  const timers=useRef<number[]>([])
  useEffect(()=>()=>timers.current.forEach(clearTimeout),[])
  useEffect(()=>{if(open&&tab==='Chat')chatEnd.current?.scrollIntoView({block:'nearest'})},[messages,open,tab])
  const latest=orders[0]
  const send=(message:string,filename='')=>{
    const clean=message.trim();if(!clean&&!filename)return
    const id=uid();setMessages(old=>[...old,{id,text:clean,file:filename,at:id,seen:false,agent}]);setText('');setFile('')
    const key=clean.toLowerCase()
    const reply=agent&&!online?'Live agents are offline. Submit a ticket and we’ll follow up here.':key.includes('where')||key.includes('track')?(latest?`The most recent order is #${latest.id}. Open My Orders to see its tracking timeline.`:'You don’t have any orders yet. You can place one from Home.'):key.includes('place')?'From Home, set a delivery address, select a product and add it to your cart. Review your payment method and place your order.':key.includes('payment')?'You can pay by Cash on Delivery, GCash, or card in this prototype.':key.includes('account')?'Visit Profile to edit your information, change your password, or manage your preferences.':filename?`We received the attachment name: ${filename}. Submit a ticket if you need a follow-up.`:'Thanks for your message. Try a quick question below, or submit a ticket and include your order number.'
    timers.current.push(window.setTimeout(()=>setMessages(old=>old.map(m=>m.id===id?{...m,seen:true}:m)),300))
    timers.current.push(window.setTimeout(()=>setMessages(old=>old.map(m=>m.id===id?{...m,reply}:m)),950))
  }
  if(!open)return null
  const active=messages.filter(m=>m.agent===agent)
  return <Dialog title="Solane Support" onClose={onClose} drawer>
    <div className="mb-4 flex flex-wrap gap-1 rounded-2xl bg-[#f0f7fd] p-1" aria-label="Support views">{['Chat','Conversation History','Submit a Ticket'].map(t=><Btn key={t} variant={t===tab?'primary':'quiet'} aria-pressed={tab===t} className="!px-3" onClick={()=>setTab(t)}>{t}</Btn>)}</div>
    {tab==='Chat'&&<div className="grid gap-4">
      <div className="flex flex-wrap gap-2">{['AI Assistant','Live Agent'].map((t,i)=><Btn key={t} variant={agent===Boolean(i)?'primary':'outline'} aria-pressed={agent===Boolean(i)} onClick={()=>setAgent(Boolean(i))}>{t}</Btn>)}</div>
      <div className="flex flex-wrap items-center gap-2"><Badge tone={agent&&!online?'yellow':'green'}>{agent?(online?'● Online':'○ Offline'):'● Available 24/7'}</Badge>{agent&&<Btn variant="quiet" onClick={()=>setOnline(!online)}>{online?'Simulate offline':'Simulate online'}</Btn>}</div>
      <div className="max-h-[40dvh] min-h-[130px] space-y-3 overflow-y-auto rounded-3xl bg-[#f4f9fd] p-4" role="log" aria-live="polite">
        <p className="w-fit rounded-2xl rounded-tl-sm bg-white p-3 text-sm shadow-sm">{agent?'Hi! How can the Solane team help you today?':'Hi! I’m your Solane assistant. Ask me about deliveries, payments, or your account.'}</p>
        {active.map(m=><div key={m.id} className="grid gap-2"><div className="justify-self-end text-right"><p className="max-w-[255px] rounded-2xl rounded-tr-sm bg-brand p-3 text-left text-sm break-words text-white">{m.text}{m.file&&<span className="block">Attachment: {m.file}</span>}</p><span className="text-xs font-semibold text-muted">{m.reply?'Seen':m.seen?'Delivered':'Sent'}</span></div>{m.reply?<p className="max-w-[285px] rounded-2xl rounded-tl-sm bg-white p-3 text-sm shadow-sm">{m.reply}</p>:<p className="text-sm italic text-muted">Typing…</p>}</div>)}
        <div ref={chatEnd}/>
      </div>
      <div className="flex flex-wrap gap-1.5">{quick.map(q=><Btn variant="outline" key={q} className="!px-3" onClick={()=>send(q)}>{q}</Btn>)}</div>
      {file&&<div className="flex items-center justify-between gap-2 text-sm"><span className="break-all">{file}</span><Btn variant="quiet" onClick={()=>setFile('')}>Remove</Btn></div>}
      <form className="flex items-center gap-2" onSubmit={e=>{e.preventDefault();send(text,file)}}>
        <label className="relative grid size-11 shrink-0 cursor-pointer place-items-center rounded-full bg-skywash text-brand focus-within:outline-2" aria-label="Attach image or file"><Icon name="clip"/><input type="file" className="absolute inset-0 h-full w-full cursor-pointer opacity-0" aria-label="Attach image or file" onChange={e=>{setFile(e.target.files?.[0]?.name||'');e.target.value=''}}/></label>
        <input className={`${inputStyle} min-w-0`} aria-label="Message" placeholder="Type a message" value={text} onChange={e=>setText(e.target.value)}/><Btn type="submit" className="size-11 shrink-0 !p-0" disabled={!text.trim()&&!file} aria-label="Send message"><Icon name="send" size={19}/></Btn>
      </form>
    </div>}
    {tab==='Conversation History'&&(messages.length?<div className="grid gap-3">{[...messages].reverse().map(m=><Card key={m.id}><Badge>{m.agent?'Live Agent':'AI Assistant'}</Badge><p className="mt-2 text-sm break-words">{m.text||m.file}</p>{m.reply&&<p className="mt-2 text-sm text-muted">{m.reply}</p>}<p className="mt-2 text-sm text-muted">{stamp(m.at)}</p></Card>)}</div>:<Empty icon="chat" title="No conversation history">Your conversations will appear here once you send a message.</Empty>)}
    {tab==='Submit a Ticket'&&<div className="grid gap-5">
      <form className="grid gap-3" onSubmit={e=>{e.preventDefault();if(description.trim().length<10){setError('Enter at least 10 characters describing the issue.');return}const normalized=number.trim().replace(/^#/,'').toUpperCase();if(normalized&&!orders.some(o=>o.id===normalized)){setError('Enter an order number from My Orders, or leave it blank.');return}setTickets(old=>[{id:1001+old.length,category,order:normalized,description,attachment,status:0},...old]);setDescription('');setNumber('');setAttachment('');setError('');e.currentTarget.reset()}}>
        <Select label="Category" value={category} onChange={setCategory} options={['Delivery','Payment','Account','Product','Other']}/>
        <Field label="Order number (optional)" value={number} onChange={e=>setNumber(e.target.value)} placeholder="SL-1042"/>
        <label className="text-sm font-semibold">Description<textarea className={`${inputStyle} mt-1.5 min-h-24`} value={description} onChange={e=>setDescription(e.target.value)}/></label>
        <label className="text-sm font-semibold">Attachment (optional)<input type="file" className="mt-2 block min-h-11 w-full text-sm" onChange={e=>setAttachment(e.target.files?.[0]?.name||'')}/></label>
        {error&&<p className="text-sm font-semibold text-[#ae2027]" role="alert">{error}</p>}<Btn type="submit">Submit ticket</Btn>
      </form>
      <h3 className="font-display">Your tickets</h3>
      {tickets.length===0?<p className="text-sm text-muted">No tickets submitted yet.</p>:tickets.map(t=><Card key={t.id}><div className="flex flex-wrap items-center justify-between gap-2"><strong>Ticket #SOL-{t.id}</strong><Badge tone={t.status===2?'yellow':'blue'}>{['Submitted','In Review','Escalated','Resolved'][t.status]}</Badge></div><p className="my-2 break-words text-sm">{t.category}{t.order?` · #${t.order}`:''} — {t.description}</p>{t.attachment&&<p className="text-sm text-muted break-all">{t.attachment}</p>}{t.status<3&&<div className="mt-2 flex flex-wrap gap-2"><Btn variant="outline" onClick={()=>setTickets(old=>old.map(x=>x.id===t.id?{...x,status:t.status===0?1:3}:x))}>Simulate update</Btn>{t.status<2&&<Btn variant="quiet" onClick={()=>setTickets(old=>old.map(x=>x.id===t.id?{...x,status:2}:x))}>Escalate</Btn>}</div>}</Card>)}
    </div>}
  </Dialog>
}
