import { Cabecera, Portada, Beneficios } from '@/components/portada'
import { Momentos, Producto, Rutina, Ayuda, Cierre } from '@/components/secciones'
export default function Home(){return <><a className="skip" href="#principal">Ir al contenido</a><Cabecera/><main id="principal"><Portada/><Beneficios/><Momentos/><Producto/><Rutina/><Ayuda/><Cierre/></main></>}
