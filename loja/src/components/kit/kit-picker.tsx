'use client'

import Image from 'next/image'
import Link from 'next/link'
import { useState } from 'react'
import { AddToCart } from '@/components/add-to-cart'
import { IconWhatsApp } from '@/components/ui/icons'
import { whatsappLink } from '@/lib/brand'
import type { Image as ShopImage, Money, Product } from '@/lib/shopify'

export type KitOption = {
  handle: string
  pieces: number
  pu: number
  bicos: number
  image: string
  badge?: string
  // null enquanto o produto não está ativo na Shopify: o card aparece igual e a compra vai pelo WhatsApp.
  product: (Pick<Product, 'title' | 'options' | 'variants'> & { images: ShopImage[] }) | null
}

const pedirLink = (k: KitOption) => whatsappLink(`Olá! Quero o kit completo Veipar de ${k.pieces} peças.`)

function formatMoney({ amount, currencyCode }: Money) {
  return new Intl.NumberFormat('pt-BR', { style: 'currency', currency: currencyCode }).format(Number(amount))
}

function Check({ on }: { on: boolean }) {
  return (
    <span
      aria-hidden
      className={`flex h-6 w-6 shrink-0 items-center justify-center rounded-full border-2 transition ${
        on ? 'border-royal bg-royal text-white' : 'border-border bg-white'
      }`}
    >
      {on && (
        <svg viewBox="0 0 24 24" className="h-3.5 w-3.5" fill="none" stroke="currentColor" strokeWidth={3.5}>
          <path d="M5 12l5 5 9-10" strokeLinecap="round" strokeLinejoin="round" />
        </svg>
      )}
    </span>
  )
}

// Card deitado: foto à esquerda, o que vem e o preço à direita. Os dois cabem na primeira tela do celular.
function OptionCard({ kit, selected, onSelect }: { kit: KitOption; selected: boolean; onSelect: () => void }) {
  const v = kit.product?.variants.nodes[0]
  const onSale = v?.compareAtPrice && Number(v.compareAtPrice.amount) > Number(v.price.amount)
  return (
    <button
      type="button"
      role="radio"
      aria-checked={selected}
      onClick={onSelect}
      className={`relative flex w-full items-stretch gap-3 rounded-2xl bg-white p-2.5 text-left transition sm:gap-4 sm:p-3 ${
        selected ? 'shadow-lift ring-[3px] ring-royal' : 'shadow-soft ring-1 ring-border hover:ring-navy'
      }`}
    >
      {kit.badge && (
        <span className="absolute -top-2.5 right-3 rounded-full bg-[#ffd400] px-2.5 py-0.5 text-[10px] font-extrabold uppercase tracking-wider text-navy shadow-soft">
          {kit.badge}
        </span>
      )}
      <div className="relative aspect-square w-[34%] max-w-36 shrink-0 self-center overflow-hidden rounded-xl bg-ice">
        <Image src={kit.image} alt="" fill sizes="150px" className="object-cover" />
      </div>
      <div className="flex min-w-0 flex-1 flex-col py-0.5">
        <div className="flex items-start justify-between gap-2">
          <p className="font-display text-xl font-extrabold leading-none sm:text-2xl">
            Kit <span className="text-royal">{kit.pieces}</span> <span className="text-sm font-bold text-muted">peças</span>
          </p>
          <Check on={selected} />
        </div>
        <p className="mt-1.5 text-[13px] leading-snug text-foreground/80">
          Pistola · <b>{kit.pu} tubos de PU</b> · Escova de aço
        </p>
        <p className="mt-1 w-fit rounded-md bg-[#ffd400] px-1.5 py-0.5 text-[11px] font-extrabold uppercase text-navy">
          + {kit.bicos} {kit.bicos > 1 ? 'bicos injetores' : 'bico injetor'} de brinde
        </p>
        <div className="mt-auto flex flex-wrap items-end gap-x-2 pt-2">
          {v ? (
            <>
              <p className="font-display text-xl font-extrabold text-royal sm:text-2xl">{formatMoney(v.price)}</p>
              {onSale && <p className="pb-0.5 text-xs text-muted line-through">{formatMoney(v.compareAtPrice!)}</p>}
              <p className="w-full text-[11px] text-muted">
                {formatMoney({ amount: (Number(v.price.amount) / kit.pieces).toFixed(2), currencyCode: v.price.currencyCode })} por protetor, com tudo incluso
              </p>
            </>
          ) : (
            <p className="font-display text-base font-extrabold text-royal sm:text-lg">Consulte o preço no WhatsApp</p>
          )}
        </div>
      </div>
    </button>
  )
}

function Gallery({ kit }: { kit: KitOption }) {
  const images = [{ url: kit.image, altText: `Kit completo Veipar ${kit.pieces} peças` }, ...(kit.product?.images.slice(1, 5) ?? [])]
  const [active, setActive] = useState(0)
  const current = images[Math.min(active, images.length - 1)]
  return (
    <div>
      <div className="relative aspect-square overflow-hidden rounded-[var(--radius-card)] bg-white shadow-soft">
        <Image key={current.url} src={current.url} alt={current.altText ?? ''} fill priority sizes="(min-width: 768px) 50vw, 100vw" className="object-cover" />
      </div>
      {images.length > 1 && (
        <div className="mt-3 grid grid-cols-5 gap-2">
          {images.map((img, i) => (
            <button key={img.url} type="button" onClick={() => setActive(i)} aria-label={`Ver foto ${i + 1}`}
              className={`relative aspect-square overflow-hidden rounded-xl bg-white ${i === active ? 'ring-2 ring-royal' : 'opacity-70 hover:opacity-100'}`}>
              <Image src={img.url} alt="" fill sizes="100px" className="object-cover" />
            </button>
          ))}
        </div>
      )}
    </div>
  )
}

