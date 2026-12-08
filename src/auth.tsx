import {useEffect,useRef,useState} from 'react'
import {demo,type Person} from './data'
import {Badge,Btn,Field,Icon,LinkButton,Logo} from './ui'

export type AuthPage='landing'|'register'|'otp'|'login'|'forgot'|'resetSent'|'reset'
const mail=/^[^\s@]+@[^\s@]+\.[^\s@]+$/
const mobile=/^9\d{9}$/
const pass=(v:string)=>v.length>=8&&/[0-9]/.test(v)&&/[a-z]/i.test(v)
const titles={landing:'Welcome to Solane LPG Delivery',register:'Create your account',otp:'Verify your number',login:'Welcome back',forgot:'Forgot password?',resetSent:'Check your inbox',reset:'Create a new password'}
const featureList=[['shield','Safe & dependable','Quality cylinders you can count on.'],['truck','Delivered to your door','Order LPG without leaving home.'],['gift','Rewards with every order','Earn points and unlock perks.']]

export default function Auth({page,go,person,setPerson,onLogin,onHelp,onLegal,notify}:{page:AuthPage;go:(p:AuthPage)=>void;person:Person|null;setPerson:(p:Person)=>void;onLogin:(p:Person)=>void;onHelp:()=>void;onLegal:(s:string)=>void;notify:(s:string)=>void}) {
  const [reg,setReg]=useState({...demo,first:'',last:'',email:'',mobile:'',password:'',confirm:'',terms:false})
  const [touched,setTouched]=useState<Record<string,boolean>>({})
  const [email,setEmail]=useState('')
  const [password,setPassword]=useState('')
  const [confirm,setConfirm]=useState('')
  const [error,setError]=useState('')
  const [otp,setOtp]=useState<string[]>(Array(6).fill(''))
  const [until,setUntil]=useState(0)
  const [now,setNow]=useState(Date.now)
  const [verified,setVerified]=useState(false)
  const [pending,setPending]=useState<Person|null>(null)
  const [changing,setChanging]=useState(false)
  const [newMobile,setNewMobile]=useState('')
  const [photoFailed,failPhoto]=useState(false)
  const digits=useRef<(HTMLInputElement|null)[]>([])
  const change=(p:AuthPage)=>{setError('');go(p)}
  const sendCode=()=>{const t=Date.now();setNow(t);setUntil(t+30000);setOtp(Array(6).fill(''));setError('')}
  const seconds=Math.max(0,Math.ceil((until-now)/1000))
  useEffect(()=>{if(page!=='otp')return;const t=window.setInterval(()=>setNow(Date.now()),500);return()=>clearInterval(t)},[page])
  useEffect(()=>{if(page!=='otp'||!verified)return;const t=window.setTimeout(()=>{setVerified(false);go('login')},1500);return()=>clearTimeout(t)},[page,verified,go])
  const errors={first:reg.first.trim()?'':'Enter your first name.',last:reg.last.trim()?'':'Enter your surname.',middle:/^[a-z]?$/i.test(reg.middle)?'':'Use one letter.',email:mail.test(reg.email)?'':'Enter a valid email.',mobile:mobile.test(reg.mobile)?'':'Enter 10 digits starting with 9.',password:pass(reg.password)?'':'Use at least 8 characters, including a letter and number.',confirm:reg.confirm&&reg.confirm===reg.password?'':'Passwords must match.'}
  const valid=Object.values(errors).every(x=>!x)&&reg.terms
  const field=(key:keyof typeof errors,label:string,extra:Parameters<typeof Field>[0] extends infer T ? Partial<T>:never={})=><Field key={key} label={label} value={reg[key]} onChange={e=>setReg({...reg,[key]:e.target.value})} onBlur={()=>setTouched({...touched,[key]:true})} error={touched[key]?errors[key]:undefined} {...extra}/>
  const setDigit=(v:string,i:number)=>{const clean=v.replace(/\D/g,'');const next=[...otp];if(clean.length>1){clean.slice(0,6-i).split('').forEach((c,j)=>next[i+j]=c)}else next[i]=clean;setOtp(next);setError('');if(clean)digits.current[Math.min(5,i+clean.length)]?.focus()}
  return <div className="min-h-dvh bg-cream">
    <header className="border-b border-[#d8e5f0] bg-[#fffdf8]"><div className="mx-auto flex min-h-[78px] max-w-[1536px] items-center justify-between gap-3 px-5 sm:px-10 lg:px-14">
      <button type="button" onClick={()=>change('landing')} className="flex min-h-11 items-center rounded-xl" aria-label="Solane LPG Delivery home"><Logo/></button>
      <div className="flex items-center gap-2 sm:gap-5"><Btn variant="quiet" onClick={onHelp} className="!px-3" aria-label="Help and support"><Icon name="help" size={19}/><span className="hidden sm:inline">Need help?</span></Btn><Btn variant="outline" onClick={()=>change(page==='login'?'register':'login')}>{page==='login'?'Sign up':'Log in'}<span className="hidden sm:inline"><Icon name="arrow" size={17}/></span></Btn></div>
    </div></header>
    <main className={`grid lg:grid-cols-[1.1fr_1fr] ${page==='landing'?'lg:min-h-[min(73vh,740px)]':'lg:min-h-[calc(100dvh-152px)]'}`}>
      <section aria-label="Good energy delivered" className={`relative isolate overflow-hidden bg-[#92d0f3] ${page==='landing'?'min-h-[285px] sm:min-h-[375px]':'hidden lg:block'}`}>
        {!photoFailed&&<img src="/solane-studio.png" onError={()=>failPhoto(true)} alt="Three blue Solane LPG cylinders" className={`absolute inset-0 -z-20 h-full w-full object-cover object-[center_67%] ${page==='landing'?'':'scale-105 blur-[5px]'}`}/>}
        {photoFailed&&<div className="absolute bottom-8 right-10 text-brand" role="img" aria-label="Solane LPG illustration"><Icon name="flame" size={145}/></div>}
        <div className="absolute inset-0 -z-10 bg-gradient-to-b from-[#9ad9f9]/80 via-[#a5ddf6]/5 to-transparent"/>
        <div className="px-6 pt-8 sm:px-12 sm:pt-12 lg:px-14 lg:pt-16 xl:px-[72px]">
          <div className="inline-flex items-center gap-2 rounded-full border border-white/85 bg-white/75 px-3.5 py-2 text-xs font-extrabold uppercase tracking-[.15em] text-[#10366e]"><span className="size-2 rounded-full bg-brand"/> THE BRIGHTER WAY TO ORDER LPG</div>
          <p className="mt-4 max-w-[610px] font-display text-[clamp(2.1rem,5.4vw,5.6rem)] leading-[.99] tracking-[-.075em] text-[#092f68] lg:mt-6">Good energy.<br/><span className="text-[#114995]">Delivered.</span></p>
          <p className="mt-3 max-w-[235px] text-sm font-medium leading-relaxed text-[#10345f] sm:max-w-[300px] sm:text-base lg:mt-5">From our trusted blue tanks to your everyday moments.</p>
        </div>
        {page==='landing'&&<div className="absolute bottom-6 left-6 hidden items-center gap-3 sm:left-12 sm:flex lg:bottom-9 lg:left-14 xl:left-[72px]"><span className="h-px w-8 bg-brand"/><span className="text-xs font-extrabold uppercase tracking-[.18em] text-[#10366e]">SOLANE LPG · PHILIPPINES</span></div>}
      </section>
      <section className="relative isolate grid place-items-center overflow-hidden bg-cream px-4 py-9 sm:px-10 lg:py-12">
        {page!=='landing'&&<div className="absolute inset-0 -z-10 bg-cover bg-center opacity-25 blur-lg" style={{backgroundImage:'linear-gradient(#90caf9aa,#90caf9aa),url(/solane-studio.png)'}}/>}
        <div key={page} className="w-full max-w-[486px] animate-[appear_.25s_ease-out] rounded-[30px] border border-[#eadfc9] bg-[#fffdf8] p-6 shadow-[0_20px_55px_#48351b13] sm:p-9 lg:p-10">
          {page==='landing'?<>
            <div className="mb-5 grid size-[57px] place-items-center rounded-[18px] bg-sun text-brand"><Icon name="flame" size={31}/></div>
            <p className="mb-2 text-xs font-extrabold uppercase tracking-[.19em] text-brand">HOME ENERGY, MADE EASY</p>
            <h1 className="font-display text-[clamp(2rem,3.3vw,3.45rem)] leading-[1.04] tracking-[-.065em] text-ink">Welcome to<br/> Solane LPG<br className="hidden sm:block"/> Delivery<span className="text-brand">.</span></h1>
            <p className="mt-4 max-w-[330px] text-base leading-relaxed text-muted">Order your LPG, track your delivery, and earn rewards, all in one place.</p>
            <Btn className="mt-7 min-h-[54px] w-full justify-between !px-6" onClick={()=>change('register')}>Register here <Icon name="arrow" size={20}/></Btn>
            <p className="mt-3 text-center text-sm text-muted">Already have an account? <LinkButton onClick={()=>change('login')}>Log in</LinkButton></p>
            <div className="mt-3 flex items-center justify-center gap-2 border-t border-[#eee4d3] pt-5 text-center text-sm font-semibold text-muted"><Icon name="shield" size={18}/> Official Solane delivery service</div>
          </>:<>
            <LinkButton className="mb-2 inline-flex items-center gap-2 text-sm !no-underline" onClick={()=>change(page==='register'||page==='login'?'landing':page==='otp'?'register':'login')}><Icon name="back" size={17}/> Back</LinkButton>
            <h1 className="mb-2 font-display text-[clamp(1.65rem,3.2vw,2.4rem)] leading-tight tracking-[-.055em] text-ink">{titles[page]}</h1>
            {page==='register'&&<><p className="mb-5 text-sm text-muted">Set up your account to start ordering.</p><form noValidate className="grid gap-3" onSubmit={e=>{e.preventDefault();if(!valid)return;setPending(reg);setEmail(reg.email);setPassword('');sendCode();change('otp')}}>
              <div className="grid gap-3 sm:grid-cols-2">{field('first','First Name',{autoComplete:'given-name'})}{field('last','Surname',{autoComplete:'family-name'})}</div>
              <div className="grid grid-cols-[.85fr_1.15fr] gap-3">{field('middle','Middle Initial',{maxLength:1,placeholder:'Optional'})}{field('mobile','Mobile (+63)',{inputMode:'numeric',maxLength:10,placeholder:'9175550189'})}</div>
              {field('email','Email',{type:'email',autoComplete:'email',placeholder:'you@example.com'})}
              {field('password','Password',{password:true,autoComplete:'new-password'})}{field('confirm','Confirm Password',{password:true,autoComplete:'new-password'})}
              <div className="flex items-start gap-2 text-sm"><label className="grid size-11 shrink-0 place-items-center"><input type="checkbox" aria-label="I agree to the Terms and Privacy Policy" checked={reg.terms} onChange={e=>setReg({...reg,terms:e.target.checked})} className="size-5 accent-brand"/></label><div>I agree to the <LinkButton onClick={()=>onLegal('Terms of Service')}>Terms</LinkButton> and <LinkButton onClick={()=>onLegal('Privacy Policy')}>Privacy Policy</LinkButton>.</div></div>
              <Btn type="submit" disabled={!valid}>CREATE NOW <Icon name="arrow" size={18}/></Btn>
            </form><p className="mt-2 text-center text-sm">Already registered? <LinkButton onClick={()=>change('login')}>Log in</LinkButton></p></>}
            {page==='otp'&&(verified?<div role="status" className="mt-5 grid justify-items-center gap-3 rounded-3xl bg-[#e8f4d9] p-6 text-center text-[#355800]"><Icon name="check" size={36}/><strong>Verified Successfully!</strong><p>Taking you to log in…</p></div>:<>
              <p className="text-sm text-muted">We sent a 6-digit code to <strong>+63 * * **{pending?.mobile.slice(-2)||'89'}</strong>.</p>
              <LinkButton className="text-sm" onClick={()=>{setChanging(!changing);setNewMobile(pending?.mobile||'');setError('')}}>{changing?'Keep current number':'Change Number'}</LinkButton>
              {changing?<form className="grid gap-3" onSubmit={e=>{e.preventDefault();if(!mobile.test(newMobile)){setError('Enter 10 digits starting with 9.');return}if(pending){setPending({...pending,mobile:newMobile});setReg({...reg,mobile:newMobile})}setChanging(false);sendCode();notify('A new demo code was sent.')}}><Field label="New mobile number (+63)" value={newMobile} inputMode="numeric" maxLength={10} onChange={e=>setNewMobile(e.target.value)} error={error}/><Btn type="submit">Send code</Btn></form>:<form className="grid gap-3" onSubmit={e=>{e.preventDefault();if(otp.join('')==='123456'&&pending){setPerson(pending);setVerified(true)}else setError('Incorrect code. Check the digits and try again.')}}>
                <div className="grid grid-cols-6 gap-1.5 sm:gap-2">{otp.map((d,i)=><input key={i} ref={el=>{digits.current[i]=el}} className="min-h-12 w-full rounded-xl border border-[#aabed3] bg-white text-center font-bold" aria-label={`OTP digit ${i+1}`} aria-invalid={!!error} inputMode="numeric" autoComplete={i===0?'one-time-code':'off'} value={d} onChange={e=>setDigit(e.target.value,i)} onPaste={e=>{e.preventDefault();setDigit(e.clipboardData.getData('text'),i)}} onKeyDown={e=>{if(e.key==='Backspace'&&!d&&i>0)digits.current[i-1]?.focus()}}/>)}</div>
                {error&&<p className="text-sm font-semibold text-[#ae2027]" role="alert">{error}</p>}
                <p className="text-sm text-muted">Prototype code: <strong>123456</strong></p>
                <Btn type="submit" disabled={!otp.every(Boolean)}>Verify number</Btn>
                <Btn variant="quiet" disabled={seconds>0} onClick={()=>{sendCode();notify('Code resent. Use 123456.')}}>{seconds>0?`Resend Code in ${seconds}s`:'Resend Code'}</Btn>
              </form>}
            </>)}
            {page==='login'&&<><p className="mb-5 text-sm text-muted">Log in to manage your LPG deliveries.</p><form noValidate className="grid gap-4" onSubmit={e=>{e.preventDefault();const account=[person,demo].find(x=>x?.email.toLowerCase()===email.trim().toLowerCase());if(!mail.test(email))setError('Enter a valid email address.');else if(!account||account.password!==password)setError('Email or password is incorrect.');else onLogin(account)}}>
              <Field label="Email" type="email" value={email} onChange={e=>setEmail(e.target.value)} autoComplete="email" placeholder="you@example.com"/><Field label="Password" password value={password} onChange={e=>setPassword(e.target.value)} autoComplete="current-password"/>
              {error&&<p className="text-sm font-semibold text-[#ae2027]" role="alert">{error}</p>}
              <LinkButton className="justify-self-end text-sm" onClick={()=>change('forgot')}>Forgot Password?</LinkButton><Btn type="submit">LOG IN <Icon name="arrow" size={18}/></Btn>
            </form><p className="mt-2 text-center text-sm">New to Solane? <LinkButton onClick={()=>change('register')}>Sign up</LinkButton></p><Btn variant="quiet" className="w-full" onClick={()=>{setEmail(demo.email);setPassword(person?.email.toLowerCase()===demo.email?person.password:demo.password);setError('')}}>Use demo credentials</Btn></>}
            {page==='forgot'&&<form noValidate className="mt-4 grid gap-4" onSubmit={e=>{e.preventDefault();if(!mail.test(email))setError('Enter a valid email address.');else if(![person?.email,demo.email].some(v=>v?.toLowerCase()===email.trim().toLowerCase()))setError('Use the email for your prototype or demo account.');else change('resetSent')}}><p className="text-sm text-muted">Enter your account email to request a reset.</p><Field label="Email" type="email" value={email} onChange={e=>setEmail(e.target.value)} error={error}/><Btn type="submit">Request reset</Btn></form>}
            {page==='resetSent'&&<div className="mt-4 grid gap-4"><Badge tone="green">Reset requested</Badge><p className="text-sm text-muted">A reset was requested for <strong>{email}</strong>. No email is sent in this prototype; use the button below to continue.</p><Btn onClick={()=>{setPassword('');setConfirm('');change('reset')}}>Open demo reset link</Btn></div>}
            {page==='reset'&&<form className="mt-4 grid gap-4" onSubmit={e=>{e.preventDefault();if(!pass(password)||password!==confirm){setError('Use at least 8 characters with a letter and number, and confirm the same password.');return}setPerson({...((person?.email.toLowerCase()===email.trim().toLowerCase()?person:null)||demo),password});setPassword('');change('login');notify('Password updated. Log in with your new password.')}}><Field label="New password" password value={password} onChange={e=>setPassword(e.target.value)}/><Field label="Confirm password" password value={confirm} onChange={e=>setConfirm(e.target.value)} error={error}/><Btn type="submit">Update password</Btn></form>}
          </>}
        </div>
      </section>
    </main>
    {page==='landing'&&<section aria-label="Delivery benefits" className="border-y border-[#dbe8f4] bg-[#f6fbff]"><div className="mx-auto grid max-w-[1340px] gap-5 px-6 py-6 sm:grid-cols-3 sm:gap-7 sm:px-10 lg:py-8">{featureList.map(([icon,title,desc])=><div key={title} className="flex items-center gap-4 sm:justify-center"><span className="grid size-12 shrink-0 place-items-center rounded-2xl bg-[#deefff] text-brand"><Icon name={icon}/></span><div><h2 className="text-base font-bold text-ink">{title}</h2><p className="mt-0.5 text-sm text-muted">{desc}</p></div></div>)}</div></section>}
    <footer className="bg-[#fffdf8]"><div className="mx-auto flex min-h-[64px] max-w-[1536px] flex-wrap items-center justify-between gap-x-4 px-5 pr-24 text-sm text-muted sm:px-10 sm:pr-28 lg:px-14 lg:pr-28"><p>© {new Date().getFullYear()} Solane LPG Delivery <span className="hidden sm:inline">· Interactive prototype</span></p><div className="flex gap-4"><LinkButton onClick={()=>onLegal('Terms of Service')}>Terms</LinkButton><LinkButton onClick={()=>onLegal('Privacy Policy')}>Privacy</LinkButton></div></div></footer>
  </div>
}
