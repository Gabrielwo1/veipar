import Image from 'next/image'
import { Suspense } from 'react'
import { PatentStrip } from '@/components/home/patent-banner'
import { SectionTitle } from '@/components/home/section-title'
import Link from 'next/link'
import { KitPicker, type KitOption } from '@/components/kit/kit-picker'
import { IconPlus, IconWhatsApp } from '@/components/ui/icons'
import { Reveal } from '@/components/ui/reveal'
import { whatsappLink } from '@/lib/brand'
import { getProduct } from '@/lib/shopify'

// Produtos da Shopify por trás de cada kit. Preço, estoque e variante vêm de lá.
export const KITS: Omit<KitOption, 'product'>[] = [
  { handle: 'kit-completo-500-pecas', pieces: 500, pu: 5, bicos: 1, image: '/img/kit/kit-500.jpg' },
  { handle: 'kit-completo-1000-pecas', pieces: 1000, pu: 10, bicos: 2, image: '/img/kit/kit-1000.jpg', badge: 'Mais completo' },
]

const included = (one?: Omit<KitOption, 'product'>) => [
  {
    title: 'Protetores Veipar',
    tag: one ? `${one.pieces} peças` : '500 ou 1000 peças',
    text: 'A tampa de aço Galvalume AZ 150 que cobre a cabeça do parafuso e protege a borracha de vedação do sol e da chuva. Tem cavidade na aba que guarda o PU.',
  },
  {
    title: 'Pistola aplicadora',
    tag: '1 unidade',
    text: 'Encaixe o tubo de PU e aperte o gatilho: o selante sai na medida, sem sujeira e sem desperdício.',
  },
  {
    title: 'Tubos de PU',
    tag: one ? `${one.pu} tubos` : '5 ou 10 tubos',
    text: 'O selante de poliuretano que cola o protetor no telhado e veda a volta do parafuso.',
  },
  {
    title: 'Escova de aço',
    tag: '1 unidade',
    text: 'Vai na furadeira e tira a sujeira e a ferrugem solta ao redor do parafuso, para o PU grudar firme.',
  },
  {
    title: 'Bico injetor Veipar',
    tag: one && one.bicos > 1 ? `${one.bicos} de brinde` : 'De brinde',
    text: 'Patenteado e feito para o protetor: rosqueia no tubo e enche a cavidade da tampa de forma rápida e por igual.',
  },
]

const STEPS = [
  { title: 'Limpe', text: 'Passe a escova de aço com a furadeira ao redor do parafuso. Superfície limpa, PU que gruda.', image: '/img/kit/limpando.jpg' },
  { title: 'Encha', text: 'Com a pistola e o bico injetor, encha a cavidade do protetor com PU, do jeito que o Veimar, criador da Veipar, faz.', image: '/img/kit/veimar-pu.jpg', alt: 'Veimar Alves, criador da Veipar, aplicando PU com a pistola no telhado' },
  { title: 'Encaixe', text: 'Coloque o protetor sobre o parafuso e dê uma leve girada para espalhar o PU e vedar.', image: '/img/kit/instalando.jpg' },
  { title: 'Pronto', text: 'Parafuso coberto e vedado, com a borracha protegida do sol e da chuva.', image: '/img/kit/resultado.jpg' },
]

const questions = (one?: Omit<KitOption, 'product'>) => [
  {
    q: 'Preciso comprar mais alguma coisa?',
    a: 'Para colar e vedar, não: protetores, pistola, PU, escova e bico injetor vêm no kit. A única ferramenta que você usa da sua casa é uma furadeira, para girar a escova de aço.',
  },
  {
    q: 'Serve para o meu telhado?',
    a: 'O protetor do kit é para telha metálica trapezoidal de aço. Se a sua telha for ondulada ou se ficou em dúvida, mande uma foto no WhatsApp que a gente confirma.',
  },
  {
    q: one ? `${one.pieces} peças dão para o meu telhado?` : 'Kit de 500 ou de 1000?',
    a: `Vai um protetor em cada parafuso. Conte (ou estime) quantos parafusos tem o seu telhado e escolha o kit que cobre essa quantidade. ${
      one?.pieces === 500
        ? 'Se passar de 500, veja o kit de 1000 peças.'
        : 'Para telhados grandes, obras e revenda, o kit de 1000 é o mais indicado.'
    }`,
  },
  {
    q: 'É difícil de instalar?',
    a: 'Não. São três gestos por parafuso: limpar, encher o protetor com PU e encaixar com uma leve girada. Não precisa de ferramenta especial nem de profissional.',
  },
  {
    q: 'Vocês entregam na minha cidade?',
    a: 'Enviamos para todo o Brasil. Digite o seu CEP no bloco de compra, lá em cima, para ver o prazo e o valor do frete.',
  },
]

