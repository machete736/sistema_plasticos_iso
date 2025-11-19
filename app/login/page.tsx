// admin-panel/app/login/page.tsx
'use client' 

// 🚨 CORRECCIÓN 1: Importar el hook con el nuevo nombre: useActionState
import { useActionState } from 'react'

import { signIn } from "./actions"

// Estado inicial para useFormState
const initialState = {
    error: undefined as string | undefined, 
}

export default function LoginPage() {
  // 🚨 CORRECCIÓN 2: Usar el hook con el nuevo nombre: useActionState
  const [state, formAction] = useActionState(signIn, initialState)

  return (
    <div className="min-h-screen flex items-center justify-center">
      <form action={formAction} className="flex flex-col gap-4 p-6 border rounded-xl w-80 shadow-lg bg-white">

        <h1 className="text-2xl font-bold text-gray-800 text-center">
          Acceso al Panel ISO
        </h1>

        <input type="email" name="email" placeholder="Correo Electrónico" required className="border p-2 rounded" />
        <input type="password" name="password" placeholder="Contraseña" required className="border p-2 rounded" />

        {state.error && (
            <p className="text-red-600 text-sm font-medium border border-red-200 p-2 rounded bg-red-50">
                {state.error}
            </p>
        )}

        <button type="submit" className="bg-blue-600 text-white p-2 rounded hover:bg-blue-700 font-semibold">
          Entrar
        </button>

      </form>
    </div>
  )
}