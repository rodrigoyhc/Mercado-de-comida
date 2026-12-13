import {
  createContext,
  useCallback,
  useContext,
  useMemo,
  useState,
} from 'react';

const TOKEN_KEY = 'questa_token';
const USER_KEY = 'questa_user';

const AuthContext = createContext(null);

function readStoredSession() {
  try {
    const token = localStorage.getItem(TOKEN_KEY);
    const rawUser = localStorage.getItem(USER_KEY);
    if (!token || !rawUser) {
      return { token: null, user: null };
    }
    const parsedUser = JSON.parse(rawUser);
    if (!parsedUser || typeof parsedUser !== 'object') {
      return { token: null, user: null };
    }
    return { token, user: parsedUser };
  } catch {
    return { token: null, user: null };
  }
}

export function AuthProvider({ children }) {
  // TODO(security): Siguiendo informacion2.txt, el JWT se persiste en localStorage porque el backend
  // entrega el token en el cuerpo JSON. En producción migrar a cookies HttpOnly; Secure; SameSite=Lax.
  const [session, setSession] = useState(() => readStoredSession());

  const loginSession = useCallback((authResponse) => {
    if (!authResponse?.token || !authResponse?.user) return;
    const safeUser = {
      id: authResponse.user.id,
      nombre: authResponse.user.nombre,
      username: authResponse.user.username,
      role: authResponse.user.role,
    };

    try {
      localStorage.setItem(TOKEN_KEY, authResponse.token);
      localStorage.setItem(USER_KEY, JSON.stringify(safeUser));
    } catch {
      // Continuar con sesión en memoria si localStorage falla
    }

    setSession({ token: authResponse.token, user: safeUser });
  }, []);

  const logout = useCallback(() => {
    try {
      localStorage.removeItem(TOKEN_KEY);
      localStorage.removeItem(USER_KEY);
    } catch {
      // Ignorar errores de almacenamiento al limpiar sesión
    }
    setSession({ token: null, user: null });
    window.location.assign('/');
  }, []);

  const value = useMemo(
    () => ({
      user: session.user,
      token: session.token,
      isAuthenticated: Boolean(session.token && session.user),
      isAdmin: session.user?.role === 'admin',
      loginSession,
      logout,
    }),
    [session.user, session.token, loginSession, logout]
  );

  return <AuthContext.Provider value={value}>{children}</AuthContext.Provider>;
}

export function useAuth() {
  const ctx = useContext(AuthContext);
  if (!ctx) {
    throw new Error('useAuth debe utilizarse dentro de AuthProvider');
  }
  return ctx;
}
