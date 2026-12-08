import { useEffect, useId, useRef, type ButtonHTMLAttributes, type InputHTMLAttributes, type ReactNode } from 'react'

const icons: Record<string, ReactNode> = {
  flame: <path d="M13 2c1 5 6 7 6 13a7 7 0 1 1-14 0c0-3 2-6 4-8 0 3 1 4 2 4 2-3 2-5 2-9Z"/>,
  arrow: <path d="M4 12h15m-6-6 6 6-6 6"/>, back:<path d="M20 12H5m6 6-6-6 6-6"/>, chevron:<path d="m9 18 6-6-6-6"/>,
  shield:<><path d="M12 22s7-3 7-10V5l-7-3-7 3v7c0 7 7 10 7 10Z"/><path d="m9 12 2 2 4-4"/></>,
  truck:<><path d="M2 5h13v12H2zM15 9h4l3 4v4h-7"/><circle cx="6" cy="18" r="2" fill="currentColor"/><circle cx="18" cy="18" r="2" fill="currentColor"/></>,
  gift:<><path d="M3 9h18v4H3zM5 13v8h14v-8M12 9v12"/><path d="M12 9c-6 0-8-5-4-5 2 0 4 3 4 5Zm0 0c6 0 8-5 4-5-2 0-4 3-4 5Z"/></>,
  chat:<path d="M21 11.5a8.5 8.5 0 0 1-8.5 8.5H4l1.6-3.6A8.5 8.5 0 1 1 21 11.5ZM8 12h.01m4 0h.01m4 0h.01"/>,
  help:<><circle cx="12" cy="12" r="9"/><path d="M9 9a3 3 0 1 1 4.5 2.6c-1 .6-1.5 1-1.5 2.4m0 3h.01"/></>,
  home:<path d="m3 10 9-7 9 7v10h-6v-6H9v6H3Z"/>, user:<><circle cx="12" cy="8" r="4"/><path d="M4 21a8 8 0 0 1 16 0"/></>,
  bell:<><path d="M18 9a6 6 0 0 0-12 0v5l-2 3h16l-2-3Zm-8 11a2 2 0 0 0 4 0"/></>,
  box:<path d="m3 7 9-4 9 4v10l-9 4-9-4Zm0 0 9 4 9-4M12 11v10M8 5l9 4"/>,
  info:<><circle cx="12" cy="12" r="9"/><path d="M12 11v6m0-10h.01"/></>,
  pin:<><path d="M20 10c0 6-8 11-8 11S4 16 4 10a8 8 0 0 1 16 0Z"/><circle cx="12" cy="10" r="2.5"/></>,
  cart:<><path d="M2 3h3l3 12h11l3-9H6"/><circle cx="9" cy="20" r="1"/><circle cx="18" cy="20" r="1"/></>,
  search:<><circle cx="10" cy="10" r="6"/><path d="m15 15 5 5"/></>,
  close:<path d="m6 6 12 12M6 18 18 6"/>, menu:<path d="M4 6h16M4 12h16M4 18h16"/>, check:<path d="m5 12 4 4L19 6"/>,
  plus:<path d="M12 5v14M5 12h14"/>, minus:<path d="M5 12h14"/>, clip:<path d="m8 13 7-7a3 3 0 0 1 4 4l-9 9a5 5 0 0 1-7-7l9-9m4 6-8 8a1.5 1.5 0 0 1-2-2l7-7"/>,
  send:<path d="m3 4 18 8-18 8 4-8Zm4 8h14"/>, card:<><rect x="2" y="5" width="20" height="14" rx="3"/><path d="M2 10h20m-16 5h4"/></>,
  logout:<path d="M11 4H4v16h7m-1-8h11m-4-4 4 4-4 4"/>, star:<path d="m12 2 3 6 7 1-5 5 1 7-6-3-6 3 1-7-5-5 7-1Z"/>,
  eye:<><path d="M2 12s4-7 10-7 10 7 10 7-4 7-10 7S2 12 2 12Z"/><circle cx="12" cy="12" r="3"/></>,
}
export function Icon({name, size=22}: {name:string; size?:number}) {
  return <svg aria-hidden="true" width={size} height={size} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.75" strokeLinecap="round" strokeLinejoin="round" className="shrink-0">{icons[name] || icons.info}</svg>
}
export function Logo() {
  return <span className="inline-flex items-center gap-2.5 text-brand text-left">
    <svg aria-hidden="true" width="43" height="45" viewBox="0 0 44 46"><rect x="1" y="2" width="42" height="42" rx="15" fill="#0D47A1"/><path d="M24 7c.1 7 10 11 10 20a12 12 0 0 1-24 0c0-5 3-9 6-12 0 4 1 6 3 6 4-5 4-9 5-14Z" fill="#FFD54F"/><path d="M22 23c-2 4-6 6-6 10a6 6 0 0 0 12 0c0-4-4-6-6-10Z" fill="#FFF6E5"/><circle cx="19.5" cy="32" r="1" fill="#0D47A1"/><circle cx="24.5" cy="32" r="1" fill="#0D47A1"/><path d="M20.5 35q1.5 1.5 3 0" stroke="#0D47A1" strokeLinecap="round" fill="none"/></svg>
    <span><span className="block font-display text-[25px] leading-none tracking-[-.07em]">Solane</span><span className="mt-1 block text-[12px] font-bold uppercase leading-none tracking-[.15em]">LPG Delivery</span></span>
  </span>
}
export function Btn({variant='primary',className='',...rest}: ButtonHTMLAttributes<HTMLButtonElement> & {variant?:'primary'|'outline'|'quiet'|'danger'|'yellow'}) {
  const styles={primary:'bg-brand text-white hover:bg-[#103b7c]',outline:'border border-[#abc3df] bg-white text-brand hover:bg-skywash',quiet:'text-brand hover:bg-[#dceeff]',danger:'bg-[#b52128] text-white hover:bg-[#921b20]',yellow:'bg-sun text-ink hover:bg-[#ffcb28]'}
  return <button type="button" {...rest} className={`inline-flex min-h-11 items-center justify-center gap-2 rounded-full px-5 py-2.5 text-sm font-bold transition-colors disabled:cursor-not-allowed disabled:bg-[#e0e9f3] disabled:text-[#506781] ${styles[variant]} ${className}`}/>
}
export function LinkButton({className='',...rest}:ButtonHTMLAttributes<HTMLButtonElement>) {
  return <button type="button" {...rest} className={`min-h-11 font-bold text-brand underline decoration-brand/35 underline-offset-4 hover:decoration-brand ${className}`}/>
}
export const inputStyle='min-h-12 w-full rounded-[24px] border border-[#aabed3] bg-white px-4 py-2.5 text-sm text-ink placeholder:text-[#596e87] focus:border-brand'
export function Field({label,error,password,...props}:InputHTMLAttributes<HTMLInputElement>&{label:string;error?:string;password?:boolean}) {
  const id=useId()
  const input=useRef<HTMLInputElement>(null)
  return <div className="min-w-0"><label htmlFor={id} className="mb-1.5 block text-sm font-semibold text-ink">{label}</label><div className="relative"><input {...props} ref={input} id={id} type={password?'password':props.type} aria-invalid={!!error} aria-describedby={error?`${id}-e`:undefined} className={`${inputStyle} ${password?'pr-12':''} ${error?'border-[#b52128]':''} ${props.className||''}`}/>{password&&<button type="button" aria-label="Show or hide password" aria-pressed={false} onClick={e=>{if(input.current){const show=input.current.type==='password';input.current.type=show?'text':'password';e.currentTarget.setAttribute('aria-pressed',String(show))}}} className="absolute right-1 top-0.5 flex size-11 items-center justify-center rounded-full text-brand"><Icon name="eye" size={18}/></button>}</div>{error&&<p id={`${id}-e`} className="mt-1 text-sm font-medium text-[#ae2027]">{error}</p>}</div>
}
export function Select({label,value,onChange,options}: {label:string;value:string;onChange:(v:string)=>void;options:string[]}) {
  return <label className="block text-sm font-semibold">{label}<select className={`${inputStyle} mt-1.5`} value={value} onChange={e=>onChange(e.target.value)}>{options.map(o=><option key={o}>{o}</option>)}</select></label>
}
export function Card({children,className=''}:{children:ReactNode;className?:string}) {
  return <section className={`rounded-[24px] border border-[#dbe7f2] bg-white p-5 shadow-[0_8px_24px_#143c7010] sm:p-6 ${className}`}>{children}</section>
}
export function Badge({children,tone='blue'}:{children:ReactNode;tone?:'blue'|'green'|'red'|'yellow'}) {
  return <span className={`inline-flex w-fit items-center rounded-full px-2.5 py-1 text-xs font-bold ${ {blue:'bg-skywash text-brand',green:'bg-[#e8f4d9] text-[#355800]',red:'bg-[#ffebeb] text-[#a61f25]',yellow:'bg-[#fff0b8] text-[#654800]'}[tone]}`}>{children}</span>
}
export function Empty({icon='box',title,children}:{icon?:string;title:string;children?:ReactNode}) {
  return <Card className="grid justify-items-center gap-3 py-10 text-center"><span className="grid size-14 place-items-center rounded-full bg-skywash text-brand"><Icon name={icon}/></span><h3 className="font-display text-lg text-ink">{title}</h3>{children&&<div className="text-sm text-muted">{children}</div>}</Card>
}
export function Dialog({title,onClose,children,drawer=false}:{title:string;onClose:()=>void;children:ReactNode;drawer?:boolean}) {
  const ref=useRef<HTMLDialogElement>(null)
  const id=useId()
  useEffect(()=>{const node=ref.current; node?.showModal();return()=>{node?.close()}},[])
  return <dialog ref={ref} aria-labelledby={id} onCancel={e=>{e.preventDefault();onClose()}} onClick={e=>{if(e.target===e.currentTarget)onClose()}} className={`fixed max-h-[calc(100dvh-1rem)] max-w-[calc(100%-1rem)] overflow-y-auto border border-[#d8e5f2] bg-white text-ink shadow-2xl backdrop:bg-[#07234d80] open:animate-[appear_.2s_ease-out] ${drawer?'inset-y-0 right-0 left-auto my-auto h-[calc(100dvh-1rem)] w-[460px] rounded-[24px]':'inset-0 m-auto w-[510px] rounded-[24px]'}`}>
    <div className="p-5 sm:p-7"><header className="mb-5 flex items-center justify-between gap-4"><h2 id={id} className="font-display text-xl text-brand">{title}</h2><Btn variant="quiet" className="size-11 !p-0" aria-label="Close dialog" onClick={onClose}><Icon name="close"/></Btn></header>{children}</div>
  </dialog>
}
export function Switch({label,value,onChange}:{label:string;value:boolean;onChange:()=>void}) {
  return <button type="button" role="switch" aria-checked={value} onClick={onChange} className="flex min-h-12 w-full items-center justify-between gap-3 text-left text-sm font-semibold"><span>{label}</span><span className={`flex h-7 w-12 shrink-0 items-center rounded-full p-1 ${value?'justify-end bg-brand':'bg-[#637994]'}`}><span className="size-5 rounded-full bg-white"/></span></button>
}