async function Picker({ list, other }: { list: Omit<KitOption, 'product'>[]; other?: Omit<KitOption, 'product'> }) {
  const products = await Promise.all(list.map((k) => getProduct(k.handle)))
  const kits = list.map((k, i) => {
    const p = products[i]
    return { ...k, product: p ? { title: p.title, options: p.options, variants: p.variants, images: p.images.nodes } : null }
  })
  return (
    <KitPicker
      kits={kits}
      swap={other && { href: kitHref(other.pieces), label: `Prefere o kit de ${other.pieces} peças? Ver o kit ${other.pieces}` }}
    />
  )
}

export const kitHref = (pieces: number) => `/kit-completo/${pieces}`

const Tick = () => (
  <span className="flex h-6 w-6 shrink-0 items-center justify-center rounded-full bg-royal text-white">
    <svg viewBox="0 0 24 24" className="h-3.5 w-3.5" fill="none" stroke="currentColor" strokeWidth={3.5}>
      <path d="M5 12l5 5 9-10" strokeLinecap="round" strokeLinejoin="round" />
    </svg>
  </span>
)

// Landing do kit completo. Com `pieces`, mostra só aquele kit (um link por produto);
// sem, mostra os dois para escolher.
export function KitLanding({ pieces }: { pieces?: number }) {
  const one = KITS.find((k) => k.pieces === pieces)
  const list = one ? [one] : KITS
  const other = one && KITS.find((k) => k !== one)
  return (
    <>
      <section id="topo" className="mx-auto max-w-7xl scroll-mt-24 px-4 pt-4 md:pt-10">
        <Suspense fallback={<div className="h-[80svh] animate-pulse rounded-[2rem] bg-white" />}>
          <Picker list={list} other={other} />
        </Suspense>
      </section>

      {/* Tudo numa caixa só */}
      <section className="mx-auto max-w-7xl px-4 pt-24">
        <div className="grid grid-cols-1 items-center gap-10 md:grid-cols-2 lg:gap-16">
          <Reveal>
            <div className="relative aspect-[4/3] overflow-hidden rounded-[var(--radius-card)] shadow-lift">
              <Image src="/img/kit/bancada.jpg" alt="Kit completo Veipar sobre a bancada: caixa de protetores, pistola, tubos de PU, escova e bicos injetores" fill sizes="(min-width: 768px) 50vw, 100vw" className="object-cover" />
            </div>
          </Reveal>
          <div>
            <SectionTitle eyebrow="Feito para fazer em casa" title={<>Não precisa de mais nada. <span className="text-royal">Só do kit.</span></>} />
            <Reveal delay={0.1}>
              <div className="mt-5 space-y-4 text-base text-muted md:text-lg">
                <p>
                  A goteira em volta do parafuso quase sempre começa na borracha de vedação, que resseca com o sol e deixa a água passar.
                  O protetor Veipar cobre a cabeça do parafuso, protege essa borracha e fecha a passagem da água com PU.
                </p>
                <p>
                  Para fazer esse serviço você teria que sair atrás de protetor, PU, pistola, escova e bico. No kit completo vem tudo junto:
                  você recebe em casa, sobe no telhado e resolve no mesmo dia.
                </p>
              </div>
            </Reveal>
            <Reveal delay={0.15}>
              <ul className="mt-6 grid grid-cols-2 gap-3 text-sm font-semibold">
                {['Sem ir à loja de material', 'Sem chamar profissional', 'Sem ferramenta especial', 'Chega pronto para usar'].map((t) => (
                  <li key={t} className="flex items-center gap-2 rounded-2xl bg-white p-3 shadow-soft">
                    <Tick /> {t}
                  </li>
                ))}
              </ul>
            </Reveal>
          </div>
        </div>
      </section>

      {/* O que vem no kit */}
      <section className="mx-auto max-w-7xl px-4 pt-24">
        <SectionTitle center eyebrow="O que vem na caixa" title="Cada peça tem uma função" text={`Cinco itens que trabalham juntos, do parafuso sujo ao telhado vedado.${one ? ` Tudo isso no kit de ${one.pieces} peças.` : ''}`} />
        <div className="mt-10 grid grid-cols-1 items-start gap-8 lg:grid-cols-[1.1fr_1fr] lg:gap-12">
          <Reveal>
            <div className="relative aspect-[4/3] overflow-hidden rounded-[var(--radius-card)] bg-ice shadow-soft">
              <Image src="/img/kit/conjunto.jpg" alt="Itens do kit completo Veipar vistos de cima" fill sizes="(min-width: 1024px) 55vw, 100vw" className="object-cover" />
            </div>
          </Reveal>
          <ol className="space-y-3">
            {included(one).map((item, i) => (
              <Reveal key={item.title} delay={i * 0.06}>
                <li className="flex gap-4 rounded-[var(--radius-card)] bg-surface p-4 shadow-soft">
                  <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full bg-ice font-display text-lg font-extrabold text-royal">{i + 1}</span>
                  <div>
                    <div className="flex flex-wrap items-center gap-2">
                      <h3 className="font-display text-lg font-bold">{item.title}</h3>
                      <span className={`rounded-full px-2 py-0.5 text-[11px] font-bold uppercase ${i === 4 ? 'bg-[#ffd400] text-navy' : 'bg-ice text-royal'}`}>
                        {item.tag}
                      </span>
                    </div>
                    <p className="mt-1 text-sm text-muted">{item.text}</p>
                  </div>
                </li>
              </Reveal>
            ))}
          </ol>
        </div>
      </section>

      {/* Passo a passo */}
      <section className="mx-auto max-w-7xl px-4 pt-24">
        <SectionTitle center eyebrow="Passo a passo" title="Do kit ao telhado vedado" text="Em cada parafuso você repete os mesmos gestos. Depois do primeiro, vira rotina." />
        <ol className="mt-10 grid grid-cols-2 gap-3 md:gap-5 lg:grid-cols-4">
          {STEPS.map((s, i) => (
            <Reveal key={s.title} delay={i * 0.1}>
              <li className="h-full overflow-hidden rounded-[var(--radius-card)] bg-surface shadow-soft">
                <div className="relative aspect-square">
                  <Image src={s.image} alt={s.alt ?? s.title} fill sizes="(min-width: 1024px) 25vw, 50vw" className="object-cover" />
                  <span className="absolute left-3 top-3 flex h-9 w-9 items-center justify-center rounded-full bg-white font-display text-lg font-extrabold text-royal shadow-lift">
                    {i + 1}
                  </span>
                </div>
                <div className="p-3 md:p-5">
                  <h3 className="font-display text-lg font-bold md:text-xl">{s.title}</h3>
                  <p className="mt-1 text-xs text-muted md:text-sm">{s.text}</p>
                </div>
              </li>
            </Reveal>
          ))}
        </ol>
      </section>

      {/* Dúvidas */}
      <section className="mx-auto grid max-w-7xl grid-cols-1 gap-10 px-4 pt-24 md:grid-cols-[1fr_1.4fr]">
        <div>
          <SectionTitle eyebrow="Dúvidas sobre o kit" title="Antes de comprar" />
          <Reveal delay={0.1}>
            <a href={whatsappLink('Olá! Tenho uma dúvida sobre o kit completo Veipar.')} target="_blank" rel="noopener"
              className="mt-6 inline-flex items-center gap-2 rounded-full bg-navy px-6 py-3 font-semibold text-white transition hover:bg-royal">
              <IconWhatsApp className="h-5 w-5" /> Tirar dúvida no WhatsApp
            </a>
          </Reveal>
        </div>
        <div className="space-y-3">
          {questions(one).map(({ q, a }) => (
            <details key={q} className="group rounded-[var(--radius-card)] bg-surface p-5 shadow-soft">
              <summary className="flex cursor-pointer list-none items-center justify-between gap-4 font-display text-lg font-bold">
                {q}
                <IconPlus className="h-5 w-5 shrink-0 text-royal transition group-open:rotate-45" />
              </summary>
              <p className="mt-3 text-muted">{a}</p>
            </details>
          ))}
        </div>
      </section>

      <section className="mx-auto max-w-7xl px-4 pt-16">
        <PatentStrip />
      </section>

      {/* Fechamento: volta para a escolha no topo */}
      <section className="mx-auto max-w-7xl px-4 pb-28 pt-16 md:pb-24">
        <div className="relative isolate overflow-hidden rounded-[2rem] bg-navy px-6 py-12 text-center text-white md:py-16">
          <Image src="/img/kit/bancada.jpg" alt="" fill sizes="100vw" className="-z-10 object-cover opacity-20" />
          <p className="text-xs font-bold uppercase tracking-[0.2em] text-cyan">Faça você mesmo</p>
          <h2 className="mx-auto mt-2 max-w-2xl font-display text-3xl font-extrabold md:text-5xl">Seu telhado vedado, com tudo numa caixa só</h2>
          <a href="#topo" className="btn-shine mt-8 inline-flex items-center gap-2 rounded-full bg-cyan px-8 py-4 font-semibold text-navy transition hover:bg-white">
            {one ? `Comprar o kit ${one.pieces} peças` : 'Escolher meu kit'}
          </a>
          {other && (
            <Link href={kitHref(other.pieces)} className="mt-4 block text-sm font-semibold text-white/70 underline-offset-4 hover:underline">
              Ver o kit de {other.pieces} peças
            </Link>
          )}
        </div>
      </section>
    </>
  )
}
