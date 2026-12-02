'use client'
import { useRef } from 'react'
import { ArrowUpRight, X } from 'lucide-react'
import { producto, WHATSAPP_NUMBER } from '@/lib/producto'

function ChatIcon(){return <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.7" aria-hidden="true"><path d="M20.5 11.7a8.7 8.7 0 0 1-12.9 7.6L3 20.6l1.3-4.4A8.7 8.7 0 1 1 20.5 11.7Z"/><path d="M8.2 7.5c-.7.4-.8 1.5-.4 2.5 1 2.6 3.3 4.7 5.9 5.5 1.1.3 2.4 0 2.6-1.3l-2.1-1.3-1 1c-1.6-.7-2.8-1.8-3.6-3.4l.8-1-1.1-2.1Z" fill="currentColor" stroke="none"/></svg>}
export function Pedido({origen, label='Pedir por WhatsApp'}:{origen:keyof typeof producto.mensajes; label?:string}){
 const dialog=useRef<HTMLDialogElement>(null); const cls=`pedido ${origen}`;
 const body=<><ChatIcon/><span>{label}</span>{origen==='hero' && <ArrowUpRight size={18}/>}</>;
 if(/^\d{8,15}$/.test(WHATSAPP_NUMBER))return <a className={cls} aria-label={label} href={`https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(producto.mensajes[origen])}`} target="_blank" rel="noopener noreferrer">{body}</a>;
 if(origen==='video')return <><button className={cls} disabled aria-describedby="pedido-no-disponible">{body}</button><small id="pedido-no-disponible">Los pedidos por WhatsApp aún no están habilitados.</small></>;
 return <><button className={cls} aria-label={label} onClick={()=>dialog.current?.showModal()}>{body}</button><dialog ref={dialog} className="notice" aria-label="Pedidos por WhatsApp"><button aria-label="Cerrar" className="close" onClick={()=>dialog.current?.close()}><X/></button><ChatIcon/><h3>Pedidos por WhatsApp</h3><p>Pronto podrás pedir ABSORPET por aquí. El número de atención aún no está configurado.</p><button className="pedido" onClick={()=>dialog.current?.close()}>Volver a la página</button></dialog></>
}
