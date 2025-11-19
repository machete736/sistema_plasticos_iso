'use client'

import { useSearchParams, useRouter, usePathname } from 'next/navigation'
import { useEffect } from 'react'
import { toast } from 'sonner'

export default function ToastListener() {
  const searchParams = useSearchParams()
  const pathname = usePathname()
  const router = useRouter()

  useEffect(() => {
    const successMessage = searchParams.get('success')
    const errorMessage = searchParams.get('error')

    if (successMessage) {
      // 1. Mostrar el mensaje de éxito (Verde)
      toast.success(successMessage, {
        style: { background: '#dcfce7', color: '#166534', border: '1px solid #86efac' }
      })
      
      // 2. Limpiar la URL para que no salga de nuevo si recarga
      router.replace(pathname)
    }

    if (errorMessage) {
      // 1. Mostrar el mensaje de error (Rojo)
      toast.error(errorMessage, {
        style: { background: '#fee2e2', color: '#991b1b', border: '1px solid #fca5a5' }
      })
      router.replace(pathname)
    }
  }, [searchParams, pathname, router])

  return null // Este componente no renderiza nada visualmente
}