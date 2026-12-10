import type { Metadata } from 'next'
import { KitLanding } from '@/components/kit/kit-landing'

export const metadata: Metadata = {
  title: 'Kit completo Veipar · Faça você mesmo',
  description:
    'Protetores de parafuso Veipar, pistola aplicadora, tubos de PU, escova de aço e bico injetor de brinde. Escolha o kit de 500 ou 1000 peças e instale você mesmo.',
  openGraph: { images: ['/img/kit/kit-1000.jpg'] },
}

export default function KitCompletoPage() {
  return <KitLanding />
}
