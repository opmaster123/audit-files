import {
  createContext,
  useCallback,
  useContext,
  useEffect,
  useState,
  type ReactNode,
} from "react";
import type {
  AuthUser as BaseAuthUser,
  LoginCredentials,
  RegisterProfile,
} from "@shared/dtos-and-types/auth";

export interface AuthUser extends BaseAuthUser {
  name: string;
  role: string;
  organization?: string;
}

interface AuthContextType {
  user: AuthUser | null;
  loading: boolean;
  isLoggedIn: boolean;
  login: (credentials: LoginCredentials) => Promise<void>;
  register: (data: RegisterProfile) => Promise<void>;
  logout: () => Promise<void>;
  refreshUser: () => Promise<AuthUser | null>;
}

function hydrateUser(raw: BaseAuthUser): AuthUser {
  const fullName = `${raw.firstName ?? ""} ${raw.lastName ?? ""}`.trim();
  return {
    ...raw,
    paid: Boolean(raw.paid),
    name: fullName || raw.email,
    role: raw.jobTitle || "",
    organization: raw.company || undefined,
  };
}

async function extractErrorMessage(
  res: Response,
  fallback: string,
): Promise<string> {
  try {
    const body = await res.json();
    if (Array.isArray(body?.message) && body.message.length > 0) {
      return String(body.message[0]);
    }
    if (typeof body?.message === "string" && body.message.trim()) {
      return body.message;
    }
  } catch {
    // Ignore non-JSON error responses
  }
  return fallback;
}

const AuthContext = createContext<AuthContextType>({
  user: null,
  loading: true,
  isLoggedIn: false,
  login: async () => {},
  register: async () => {},
  logout: async () => {},
  refreshUser: async () => null,
});

export function AuthProvider({ children }: { children: ReactNode }) {
  const [user, setUser] = useState<AuthUser | null>(null);
  const [loading, setLoading] = useState<boolean>(true);

  const refreshUser = useCallback(async (): Promise<AuthUser | null> => {
    try {
      const res = await fetch("/api/auth/me", { credentials: "include" });
      if (!res.ok) {
        setUser(null);
        return null;
      }
      const text = await res.text();
      if (!text) {
        setUser(null);
        return null;
      }
      const raw = JSON.parse(text) as BaseAuthUser | null;
      if (!raw || !raw.id) {
        setUser(null);
        return null;
      }
      const hydrated = hydrateUser(raw);
      setUser(hydrated);
      return hydrated;
    } catch {
      setUser(null);
      return null;
    }
  }, []);

  useEffect(() => {
    let active = true;
    (async () => {
      await refreshUser();
      if (active) setLoading(false);
    })();
    return () => {
      active = false;
    };
  }, [refreshUser]);

  const login = useCallback(
    async (credentials: LoginCredentials): Promise<void> => {
      const res = await fetch("/api/auth/login", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        credentials: "include",
        body: JSON.stringify(credentials),
      });

      if (!res.ok) {
        const message = await extractErrorMessage(
          res,
          "تعذر تسجيل الدخول، يرجى التحقق من البيانات",
        );
        throw new Error(message);
      }

      await refreshUser();
    },
    [refreshUser],
  );

  const register = useCallback(
    async (data: RegisterProfile): Promise<void> => {
      const res = await fetch("/api/auth/register", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        credentials: "include",
        body: JSON.stringify(data),
      });

      if (!res.ok) {
        const message = await extractErrorMessage(
          res,
          "تعذر إنشاء الحساب، يرجى المحاولة مرة أخرى",
        );
        throw new Error(message);
      }

      await refreshUser();
    },
    [refreshUser],
  );

  const logout = useCallback(async (): Promise<void> => {
    try {
      await fetch("/api/auth/logout", {
        method: "POST",
        credentials: "include",
      });
    } finally {
      setUser(null);
    }
  }, []);

  return (
    <AuthContext.Provider
      value={{
        user,
        loading,
        isLoggedIn: Boolean(user),
        login,
        register,
        logout,
        refreshUser,
      }}
    >
      {children}
    </AuthContext.Provider>
  );
}

export const useAuth = () => useContext(AuthContext);
