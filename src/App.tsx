import {useCallback,useEffect,useState} from 'react'
import Auth,{type AuthPage} from './auth'
import {demo,money,products,stamp,starterNotices,starterOrders,steps,uid,type Address,type Notice,type Order,type Person,type Refund} from './data'
import Orders,{PageTitle,Tabs} from './orders'
import Support from './support'
import {Badge,Btn,Card,Dialog,Empty,Field,Icon,LinkButton,Logo,Select,Switch,inputStyle} from './ui'

const navigation=[['Profile','user'],['Home','home'],['Notifications','bell'],['My Orders','box'],['Points','gift'],['About','info'],['Help & Support','help']] as const
type Page=typeof navigation[number][0]
type Modal={kind:string;index?:number;id?:string;title?:string}
const showrooms=['Ecopower Ventures Corp. - Verdant','Solane Center - Alabang','Solane Center - Parañaque','Solane Center - Bay Area (unavailable)']
const payments=['Cash on Delivery','GCash','Credit / Debit Card']
const faqs=[['How do I place an order?','Set your delivery address, choose a product, and place your order from the cart.'],['Can I cancel my order?','You can cancel in My Orders before it goes Out for Delivery. After dispatch, contact support.'],['Where does Solane deliver?','This prototype shows delivery in Las Piñas, Muntinlupa, Parañaque, and nearby service areas.'],['How do I earn points?','Complete account actions, pay cashless, rate a delivered order, or keep a daily check-in streak.']]
const addrText=(a:Address)=>`${a.street}, ${a.city}${a.pin?' · pin set':''}`
const dateKey=(d:Date)=>`${d.getFullYear()}-${d.getMonth()+1}-${d.getDate()}`
const newAddress={id:0,label:'Home',street:'',city:'',pin:''}

function ProductArt({index}:{index:number}) {
  const p=products[index]
  return <div className={`relative grid h-[135px] place-items-center overflow-hidden rounded-[19px] text-brand ${['bg-[#e1f2ff]','bg-[#e7edff]','bg-[#dceffd]','bg-[#fff0c9]'][index%4]}`}>
    <span className="absolute size-[105px] rounded-full border border-white/85 bg-white/35"/>
    {p.kind==='cylinder'?<svg viewBox="0 0 84 112" className={`z-10 drop-shadow-[4px_7px_3px_#173f702e] ${index===3?'h-[78px]':index===2?'h-[113px]':'h-[100px]'}`} aria-hidden="true"><path fill={index===3?'#206eb7':'#1754a1'} d="M18 20h48v14a15 15 0 0 1 10 14v47a11 11 0 0 1-11 11H19A11 11 0 0 1 8 95V48a15 15 0 0 1 10-14Z"/><path fill="none" stroke="#164982" strokeWidth="5" d="M22 27V12q0-6 7-6h26q7 0 7 6v15M19 103v5h46v-5"/><path fill="none" stroke="#78b4eb" strokeOpacity=".7" strokeWidth="2" d="M26 8h31M14 95V53q0-10 10-15"/><path fill="#fff6e5" d="M43 45c0 5 6 7 6 12a7 7 0 0 1-14 0c0-2 1-5 3-6 0 2 1 2 2 3 2-3 3-6 3-9Z"/><text x="42" y="77" fill="white" textAnchor="middle" fontSize="13" fontWeight="800">Solane</text><text x="42" y="90" fill="white" textAnchor="middle" fontSize="8" fontWeight="700">{p.size}</text></svg>:<span className="relative grid size-[72px] place-items-center rounded-3xl bg-brand text-white shadow-lg"><Icon name={p.kind} size={38}/></span>}
    <span className="absolute top-2 left-2"><Badge tone={index===3?'yellow':'blue'}>{index<4?'LPG':'Accessory'}</Badge></span>
  </div>
}

