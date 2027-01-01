import { createContext, useContext, useEffect, useState } from 'react'
import { useNavigate } from 'react-router-dom'
import { signOutSession, supabase } from './supabase'

const AuthContext = createContext(null)

export function AuthProvider({ children }) {
  const [session, setSession] = useState(null)
  const [loading, setLoading] = useState(true)
  const [signingOut, setSigningOut] = useState(false)
  const [signOutWarning, setSignOutWarning] = useState('')
  const navigate = useNavigate()

  useEffect(() => {
    supabase.auth.getSession().then(({ data }) => {
      setSession(data.session)
      setLoading(false)
    })
    const { data: sub } = supabase.auth.onAuthStateChange((event, s) => {
      setSession(s)
      if (event === 'SIGNED_IN') setSignOutWarning('')
    })
    return () => sub.subscription.unsubscribe()
  }, [])

  const signOut = async () => {
    if (signingOut) return
    setSigningOut(true)
    setSignOutWarning('')
    try {
      const revoked = await signOutSession()
      if (!revoked) {
        setSignOutWarning('Signed out of this browser. We could not confirm sign-out on other devices.')
      }
      navigate('/', { replace: true })
    } catch {
      setSignOutWarning('We could not confirm sign-out in this browser. Please try again.')
    } finally {
      setSigningOut(false)
    }
  }

  return (
    <AuthContext.Provider value={{ session, user: session?.user ?? null, loading, signOut, signingOut, signOutWarning }}>
      {children}
    </AuthContext.Provider>
  )
}

export const useAuth = () => useContext(AuthContext)
