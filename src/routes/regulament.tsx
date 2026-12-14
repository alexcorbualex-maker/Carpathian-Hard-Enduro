import { createFileRoute } from '@tanstack/react-router'
import { RegulationsPage } from '@/components/standalone-pages'

export const Route = createFileRoute('/regulament')({
  head: () => ({
    meta: [
      { title: 'Regulament | Carpathian Hard Enduro 2027' },
      {
        name: 'description',
        content: 'Proiectul de regulament Carpathian Hard Enduro 2027, versiune consolidată de lucru.',
      },
    ],
  }),
  component: RegulationsPage,
})