export default function App() {
  const [auth,setAuth]=useState<AuthPage>('landing')
  const [person,setPerson]=useState<Person|null>(null)
  const [member,setMember]=useState<Person|null>(null)
  const [page,setPage]=useState<Page>('Home')
  const [menu,setMenu]=useState(false)
  const [support,setSupport]=useState(false)
  const [modal,setModal]=useState<Modal|null>(null)
  const [toast,setToast]=useState('')
  const [orders,setOrders]=useState(starterOrders)
  const [notices,setNotices]=useState(starterNotices)
  const [noticeTab,setNoticeTab]=useState('All')
  const [orderTab,setOrderTab]=useState('All')
  const [openOrder,setOpenOrder]=useState('')
  const [refunds,setRefunds]=useState<Refund[]>([])
  const [addresses,setAddresses]=useState<Address[]>([])
  const [addressId,setAddressId]=useState(0)
  const [addressDraft,setAddressDraft]=useState<Address>(newAddress)
  const [addressMode,setAddressMode]=useState('Manual entry')
  const [showroom,setShowroom]=useState(showrooms[0])
  const [showroomDraft,setShowroomDraft]=useState(showrooms[0])
  const [payment,setPayment]=useState(payments[0])
  const [search,setSearch]=useState('')
  const [cart,setCart]=useState<{index:number;qty:number}[]>([])
  const [qty,setQty]=useState(1)
  const [redeem,setRedeem]=useState(false)
  const [balance,setBalance]=useState(66)
  const [checkIns,setCheckIns]=useState<string[]>([])
  const [vouchers,setVouchers]=useState<{id:number;used:boolean}[]>([])
  const [useVoucher,setUseVoucher]=useState(false)
  const [earned,setEarned]=useState<string[]>([])
  const [history,setHistory]=useState<{label:string;at:number;value:number}[]>([{label:'Sign-up reward',at:Date.now(),value:30},{label:'Starting demo credit',at:Date.now(),value:36}])
  const [prefs,setPrefs]=useState<Record<string,boolean>>({'Order updates':true,'Promotions':true,'Product announcements':false,'Analytics sharing':false,'Personalized offers':true})
  const [draft,setDraft]=useState(demo)
  const [formError,setFormError]=useState('')
  const [reason,setReason]=useState('')
  const [attachment,setAttachment]=useState('')
  const [refOrder,setRefOrder]=useState('')
  const [rating,setRating]=useState(0)
  const [security,setSecurity]=useState({current:'',next:'',confirm:''})
  const [fault,setFault]=useState('None')
  const [clock,setClock]=useState(Date.now)
  const [dayOffset,setDayOffset]=useState(0)
  useEffect(()=>{const t=window.setInterval(()=>setClock(Date.now()),30000);return()=>clearInterval(t)},[])
  useEffect(()=>{if(!toast)return;const t=window.setTimeout(()=>setToast(''),3300);return()=>clearTimeout(t)},[toast])

  const goAuth=useCallback((p:AuthPage)=>{setAuth(p);window.scrollTo(0,0)},[])
  const go=(p:Page)=>{setPage(p);setMenu(false);if(p==='My Orders'){setOpenOrder('');setOrderTab('All')}window.scrollTo(0,0)}
  const goOrder=(id:string)=>{go('My Orders');setOpenOrder(id)}
  const open=(m:Modal)=>{setFormError('');setModal(m)}
  const close=()=>{setFormError('');setModal(null)}
  const help=()=>setSupport(true)
  const legal=(title:string)=>open({kind:'legal',title})
  const logout=()=>{setMember(null);setCart([]);setSupport(false);close();goAuth('landing');setToast('You’ve been logged out.')}
  const login=(p:Person)=>{setMember(p);setAuth('login');go('Home');setToast(`Welcome, ${p.first}!`)}
  const unread=notices.filter(n=>!n.read).length
  const address=addresses.find(a=>a.id===addressId)
  const activeOrder=orders.some(o=>o.status>=0&&o.status<4)
  const available=activeOrder?0:balance
  const voucher=vouchers.find(v=>!v.used)
  const count=cart.reduce((s,i)=>s+i.qty,0)
  const subtotal=cart.reduce((s,i)=>s+products[i.index].price*i.qty,0)
  const pointsDiscount=redeem?Math.min(available,subtotal):0
  const voucherDiscount=useVoucher&&voucher?Math.min(100,subtotal-pointsDiscount):0
  const total=subtotal-pointsDiscount-voucherDiscount
  const streakToday=new Date(clock);streakToday.setDate(streakToday.getDate()+dayOffset)
  const today=dateKey(streakToday)
  const yesterday=new Date(streakToday);yesterday.setDate(yesterday.getDate()-1)
  const checked=checkIns.includes(today)
  let streak=0
  const streakDate=checked?new Date(streakToday):new Date(yesterday)
  while(checkIns.includes(dateKey(streakDate))){streak++;streakDate.setDate(streakDate.getDate()-1)}
  const streakDay=streak===0?0:((streak-1)%7)+1
  const modalOrder=orders.find(o=>o.id===modal?.id)
  const notice=(title:string,message:string,order:string)=>setNotices(old=>[{id:uid()+Math.random(),title,message,kind:'Orders',read:false,at:uid(),order},...old])
  const patchOrder=(o:Order)=>setOrders(old=>old.map(x=>x.id===o.id?o:x))
  const award=(label:string,value:number)=>{if(earned.includes(label))return;setEarned(old=>[...old,label]);setBalance(old=>old+value);setHistory(old=>[{label,value,at:uid()},...old])}
  const addCart=(index:number,amount:number)=>setCart(old=>old.some(i=>i.index===index)?old.map(i=>i.index===index?{...i,qty:i.qty+amount}:i):[...old,{index,qty:amount}])
  const checkOut=()=>{
    if(!address||!cart.length){setFormError('Set a valid delivery address and add a product first.');return}
    if(fault!=='None'){setFormError(fault==='Network error'?'Network error. Your cart was saved; try again.':fault==='Address error'?'We couldn’t validate this address. Edit the address or try again.':'Order failed. No payment was taken. Try again.');setFault('None');return}
    const at=uid()
    const id=`SL-${Math.max(1043,...orders.map(o=>Number(o.id.split('-')[1])))+1}`
    const o:Order={id,items:cart,status:0,at,total,address:addrText(address),payment,log:[{at,text:'Placed'}],times:[at]}
    setOrders(old=>[o,...old]);notice('Order Confirmed',`Order #${id} was placed with ${showroom}.`,id)
    if(payment!==payments[0]){notice('Payment Received',`We received your ${payment} payment for #${id}.`,id);award('Cashless payment',25)}
    if(pointsDiscount){setBalance(v=>v-pointsDiscount);setHistory(old=>[{at,label:`Redeemed on #${id}`,value:-pointsDiscount},...old])}
    if(voucher&&voucherDiscount)setVouchers(old=>old.map(v=>v.id===voucher.id?{...v,used:true}:v))
    setCart([]);setRedeem(false);setUseVoucher(false);close();goOrder(id);setToast(`Order #${id} confirmed!`)
  }
  const nextOrder=(o:Order)=>{
    if(o.status<0||o.status>=4)return
    const status=o.status+1,at=uid()
    patchOrder({...o,status,times:[...o.times,at],log:[...o.log,{text:steps[status],at}]})
    notice(steps[status],`Order #${o.id} is ${steps[status].toLowerCase()}.`,o.id);setToast(`Tracking updated: ${steps[status]}.`)
  }
  const delay=(o:Order)=>{const at=uid();patchOrder({...o,delay:true,log:[...o.log,{text:'Delivery delayed; ETA updated',at}]});notice('Delivery Delayed',`The estimated arrival for #${o.id} has changed.`,o.id);setToast('Delivery delay recorded.')}
  const cancel=(o:Order)=>{
    if(o.status<0||o.status>=3||!reason.trim())return
    const at=uid()
    patchOrder({...o,status:-1,reason,log:[...o.log,{text:`Order cancelled: ${reason}`,at}]})
    notice('Order Cancelled',`Your cancellation for #${o.id} was recorded.`,o.id);setOrderTab('Cancelled');setToast(`Order #${o.id} cancelled.`);open({kind:'cancelled',id:o.id})
  }
  const editAddress=(a:Address=newAddress)=>{setAddressDraft(a);setAddressMode(a.pin?'Map pin':'Manual entry');open({kind:'editAddress'})}
  const saveAddress=()=>{
    if(!addressDraft.label.trim()||addressDraft.street.trim().length<5||addressDraft.city.trim().length<2){setFormError('Enter a label, complete street address, and city.');return}
    if(addressMode==='Map pin'&&!addressDraft.pin){setFormError('Select a pin location on the map before saving.');return}
    const id=addressDraft.id||uid(), value={...addressDraft,id}
    setAddresses(old=>old.some(a=>a.id===id)?old.map(a=>a.id===id?value:a):[...old,value]);setAddressId(id);open({kind:'addresses'});setToast('Delivery address saved.')
  }
  const claimDay=()=>{
    const actual=Date.now(), date=new Date(actual);date.setDate(date.getDate()+dayOffset);const key=dateKey(date);if(checkIns.includes(key))return
    setClock(actual);setCheckIns(old=>[...old,key])
    if(streakDay===6){setVouchers(old=>[...old,{id:uid(),used:false}]);setToast('Day 7 complete! You earned a ₱100 delivery voucher.')}
    else setToast(`Checked in for day ${streakDay===7?1:streakDay+1}.`)
  }
  const toggle=(key:string)=>setPrefs(old=>({...old,[key]:!old[key]}))
  const profileRows=[['pin','My Addresses','Add, edit, or choose your delivery address.','addresses'],['card','Payment Methods','Set your preferred way to pay.','payment'],['shield','Password & Security','Update your account password.','security'],['bell','Notifications','Manage which updates you receive.','preferences'],['info','Privacy Settings','Control personalization and data sharing.','privacy'],['user','Switch Account','Return to login to use another account.','switch'],['logout','Log Out','End this prototype session.','logout']]
  const displayedNotices=notices.filter(n=>noticeTab==='All'||(noticeTab==='Unread'?!n.read:n.kind===noticeTab))
  const showAddresses=()=>open({kind:'addresses'})
  const popular=products.map((p,index)=>({...p,index})).filter(p=>`${p.name} ${p.detail}`.toLowerCase().includes(search.trim().toLowerCase()))

  return <>
    {!member?<Auth page={auth} go={goAuth} person={person} setPerson={setPerson} onLogin={login} onHelp={help} onLegal={legal} notify={setToast}/>:<div className="min-h-dvh bg-[#edf7ff]">
      <aside className={`fixed inset-y-0 left-0 z-30 w-[246px] flex-col border-r border-[#d9e8f4] bg-white px-4 py-6 lg:flex ${menu?'flex':'hidden'}`} id="app-sidebar">
        <div className="mb-7 flex items-center justify-between gap-1 px-2"><button className="flex min-h-11 items-center rounded-xl" aria-label="Solane Home" onClick={()=>go('Home')}><Logo/></button><Btn className="size-11 !p-0 lg:hidden" variant="quiet" aria-label="Close menu" onClick={()=>setMenu(false)}><Icon name="close"/></Btn></div>
        <p className="mb-2 px-3 text-xs font-extrabold uppercase tracking-[.17em] text-muted">My workspace</p>
        <nav aria-label="Main navigation" className="grid gap-1">{navigation.map(([label,icon])=><button key={label} aria-current={page===label?'page':undefined} onClick={()=>go(label)} className={`flex min-h-12 items-center gap-3 rounded-2xl px-3 text-left text-sm font-bold transition-colors ${page===label?'bg-brand text-white':'text-ink hover:bg-skywash'}`}><Icon name={icon} size={19}/><span className="grow">{label}</span>{label==='Notifications'&&unread>0&&<Badge tone="yellow">{unread}</Badge>}</button>)}</nav>
        <div className="mt-auto pt-5"><button onClick={()=>go('Profile')} className="flex min-h-12 w-full items-center gap-3 rounded-2xl bg-[#eff7fe] px-3 py-2 text-left hover:bg-skywash"><span className="grid size-9 shrink-0 place-items-center rounded-full bg-brand text-sm font-bold text-white">{member.first[0]}{member.last[0]}</span><span className="min-w-0"><strong className="block truncate text-sm">{member.first} {member.last}</strong><span className="text-xs font-semibold text-muted">Solane member</span></span></button></div>
      </aside>
      {menu&&<button className="fixed inset-0 z-20 bg-[#102b526b] lg:hidden" aria-label="Close navigation" onClick={()=>setMenu(false)}/>}
      <div className="lg:ml-[246px]">
        <header className="border-b border-[#d9e8f4] bg-white"><div className="mx-auto flex min-h-[76px] max-w-[1360px] items-center justify-between gap-2 px-4 sm:px-8 xl:px-11"><div className="flex items-center gap-2"><Btn className="size-11 !p-0 lg:hidden" variant="quiet" aria-label="Open navigation" aria-expanded={menu} aria-controls="app-sidebar" onClick={()=>setMenu(!menu)}><Icon name="menu"/></Btn><button className="flex min-h-11 items-center rounded-lg lg:hidden" onClick={()=>go('Home')} aria-label="Solane Home"><Logo/></button><div className="hidden items-center gap-2 text-sm font-bold text-brand lg:flex"><Icon name="home" size={17}/> Solane Delivery <Icon name="chevron" size={14}/><span className="text-muted">{page}</span></div></div><Btn variant="outline" onClick={()=>open({kind:'cart'})} aria-label={`Open cart, ${count} items`} className="!px-3 sm:!px-5"><Icon name="cart" size={19}/><span className="hidden sm:inline">My Cart</span><Badge>{count}</Badge></Btn></div></header>
        <main className="mx-auto max-w-[1360px] px-4 pt-6 pb-28 sm:px-8 sm:pt-8 xl:px-11">
          {page==='Home'&&<>
            <section className="relative isolate mb-5 overflow-hidden rounded-[26px] bg-brand px-6 py-7 text-white sm:px-8 sm:py-9">
              <svg viewBox="0 0 300 200" aria-hidden="true" className="absolute right-0 bottom-0 -z-10 hidden h-full w-[36%] sm:block" preserveAspectRatio="xMaxYMax slice"><circle cx="266" cy="171" r="130" fill="#2865b8"/><circle cx="266" cy="171" r="101" fill="none" stroke="#88c6f8" strokeWidth="1.5"/><circle cx="266" cy="171" r="74" fill="none" stroke="#88c6f8" strokeWidth="1.5"/><path d="M246 38v35m-18-17h36M170 94v22m-11-11h22" stroke="#FFD54F" strokeWidth="4" strokeLinecap="round"/></svg>
              <p className="mb-2 text-xs font-extrabold uppercase tracking-[.18em] text-[#d6edff]">YOUR SOLANE HOME</p><h1 className="font-display text-[clamp(1.9rem,4vw,3.2rem)] leading-tight tracking-[-.06em]">Welcome, {member.first}!</h1><p className="mt-2 text-sm text-[#e3f2fd] sm:text-base">Order LPG and accessories from your local showroom.</p>
            </section>
            {!address&&<div className="mb-5 flex flex-wrap items-center justify-between gap-2 rounded-[20px] border border-[#ead590] bg-[#fff4cd] px-4 py-3 text-[#5d4400]"><div className="flex items-center gap-3"><Icon name="pin"/><div><strong className="text-sm">Set your delivery address to order</strong><p className="text-sm">Checkout stays disabled until an address is saved.</p></div></div><Btn variant="yellow" onClick={showAddresses}>My Addresses <Icon name="arrow" size={17}/></Btn></div>}
            <Card className="mb-6 flex flex-wrap items-center justify-between gap-3"><div className="flex items-center gap-3"><span className="grid size-11 shrink-0 place-items-center rounded-2xl bg-skywash text-brand"><Icon name="pin"/></span><div><p className="text-xs font-extrabold uppercase tracking-[.13em] text-muted">Assigned showroom</p><h2 className="mt-1 font-bold">{showroom}</h2>{address&&<p className="mt-1 text-sm text-muted">Delivering to {address.label}: {addrText(address)}</p>}</div></div><div className="flex flex-wrap gap-1"><Btn variant="quiet" onClick={()=>open({kind:'showroomInfo'})}><Icon name="info" size={17}/> Info</Btn><Btn variant="outline" onClick={()=>{setShowroomDraft(showroom);open({kind:'showroom'})}}>Change showroom</Btn></div></Card>
            <div className="mb-4 flex flex-wrap items-end justify-between gap-3"><div><h2 className="font-display text-2xl tracking-[-.045em]">Shop LPG & accessories</h2><p className="mt-1 text-sm text-muted">{popular.length} {popular.length===1?'product':'products'}</p></div><div className="relative w-full sm:w-[285px]"><span className="absolute top-3.5 left-4 text-brand"><Icon name="search" size={19}/></span><input aria-label="Search products" className={`${inputStyle} pl-11`} placeholder="Search products" value={search} onChange={e=>setSearch(e.target.value)}/></div></div>
            {!popular.length?<Empty icon="search" title="No products found"><p>Try a different product name.</p><Btn variant="quiet" onClick={()=>setSearch('')}>Clear search</Btn></Empty>:<div className="grid gap-4 sm:grid-cols-2 xl:grid-cols-4">{popular.map(p=><Card key={p.name} className="flex flex-col !p-3.5"><ProductArt index={p.index}/><div className="flex grow flex-col px-1 pt-3"><h3 className="font-bold">{p.name}</h3><p className="mt-1 grow text-sm text-muted">{p.detail}</p><div className="mt-3 flex flex-wrap items-center justify-between gap-2"><strong className="text-lg text-brand">{money(p.price)}</strong><Btn variant="outline" className="!px-3" onClick={()=>{setQty(1);open({kind:'product',index:p.index})}}>View product <Icon name="chevron" size={15}/></Btn></div></div></Card>)}</div>}
          </>}
          {page==='Profile'&&<>
            <PageTitle title="My Profile" desc="Manage your Solane account and delivery preferences."/>
            <Card className="mb-5 flex flex-wrap items-center gap-4"><span className="grid size-16 shrink-0 place-items-center rounded-full bg-brand text-xl font-bold text-white">{member.first[0]}{member.last[0]}</span><div className="min-w-0 grow"><h2 className="font-display text-xl">{member.first} {member.last}</h2><p className="break-all text-sm text-muted">{member.email}</p><p className="mt-1 text-sm text-muted">Member since December 2026</p></div><Badge tone="green">Active</Badge></Card>
            <Card className="mb-5"><div className="flex flex-wrap items-center justify-between gap-2"><div><h2 className="font-display text-lg">Personal Info</h2><p className="mt-1 text-sm text-muted">+63 {member.mobile}{member.birthday?` · Birthday: ${member.birthday}`:''}{member.gender?` · ${member.gender}`:''}</p></div><Btn variant="outline" onClick={()=>{setDraft(member);open({kind:'personal'})}}>Edit personal info</Btn></div></Card>
            <Card className="!py-2"><div className="divide-y divide-[#e0ebf4]">{profileRows.map(([icon,title,desc,kind])=><button key={kind} className="flex min-h-[66px] w-full items-center gap-3 rounded-lg px-1 py-2 text-left hover:bg-[#f5faff]" onClick={()=>{if(kind==='security')setSecurity({current:'',next:'',confirm:''});open({kind})}}><span className="grid size-10 shrink-0 place-items-center rounded-xl bg-skywash text-brand"><Icon name={icon} size={19}/></span><span className="grow"><strong className={`block ${kind==='logout'?'text-[#ae2027]':''}`}>{title}</strong><span className="text-sm text-muted">{desc}</span></span><Icon name="chevron" size={17}/></button>)}</div></Card>
          </>}
          {page==='Notifications'&&<>
            <PageTitle title="Notifications" desc={`${unread} unread ${unread===1?'notification':'notifications'}`} action={<div className="flex flex-wrap gap-2"><Btn variant="outline" disabled={!unread} onClick={()=>{setNotices(old=>old.map(n=>({...n,read:true})));setToast('All notifications marked as read.')}}>Mark all as read</Btn><Btn variant="quiet" disabled={!notices.length} onClick={()=>open({kind:'clear'})}>Clear All</Btn></div>}/>
            <Tabs label="Filter notifications" items={['All','Unread','Orders','Promotions']} active={noticeTab} onChange={setNoticeTab}/>
            <div className="mt-5 grid gap-3">{displayedNotices.length?displayedNotices.map(n=><Card key={n.id} className="flex flex-wrap items-center justify-between gap-3"><div className="flex items-start gap-3"><span className="grid size-11 shrink-0 place-items-center rounded-2xl bg-skywash text-brand"><Icon name={n.kind==='Promotions'?'gift':'bell'}/></span><div><div className="flex flex-wrap items-center gap-2"><h2 className="font-bold">{n.title}</h2>{!n.read&&<Badge tone="yellow">Unread</Badge>}</div><p className="mt-1 text-sm text-muted">{n.message}</p><p className="mt-1 text-sm text-muted">{stamp(n.at)}</p></div></div><Btn variant="outline" onClick={()=>{setNotices(old=>old.map(x=>x.id===n.id?{...x,read:true}:x));if(n.order)goOrder(n.order);else go('Points')}}>{n.order?'View order':'View rewards'}</Btn></Card>):<Empty icon="bell" title="No notifications">You’re all caught up.</Empty>}</div>
          </>}
          {page==='My Orders'&&<Orders orders={orders} order={orders.find(o=>o.id===openOrder)} onOpen={id=>{setOpenOrder(id);window.scrollTo(0,0)}} tab={orderTab} onTab={setOrderTab} next={nextOrder} onDelay={delay} onCancel={o=>{setReason('Select a reason');open({kind:'cancel',id:o.id})}} onHelp={help} onReorder={o=>{o.items.forEach(i=>addCart(i.index,i.qty));open({kind:'cart'});setToast('Items added to your cart.')}} onRate={o=>{setRating(o.rating||0);open({kind:'rate',id:o.id})}} onReceipt={o=>open({kind:'receipt',id:o.id})} onRefund={()=>{setRefOrder('Select an order');setReason('');setAttachment('');open({kind:'refund'})}} refunds={refunds} advanceRefund={id=>{setRefunds(old=>old.map(r=>r.id===id?{...r,stage:Math.min(3,r.stage+1)}:r));setToast('Return status updated.')}}/>}
          {page==='Points'&&<>
            <PageTitle title="My Points" desc="Earn rewards for using Solane LPG Delivery."/>
            <div className="grid gap-4 sm:grid-cols-2"><Card className="!border-brand !bg-brand text-white"><p className="text-sm font-semibold text-skywash">Points balance</p><p className="mt-1 font-display text-4xl">{balance}</p><p className="mt-1 text-sm text-skywash">Total earned minus redemptions</p></Card><Card><p className="text-sm font-semibold text-muted">Available to redeem</p><p className="mt-1 font-display text-4xl text-brand">{available}</p><p className="mt-1 text-sm text-muted">{activeOrder?'Points are locked while an order is active.':'Use points at checkout. 1 point = ₱1 off.'}</p></Card></div>
            <div className="mt-5 grid items-start gap-5 xl:grid-cols-2">
              <Card><h2 className="font-display text-lg">Daily check-in</h2><p className="mt-1 text-sm text-muted">Check in for 7 days in a row to earn a ₱100 voucher. Missing a day resets the streak.</p><ol className="my-5 grid grid-cols-4 gap-2 sm:grid-cols-7">{[1,2,3,4,5,6,7].map(day=><li key={day} className={`grid min-h-[57px] place-items-center rounded-xl px-1 text-center text-xs font-extrabold ${day<=streakDay?'bg-brand text-white':day===7?'bg-sun text-ink':'bg-skywash text-brand'}`}>{day<=streakDay?<Icon name="check" size={17}/>:day===7?<Icon name="gift" size={17}/>:null}<span>Day {day}</span></li>)}</ol><Btn disabled={checked} onClick={claimDay}>{checked?'Checked in today':'Check in today'}</Btn><details className="mt-3"><summary className="min-h-11 py-3 text-sm font-semibold text-muted">Test the streak</summary><p className="mb-2 text-sm text-muted">Check-in date: {streakToday.toLocaleDateString('en-PH')}</p><div className="flex flex-wrap gap-2"><Btn variant="outline" onClick={()=>setDayOffset(d=>d+1)}>Advance one day</Btn><Btn variant="outline" onClick={()=>setDayOffset(d=>d+2)}>Skip a day</Btn></div></details></Card>
              <Card><h2 className="font-display text-lg">App Actions</h2><ul className="mt-2 divide-y divide-[#e3edf5]">{[['Sign up',30,true],['Birthday',18,!!member.birthday],['Gender',18,!!member.gender],['Cashless payment',25,earned.includes('Cashless payment')],['Rate Order',10,earned.includes('Rate Order')]].map(([name,points,done])=><li key={String(name)} className="flex min-h-11 items-center justify-between gap-2 text-sm"><span className="flex items-center gap-2"><span className={`grid size-5 place-items-center rounded-md border ${done?'border-brand bg-brand text-white':'border-[#90a6bf]'}`}>{done&&<Icon name="check" size={14}/>}</span>{name}{done&&<span className="sr-only"> completed</span>}</span><Badge>+{points}</Badge></li>)}</ul><p className="mt-2 text-sm text-muted">Your starting balance includes 66 sample points.</p></Card>
              <div className="grid gap-3"><h2 className="font-display text-lg">My Vouchers</h2>{vouchers.length?vouchers.map(v=><Card key={v.id} className="flex items-center justify-between gap-2"><strong>₱100 streak reward</strong><Badge tone={v.used?'blue':'green'}>{v.used?'Redeemed':'Available'}</Badge></Card>):<Empty icon="gift" title="No vouchers yet">Complete the daily streak to earn one.</Empty>}</div>
              <Card><h2 className="font-display text-lg">Points history</h2><ul className="mt-3 divide-y divide-[#e3edf5]">{history.map((h,i)=><li className="flex justify-between gap-4 py-3 text-sm" key={`${h.at}-${i}`}><span>{h.label}<span className="block text-muted">{stamp(h.at)}</span></span><strong>{h.value>0?'+':''}{h.value}</strong></li>)}</ul></Card>
            </div>
          </>}
          {page==='About'&&<>
            <PageTitle title="About Solane" desc="Learn about Solane LPG and where we deliver."/>
            <div className="grid gap-5 lg:grid-cols-2"><Card><Logo/><p className="mt-4 text-muted">Solane delivers LPG cylinders and accessories for households and businesses in the Philippines.</p><h2 className="mt-5 font-display text-lg">Service areas</h2><p className="mt-2 text-sm text-muted">Las Piñas, Muntinlupa, Parañaque, and nearby areas covered by participating showrooms.</p><div className="mt-4 flex flex-wrap gap-2"><Btn onClick={help}>Contact support</Btn><Btn variant="outline" onClick={()=>legal('Terms of Service')}>Terms</Btn><Btn variant="outline" onClick={()=>legal('Privacy Policy')}>Privacy</Btn></div></Card><Card><h2 className="mb-3 font-display text-lg">Frequently asked questions</h2><div className="divide-y divide-[#e3edf5]">{faqs.map(([q,a])=><details key={q}><summary className="min-h-11 py-3 text-sm font-bold">{q}</summary><p className="pb-3 text-sm text-muted">{a}</p></details>)}</div></Card></div>
          </>}
          {page==='Help & Support'&&<>
            <PageTitle title="Help & Support" desc="Get help with an order, payment, or your Solane account."/>
            <div className="grid gap-5 sm:grid-cols-2"><Card><Icon name="chat" size={30}/><h2 className="mt-3 font-display text-lg">Chat with Solane</h2><p className="my-3 text-sm text-muted">Ask the AI Assistant 24/7 or switch to a simulated live agent.</p><Btn onClick={help}>Open support chat</Btn></Card><Card><Icon name="help" size={30}/><h2 className="mt-3 font-display text-lg">Find an answer</h2><p className="my-3 text-sm text-muted">Browse common questions about ordering, service areas, and points.</p><Btn variant="outline" onClick={()=>go('About')}>Browse FAQs</Btn></Card></div>
          </>}
        </main>
      </div>
    </div>}
    <button type="button" aria-label="Open Solane support chat" aria-haspopup="dialog" onClick={help} className="fixed right-4 bottom-4 z-30 grid size-[58px] place-items-center rounded-full border-[3px] border-white bg-brand text-white shadow-[0_8px_24px_#10386c52] transition-transform hover:scale-105 sm:right-7 sm:bottom-6"><Icon name="chat" size={26}/><span className="absolute top-0 right-0 size-3.5 rounded-full border-2 border-white bg-sun"/></button>
    <Support open={support} onClose={()=>setSupport(false)} orders={member?orders:[]}/>
    {modal&&(()=>{
      const titles:Record<string,string>={cart:'My Cart',product:products[modal.index??0].name,showroomInfo:'Showroom information',showroom:'Change showroom',addresses:'My Addresses',editAddress:addressDraft.id?'Edit address':'Add address',deleteAddress:'Delete address?',payment:'Payment Methods',personal:'Edit personal info',security:'Password & Security',preferences:'Notification settings',privacy:'Privacy Settings',switch:'Switch account?',logout:'Log out?',clear:'Clear all notifications?',cancel:'Cancel order?',cancelled:'Order cancelled',refund:'Request a return',rate:'Rate your order',receipt:`Receipt · #${modal.id}`,legal:modal.title||'Solane policy'}
      const p=products[modal.index??0]
      return <Dialog key={modal.kind} title={titles[modal.kind]} onClose={close} drawer={modal.kind==='cart'}>
        {formError&&<div role="alert" className="mb-3 rounded-xl bg-[#ffebeb] p-3 text-sm font-semibold text-[#a61f25]">{formError}</div>}
        {modal.kind==='legal'&&<div className="grid gap-4 text-sm text-muted"><p>{modal.title==='Privacy Policy'?'This prototype keeps the data you enter in memory for the current browser session. It does not send personal details, files, or payment information to Solane.':'This is an interactive Solane LPG Delivery prototype. Orders, payments, account messages, rewards, and support interactions are simulated. No products will be delivered and you won’t be charged.'}</p><Btn onClick={close}>Done</Btn></div>}
        {modal.kind==='product'&&<div className="grid gap-4"><ProductArt index={modal.index??0}/><p className="text-sm text-muted">{p.detail}</p><strong className="text-2xl text-brand">{money(p.price)}</strong><div className="flex items-center justify-between gap-3"><span className="text-sm font-bold">Quantity</span><div className="flex items-center gap-3"><Btn variant="outline" aria-label="Decrease quantity" className="size-11 !p-0" onClick={()=>setQty(qty-1)} disabled={qty<=1}><Icon name="minus" size={17}/></Btn><output aria-live="polite" className="font-bold">{qty}</output><Btn variant="outline" aria-label="Increase quantity" className="size-11 !p-0" onClick={()=>setQty(qty+1)} disabled={qty>=99}><Icon name="plus" size={17}/></Btn></div></div><Btn onClick={()=>{addCart(modal.index??0,qty);open({kind:'cart'});setToast(`${p.name} added to cart.`)}}><Icon name="cart" size={18}/> Add to Cart · {money(p.price*qty)}</Btn></div>}
        {modal.kind==='cart'&&<div className="grid gap-4">
          {!count?<Empty icon="cart" title="Your cart is empty"><Btn variant="outline" onClick={()=>{close();go('Home')}}>Browse products</Btn></Empty>:<><ul className="divide-y divide-[#e0edf6]">{cart.map(i=><li className="flex flex-wrap items-center justify-between gap-1 py-3" key={i.index}><div><strong>{products[i.index].name}</strong><p className="text-sm text-muted">{i.qty} × {money(products[i.index].price)}</p></div><Btn variant="quiet" aria-label={`Remove ${products[i.index].name}`} onClick={()=>setCart(old=>old.filter(l=>l.index!==i.index))}>Remove</Btn></li>)}</ul>
            <div className={`rounded-2xl p-3 ${address?'bg-skywash':'bg-[#fff0b8]'}`}><strong className="text-sm">Delivery address</strong><p className="mt-1 text-sm">{address?addrText(address):'Set a delivery address before placing your order.'}</p><LinkButton className="text-sm" onClick={showAddresses}>{address?'Change address':'My Addresses'}</LinkButton></div>
            <Select label="Payment method" value={payment} onChange={setPayment} options={payments}/>
            <Switch label={`Redeem points (${available} available)`} value={redeem&&available>0} onChange={()=>{if(available)setRedeem(!redeem);else setToast('Points are unavailable while an order is active.')}}/>
            {voucher&&<Switch label="Use ₱100 streak voucher" value={useVoucher} onChange={()=>setUseVoucher(!useVoucher)}/>}
            <div className="grid gap-1 border-t border-[#deebf5] pt-3 text-sm"><span className="flex justify-between">Subtotal <strong>{money(subtotal)}</strong></span>{pointsDiscount>0&&<span className="flex justify-between">Points discount <strong>−{money(pointsDiscount)}</strong></span>}{voucherDiscount>0&&<span className="flex justify-between">Voucher discount <strong>−{money(voucherDiscount)}</strong></span>}<span className="flex justify-between text-base font-bold">Total <strong>{money(total)}</strong></span></div>
            <Btn onClick={checkOut} disabled={!address}>{formError?'Try again':'Place Order'}</Btn>
            <details className="rounded-xl border border-[#deebf5] px-3"><summary className="min-h-11 py-3 text-sm font-semibold">Checkout error simulation</summary><div className="pb-3"><Select label="Next attempt" value={fault} onChange={setFault} options={['None','Failed order','Network error','Address error']}/></div></details>
          </>}
        </div>}
        {modal.kind==='showroomInfo'&&<div className="grid gap-3"><Badge tone="green">Accepting orders</Badge><h3 className="font-bold">{showroom}</h3><p className="text-sm text-muted">Open daily, 8:00 AM–6:00 PM. Delivery hours may vary with local availability.</p><Btn onClick={()=>{setShowroomDraft(showroom);open({kind:'showroom'})}}>Change showroom</Btn></div>}
        {modal.kind==='showroom'&&<form className="grid gap-4" onSubmit={e=>{e.preventDefault();if(showroomDraft.includes('unavailable')){setFormError('This showroom is unavailable. Choose Alabang, Parañaque, or Verdant instead.');return}setShowroom(showroomDraft);close();setToast('Showroom updated.')}}><Select label="Choose a showroom" value={showroomDraft} onChange={v=>{setShowroomDraft(v);setFormError('')}} options={showrooms}/><Btn type="submit">Save showroom</Btn></form>}
        {modal.kind==='addresses'&&<div className="grid gap-3">{addresses.length?addresses.map(a=><Card key={a.id} className="!p-4"><div className="flex items-center justify-between gap-2"><strong>{a.label}</strong>{addressId===a.id&&<Badge tone="green">Selected</Badge>}</div><p className="mt-1 text-sm text-muted">{addrText(a)}</p><div className="mt-2 flex flex-wrap gap-1">{addressId!==a.id&&<Btn variant="outline" onClick={()=>{setAddressId(a.id);setToast('Delivery address selected.')}}>Use address</Btn>}<Btn variant="quiet" onClick={()=>editAddress(a)}>Edit</Btn><Btn variant="quiet" onClick={()=>open({kind:'deleteAddress',id:String(a.id)})}>Delete</Btn></div></Card>):<Empty icon="pin" title="No delivery address">Add a delivery address to unlock checkout.</Empty>}<Btn onClick={()=>editAddress()}><Icon name="plus" size={18}/> Add address</Btn>{cart.length>0&&<Btn variant="outline" onClick={()=>open({kind:'cart'})}>Back to cart</Btn>}</div>}
        {modal.kind==='deleteAddress'&&<div className="grid gap-4"><p className="text-sm text-muted">Remove this address from your saved delivery locations?</p><div className="flex flex-wrap gap-2"><Btn variant="outline" onClick={showAddresses}>Keep address</Btn><Btn variant="danger" onClick={()=>{const remaining=addresses.filter(a=>String(a.id)!==modal.id);setAddresses(remaining);if(String(addressId)===modal.id)setAddressId(remaining[0]?.id||0);showAddresses();setToast('Address deleted.')}}>Delete address</Btn></div></div>}
        {modal.kind==='editAddress'&&<form className="grid gap-3" onSubmit={e=>{e.preventDefault();saveAddress()}}>
          <Tabs label="Address entry method" items={['Manual entry','Map pin']} active={addressMode} onChange={setAddressMode}/>
          {addressMode==='Map pin'&&<div className="rounded-xl border border-[#aec8dc] bg-[#def0e4] p-3" style={{backgroundImage:'linear-gradient(26deg,transparent 44%,white 45%,white 50%,transparent 51%),linear-gradient(110deg,transparent 43%,#f7fbfd 44%,#f7fbfd 49%,transparent 50%)'}}><p className="mb-2 text-sm font-bold">Choose a pin on the demo map</p><div className="grid min-h-28 grid-cols-3 items-center gap-1">{['North','Central','South'].map(site=><Btn key={site} variant={addressDraft.pin===site?'primary':'outline'} aria-pressed={addressDraft.pin===site} className="!px-1.5" onClick={()=>setAddressDraft({...addressDraft,pin:site})}><Icon name="pin" size={16}/>{site}</Btn>)}</div></div>}
          <Field label="Address label" value={addressDraft.label} onChange={e=>setAddressDraft({...addressDraft,label:e.target.value})} placeholder="Home or Work"/>
          <Field label="House / unit, street and barangay" value={addressDraft.street} onChange={e=>setAddressDraft({...addressDraft,street:e.target.value})} placeholder="12 Verdant St., Barangay Pamplona"/>
          <Field label="City" value={addressDraft.city} onChange={e=>setAddressDraft({...addressDraft,city:e.target.value})} placeholder="Las Piñas"/>
          <div className="flex flex-wrap gap-2"><Btn type="submit">Save address</Btn><Btn variant="outline" onClick={showAddresses}>Cancel</Btn></div>
        </form>}
        {modal.kind==='payment'&&<form className="grid gap-3" onSubmit={e=>{e.preventDefault();close();setToast('Payment preference saved.')}}><Select label="Preferred payment method" value={payment} onChange={setPayment} options={payments}/><p className="text-sm text-muted">Payment details are not collected in this prototype.</p><Btn type="submit">Save payment preference</Btn></form>}
        {modal.kind==='personal'&&member&&<form noValidate className="grid gap-3" onSubmit={e=>{e.preventDefault();if(!draft.first.trim()||!draft.last.trim()||!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(draft.email)||!/^9\d{9}$/.test(draft.mobile)||draft.birthday>new Date().toISOString().slice(0,10)){setFormError('Enter a first name, surname, valid email, 10-digit mobile number starting with 9, and a valid birthday.');return}setMember(draft);setPerson(draft);if(draft.birthday)award('Birthday',18);if(draft.gender)award('Gender',18);close();setToast('Personal information saved.')}}><div className="grid gap-3 sm:grid-cols-2">{(['first','last','email','mobile','birthday'] as const).map((k,i)=><Field key={k} label={['First name','Surname','Email','Mobile (+63)','Birthday'][i]} type={k==='birthday'?'date':k==='email'?'email':'text'} value={draft[k]} onChange={e=>setDraft({...draft,[k]:e.target.value})}/>)}<Select label="Gender" value={draft.gender||'Not specified'} onChange={v=>setDraft({...draft,gender:v==='Not specified'?'':v})} options={['Not specified','Woman','Man','Non-binary','Prefer not to say']}/></div><div className="flex flex-wrap gap-2"><Btn type="submit">Save</Btn><Btn variant="outline" onClick={close}>Cancel</Btn></div></form>}
        {modal.kind==='security'&&member&&<form className="grid gap-3" onSubmit={e=>{e.preventDefault();if(security.current!==member.password){setFormError('Your current password is incorrect.');return}if(security.next.length<8||!/[a-z]/i.test(security.next)||!/\d/.test(security.next)||security.next!==security.confirm){setFormError('Use at least 8 characters with a letter and number, and confirm the same password.');return}const updated={...member,password:security.next};setMember(updated);setPerson(updated);close();setToast('Password updated.')}}>{(['current','next','confirm'] as const).map((k,i)=><Field key={k} label={['Current password','New password','Confirm new password'][i]} value={security[k]} onChange={e=>setSecurity({...security,[k]:e.target.value})} password/>)}<Btn type="submit">Save password</Btn></form>}
        {(modal.kind==='preferences'||modal.kind==='privacy')&&<div className="grid gap-2">{(modal.kind==='preferences'?['Order updates','Promotions','Product announcements']:['Analytics sharing','Personalized offers']).map(k=><Switch key={k} label={k} value={prefs[k]} onChange={()=>toggle(k)}/>)}{modal.kind==='privacy'&&<LinkButton onClick={()=>legal('Privacy Policy')}>View Privacy Policy</LinkButton>}<Btn onClick={()=>{close();setToast('Preferences saved for this session.')}}>Done</Btn></div>}
        {(modal.kind==='logout'||modal.kind==='switch')&&<div className="grid gap-4"><p className="text-sm text-muted">{modal.kind==='logout'?'You’ll return to the Solane welcome screen.':'You’ll return to login to continue with a different account.'}</p><div className="flex flex-wrap gap-2"><Btn variant="outline" onClick={close}>Stay signed in</Btn><Btn variant="danger" onClick={()=>{logout();if(modal.kind==='switch')goAuth('login')}}>{modal.kind==='logout'?'Log Out':'Switch Account'}</Btn></div></div>}
        {modal.kind==='clear'&&<div className="grid gap-4"><p className="text-sm text-muted">This will remove all notifications from your list.</p><div className="flex flex-wrap gap-2"><Btn variant="outline" onClick={close}>Keep notifications</Btn><Btn variant="danger" onClick={()=>{setNotices([]);close();setToast('Notifications cleared.')}}>Clear All</Btn></div></div>}
        {modal.kind==='cancel'&&modalOrder&&<form className="grid gap-4" onSubmit={e=>{e.preventDefault();if(reason==='Select a reason'){setFormError('Select a cancellation reason.');return}cancel(modalOrder)}}><p className="text-sm text-muted">Tell us why you’re cancelling order #{modalOrder.id}.</p><Select label="Reason" value={reason} onChange={setReason} options={['Select a reason','Changed my mind','Wrong address','Ordered the wrong item','Delivery is taking too long','Other']}/><div className="flex flex-wrap gap-2"><Btn variant="outline" onClick={close}>Keep order</Btn><Btn type="submit" variant="danger">Confirm cancellation</Btn></div></form>}
        {modal.kind==='cancelled'&&<div className="grid gap-4"><Badge tone="red">Cancelled</Badge><p className="text-sm text-muted">Order #{modal.id} was cancelled. We added the reason and timestamp to your Order Activity Log and sent a notification.</p><Btn onClick={close}>View activity log</Btn><Btn variant="outline" onClick={()=>{setOpenOrder('');setOrderTab('Cancelled');close()}}>View cancelled orders</Btn></div>}
        {modal.kind==='rate'&&modalOrder&&<form className="grid gap-4" onSubmit={e=>{e.preventDefault();if(!rating){setFormError('Select a rating from 1 to 5.');return}patchOrder({...modalOrder,rating});award('Rate Order',10);close();setToast('Thanks for rating your order!')}}><p className="text-sm text-muted">How was delivery for #{modalOrder.id}?</p><div className="flex flex-wrap gap-2">{[1,2,3,4,5].map(n=><Btn key={n} variant={n<=rating?'yellow':'outline'} className="size-11 !p-0" aria-label={`Rate ${n} ${n===1?'star':'stars'}`} aria-pressed={n===rating} onClick={()=>setRating(n)}><Icon name="star" size={19}/></Btn>)}</div><Btn type="submit">Save rating</Btn></form>}
        {modal.kind==='receipt'&&modalOrder&&<div className="grid gap-3 text-sm"><Badge tone={modalOrder.status<0?'red':'blue'}>{modalOrder.status<0?'Cancelled':'Order receipt'}</Badge><p>{stamp(modalOrder.at)} · {modalOrder.payment}</p><p className="text-muted">{modalOrder.address}</p>{modalOrder.items.map(i=><p className="flex justify-between gap-3" key={i.index}>{i.qty} × {products[i.index].name}<strong>{money(products[i.index].price*i.qty)}</strong></p>)}<p className="flex justify-between border-t border-[#deebf5] pt-3 font-bold">Order total<span>{money(modalOrder.total)}</span></p><Btn onClick={close}>Done</Btn></div>}
        {modal.kind==='refund'&&<form className="grid gap-3" onSubmit={e=>{e.preventDefault();if(refOrder==='Select an order'||reason.trim().length<5||!attachment){setFormError('Select a delivered order, describe the issue, and attach a photo.');return}const at=uid();setRefunds(old=>[{id:at,order:refOrder,reason,photo:attachment,stage:0,at},...old]);notice('Return Requested',`We received your return request for #${refOrder}.`,refOrder);close();setToast('Return request submitted.')}}><Select label="Delivered order" value={refOrder} onChange={setRefOrder} options={['Select an order',...orders.filter(o=>o.status===4&&!refunds.some(r=>r.order===o.id)).map(o=>o.id)]}/><label className="text-sm font-semibold">Reason<textarea className={`${inputStyle} mt-1.5 min-h-24`} value={reason} onChange={e=>setReason(e.target.value)}/></label><label className="text-sm font-semibold">Photo<input className="mt-2 block min-h-11 w-full text-sm" type="file" accept="image/*" onChange={e=>{const f=e.target.files?.[0];setAttachment(f&&f.type.startsWith('image/')?f.name:'');if(f&&!f.type.startsWith('image/'))setFormError('Choose an image file.')}} /></label><Btn type="submit">Submit return request</Btn></form>}
      </Dialog>
    })()}
    {toast&&<div role="status" className="pointer-events-none fixed top-4 left-1/2 z-50 w-max max-w-[calc(100%-2rem)] -translate-x-1/2 animate-[appear_.2s_ease-out] rounded-full bg-ink px-5 py-3 text-center text-sm font-semibold text-white shadow-lg">{toast}</div>}
  </>
}
