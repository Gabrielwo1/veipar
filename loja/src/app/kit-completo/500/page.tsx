import type { Metadata } from 'next'
import { KitLanding } from '@/components/kit/kit-landing'

export const metadata: Metadata = {
  title: 'Kit completo Veipar 500 peças · Faça você mesmo',
  description:
    '500 protetores de parafuso Veipar, pistola aplicadora, 5 tubos de PU, escova de aço e 1 bico injetor de brinde. Tudo para vedar os parafusos do seu telhado.',
  openGraph: { images: ['/img/kit/kit-500.jpg'] },
}

export default function Kit500Page() {
  return <KitLanding pieces={500} />
}
