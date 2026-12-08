export const products=[
  {name:'11kg AS Cylinder',price:1361,kind:'cylinder',size:'11 kg',detail:'Automatic shut-off valve • Household refill'},
  {name:'11kg POL Cylinder',price:1361,kind:'cylinder',size:'11 kg',detail:'POL screw-type valve • Household refill'},
  {name:'50kg LPG Cylinder',price:8210,kind:'cylinder',size:'50 kg',detail:'High-capacity cylinder for busy kitchens'},
  {name:'Sakto 1.4kg',price:200,kind:'cylinder',size:'1.4 kg',detail:'Compact LPG for everyday cooking'},
  {name:'LPG Regulator',price:450,kind:'shield',size:'',detail:'Controls gas flow to your appliance'},
  {name:'LPG Hose',price:180,kind:'box',size:'',detail:'Replacement hose for compatible appliances'},
  {name:'Single Burner',price:850,kind:'flame',size:'',detail:'Compact stovetop for small spaces'},
  {name:'2-Burner Stove',price:1650,kind:'flame',size:'',detail:'Two burners for everyday family meals'},
]
export const money=(n:number)=>`₱${n.toLocaleString('en-PH')}`
export const steps=['Placed','Packing','In transit','Out for Delivery','Delivered']
export const orderTabs=['All','To Confirm','Processing','To Deliver','Completed','Cancelled','Returns & Refunds']
export const orderState=(s:number)=>s<0?'Cancelled':['To Confirm','Processing','To Deliver','To Deliver','Completed'][s]
export const stamp=(n:number)=>new Date(n).toLocaleString('en-PH',{month:'short',day:'numeric',year:'numeric',hour:'numeric',minute:'2-digit'})
export const uid=()=>Date.now()
export type Order={id:string; items:{index:number;qty:number}[];status:number;at:number;total:number;address:string;payment:string;log:{text:string;at:number}[];times:number[];reason?:string;delay?:boolean;rating?:number}
export type Notice={id:number;title:string;message:string;kind:'Orders'|'Promotions';read:boolean;at:number;order?:string}
export type Address={id:number;label:string;street:string;city:string;pin:string}
export type Refund={id:number;order:string;reason:string;photo:string;stage:number;at:number}
export type Person={first:string;last:string;middle:string;email:string;mobile:string;password:string;birthday:string;gender:string}
export const demo:Person={first:'Alex',last:'Reyes',middle:'',email:'alex@example.com',mobile:'9175550189',password:'Solane123',birthday:'',gender:''}
const old=Date.now()-3*86400000
export const starterOrders:Order[]=[
  {id:'SL-1043',items:[{index:0,qty:1}],status:3,at:Date.now()-2400000,total:1361,address:'Verdant Acres, Las Piñas',payment:'Cash on Delivery',times:steps.slice(0,4).map((_,i)=>Date.now()-2400000+i*600000),log:steps.slice(0,4).map((text,i)=>({text,at:Date.now()-2400000+i*600000}))},
  {id:'SL-1042',items:[{index:1,qty:1}],status:4,at:old,total:1361,address:'Verdant Acres, Las Piñas',payment:'GCash',times:steps.map((_,i)=>old+i*1500000),log:steps.map((text,i)=>({text,at:old+i*1500000}))},
  {id:'SL-1038',items:[{index:3,qty:2}],status:-1,at:old-86400000,total:400,address:'Verdant Acres, Las Piñas',payment:'Cash on Delivery',times:[old-86400000],reason:'Changed my mind',log:[{text:'Placed',at:old-86400000},{text:'Order cancelled: Changed my mind',at:old-85000000}]},
]
export const starterNotices:Notice[]=[
  {id:1,title:'Special Offer',message:'Good energy comes with perks. Check out your Points and rewards.',kind:'Promotions',read:false,at:Date.now()},
  {id:2,title:'Payment Received',message:'We received your GCash payment for order #SL-1042.',kind:'Orders',read:true,at:old,order:'SL-1042'},
  {id:3,title:'Out for Delivery',message:'Your rider was on the way with order #SL-1042.',kind:'Orders',read:true,at:old,order:'SL-1042'},
  {id:4,title:'Delivery Delayed',message:'A previous delivery was delayed due to heavy traffic.',kind:'Orders',read:true,at:old,order:'SL-1042'},
  {id:5,title:'Order Cancelled',message:'Your cancellation for order #SL-1038 was recorded.',kind:'Orders',read:true,at:old-85000000,order:'SL-1038'},
]
