import type { Metadata } from 'next'
import { KitLanding } from '@/components/kit/kit-landing'

export const metadata: Metadata = {
  title: 'Kit completo Veipar 1000 peças · Faça você mesmo',
  description:
    '1000 protetores de parafuso Veipar, pistola aplicadora, 10 tubos de PU, escova de aço e 2 bicos injetores de brinde. Tudo para vedar os parafusos do seu telhado.',
  openGraph: { images: ['/img/kit/kit-1000.jpg'] },
}

export default function Kit1000Page() {
  return <KitLanding pieces={1000} />
}
