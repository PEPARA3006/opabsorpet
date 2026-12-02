import Image from 'next/image'
import { Droplets, Leaf, Play, RotateCw, Truck } from 'lucide-react'
import { producto } from '@/lib/producto'
import { Pedido } from './pedido'

export function Logo() {
  return (
    <Image
      src="/marca.png"
      width={148}
      height={76}
      sizes="(max-width: 720px) 106px, 144px"
      className="brand"
      alt="One Pet One Health"
    />
  )
}

export function Cabecera() {
  return (
    <header>
      <div className="wrap headrow">
        <a href="#principal" aria-label="One Pet One Health, inicio">
          <Logo />
        </a>
        <nav aria-label="Navegación principal">
          <a href="#producto">El producto</a>
          <a href="#cuidado">Uso y cuidado</a>
          <a href="#preguntas">Preguntas frecuentes</a>
        </nav>
        <Pedido origen="header" label="Contáctanos" />
      </div>
    </header>
  )
}

export function Portada() {
  return (
    <section className="wrap portada" aria-labelledby="titulo-portada">
      <div className="intro">
        <p className="eyebrow product-name">{producto.nombre}</p>
        <h1 id="titulo-portada">
          Una toalla.
          <br />
          Diferentes momentos de <span className="marked">cuidado.</span>
        </h1>
        <p className="lead">
          Seca su pelaje después del baño, limpia sus patas al volver del paseo
          o humedece la toalla para refrescarlo en días de calor.
        </p>
        <div className="offer">
          <p className="offer-price">
            <span className="offer-label">Precio</span>
            <strong className="price">{producto.precio}</strong>
          </p>
          <a href="#cobertura" className="delivery">
            <Truck size={18} aria-hidden="true" />
            <span>
              <strong>Delivery gratis</strong>
              <span className="delivery-detail">Sujeto a disponibilidad</span>
            </span>
          </a>
        </div>
        <a href="#video" className="video-link">
          <span className="play-dot"><Play size={14} aria-hidden="true" /></span>
          Ver uso
        </a>
      </div>
      <div className="hero-picture">
        <Image
          src="/maindog.jpeg"
          alt="Perro blanco y negro envuelto en la toalla rosa ABSORPET"
          fill
          preload
          sizes="(max-width: 720px) calc(100vw - 32px), (max-width: 1280px) 48vw, 600px"
        />
      </div>
    </section>
  )
}

const beneficios = [
  { icon: Droplets, title: 'Superabsorbente' },
  { icon: RotateCw, title: 'Reutilizable' },
  { icon: Leaf, title: 'Para tu rutina diaria' },
]

export function Beneficios() {
  return (
    <div className="benefits">
      <ul className="wrap benefits-inner" aria-label="Características de ABSORPET">
        {beneficios.map(({ icon: Icon, title }) => (
          <li key={title}><Icon size={21} aria-hidden="true" />{title}</li>
        ))}
      </ul>
    </div>
  )
}
