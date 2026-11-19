import type { Metadata, Viewport } from 'next'
import '@fontsource/poppins/latin-700.css'
import '@fontsource-variable/nunito-sans/latin.css'
import './globals.css'
export const metadata: Metadata = {title:'ABSORPET | One Pet One Health',description:'Conoce ABSORPET, la toalla superabsorbente y reutilizable para tu mascota. S/39.90, con delivery gratis en distritos seleccionados de Lima. Pedidos por WhatsApp.',icons:{icon:'/isotipo.png'}}
export const viewport: Viewport = {themeColor:'#004048',colorScheme:'light'}
export default function RootLayout({children}:{children:React.ReactNode}){return <html lang="es-PE" className="bg-background"><body className="font-sans antialiased">{children}</body></html>}
