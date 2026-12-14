import { createFileRoute } from '@tanstack/react-router'
import { RegistrationPage } from '@/components/standalone-pages'

export const Route = createFileRoute('/inscriere')({
  head: () => ({
    meta: [
      { title: 'Înscriere | Carpathian Hard Enduro 2027' },
      {
        name: 'description',
        content: 'Formularul online de înscriere Carpathian Hard Enduro 2027, găzduit de Google Forms.',
      },
    ],
  }),
  component: RegistrationPage,
})