// Topo da landing no formato de página de produto: galeria à esquerda (só no computador);
// título, as duas opções e o bloco de compra à direita.
export function KitPicker({ kits, swap }: { kits: KitOption[]; swap?: { href: string; label: string } }) {
  const single = kits.length === 1
  const [handle, setHandle] = useState(kits[kits.length - 1].handle)
  const kit = kits.find((k) => k.handle === handle) ?? kits[0]

  return (
    <div className="grid grid-cols-1 gap-8 md:grid-cols-2 lg:gap-14">
      <div className="hidden md:block">
        <div className="sticky top-24">
          <Gallery key={kit.handle} kit={kit} />
        </div>
      </div>

      <div>
        {/* No celular este bloco ocupa a primeira tela inteira, com as duas opções à vista. */}
        <div className={`flex flex-col md:min-h-0 ${single ? '' : 'min-h-[calc(100svh-8rem)]'}`}>
          <div className="flex flex-wrap items-center gap-2">
            <span className="-skew-x-6 bg-royal px-3 py-1 font-display text-xs font-extrabold uppercase italic tracking-wide text-white">
              Faça você mesmo
            </span>
            <span className="rounded-full bg-ice px-3 py-1 text-xs font-semibold text-royal">Patenteado · 100% original</span>
          </div>
          <h1 className="mt-3 font-display text-[1.9rem] font-extrabold leading-[1.05] tracking-tight md:text-5xl">
            {single ? (
              <>
                Kit completo <span className="text-royal">{kits[0].pieces} peças</span> para vedar o seu telhado
              </>
            ) : (
              <>
                Kit completo para <span className="text-royal">vedar os parafusos</span> do seu telhado
              </>
            )}
          </h1>
          <p className="mt-2.5 text-[15px] leading-snug text-muted md:mt-4 md:text-lg">
            Protetores Veipar, pistola, PU, escova de aço e bico injetor de brinde. Chega tudo numa caixa: é só abrir e instalar.
          </p>

          <p className="mt-5 text-xs font-bold uppercase tracking-[0.18em] text-navy">{single ? 'O seu kit' : 'Escolha o seu kit'}</p>
          <div role="radiogroup" aria-label="Escolha o seu kit" className="mt-3 flex flex-col gap-3.5">
            {kits.map((k) => (
              <OptionCard key={k.handle} kit={k} selected={k.handle === handle} onSelect={() => setHandle(k.handle)} />
            ))}
          </div>
          {swap && (
            <Link href={swap.href} className="mt-3 text-center text-sm font-semibold text-royal underline-offset-4 hover:underline md:text-left">
              {swap.label} →
            </Link>
          )}
          <a href="#comprar" className={`mt-auto ${single ? 'hidden' : 'flex'} items-center justify-center gap-1 pt-4 text-xs font-semibold text-muted md:hidden`}>
            Role para ver o frete e os detalhes <span aria-hidden>↓</span>
          </a>
        </div>

        <div id="comprar" className="mt-6 scroll-mt-24 rounded-[var(--radius-card)] bg-surface p-5 shadow-soft md:p-6">
          <p className="text-xs font-bold uppercase tracking-[0.18em] text-royal">Você escolheu</p>
          <p className="mt-1 font-display text-xl font-bold">Kit completo {kit.pieces} peças</p>
          {/* key: ao trocar de kit o bloco de compra recomeça com quantidade 1. */}
          {kit.product ? (
            <AddToCart key={kit.handle} name={kit.product.title} options={kit.product.options} variants={kit.product.variants.nodes} />
          ) : (
            <>
              <a href={pedirLink(kit)} target="_blank" rel="noopener"
                className="btn-shine mt-5 flex items-center justify-center gap-2 rounded-2xl bg-royal px-5 py-4 font-semibold text-white transition hover:bg-navy-2">
                <IconWhatsApp className="h-5 w-5" /> Pedir pelo WhatsApp
              </a>
              {/* Mesma barra fixa do celular que a compra normal tem. */}
              <div className="fixed inset-x-0 bottom-0 z-30 flex items-center gap-3 border-t border-border bg-white p-3 pb-[max(0.75rem,env(safe-area-inset-bottom))] md:hidden">
                <p className="min-w-0 truncate font-display font-bold">Kit {kit.pieces} peças</p>
                <a href={pedirLink(kit)} target="_blank" rel="noopener" className="ml-auto flex items-center gap-2 rounded-2xl bg-royal px-5 py-3 font-semibold text-white">
                  <IconWhatsApp className="h-5 w-5" /> Pedir agora
                </a>
              </div>
            </>
          )}
        </div>

        <ul className="mt-4 grid grid-cols-3 gap-2 text-center text-[11px] font-semibold md:text-xs">
          {['Envio para todo o Brasil', 'Pagamento seguro', 'Suporte no WhatsApp'].map((t) => (
            <li key={t} className="rounded-2xl bg-white p-3 shadow-soft">{t}</li>
          ))}
        </ul>
      </div>
    </div>
  )
}
