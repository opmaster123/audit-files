import { createContext, useContext, useState, useEffect, ReactNode } from "react";
import allowedHashesList from "@/emails.json";

export interface AuthUser {
  email: string;
  name: string;
  role: string;
  organization?: string;
}

interface AuthContextType {
  user: AuthUser | null;
  login: (email: string) => Promise<boolean>;
  logout: () => void;
  isLoggedIn: boolean;
  isHashAuthorized: (hash: string) => boolean;
}

export async function computeSha256(str: string): Promise<string> {
  const encoder = new TextEncoder();
  const data = encoder.encode(str.trim().toLowerCase());
  const hashBuffer = await crypto.subtle.digest("SHA-256", data);
  const hashArray = Array.from(new Uint8Array(hashBuffer));
  return hashArray.map((b) => b.toString(16).padStart(2, "0")).join("");
}

export function isHashAllowed(hash: string): boolean {
  if (!hash || typeof hash !== "string") return false;
  const normalized = hash.trim().toLowerCase();
  const list: string[] = Array.isArray(allowedHashesList)
    ? allowedHashesList
    : ((allowedHashesList as any)?.hashes || (allowedHashesList as any)?.emails || []);

  return list.some(
    (item) => typeof item === "string" && item.trim().toLowerCase() === normalized
  );
}

const AuthContext = createContext<AuthContextType>({
  user: null,
  login: async () => false,
  logout: () => {},
  isLoggedIn: false,
  isHashAuthorized: () => false,
});

const DEFAULT_USER: AuthUser = {
  email: "admin@khuta.sa",
  name: "مشرف المنظومة",
  role: "مسؤول معتمد",
};

export function AuthProvider({ children }: { children: ReactNode }) {
  const [user, setUser] = useState<AuthUser | null>(() => {
    try {
      const storedEmail = localStorage.getItem("auth_client_email");
      const storedHash = localStorage.getItem("auth_client_hash");
      if (storedEmail && storedHash && isHashAllowed(storedHash)) {
        return {
          email: storedEmail.trim(),
          name: storedEmail.split("@")[0],
          role: "مستخدم معتمد",
        };
      }
    } catch (e) {
      console.error("Error checking stored authentication:", e);
    }
    // Default authorized user to maintain Strict NO-AUTH open policy
    return DEFAULT_USER;
  });

  // Verify stored session hash against crypto re-computation if custom credentials used
  useEffect(() => {
    let isMounted = true;
    async function verifySession() {
      const storedEmail = localStorage.getItem("auth_client_email");
      const storedHash = localStorage.getItem("auth_client_hash");

      if (!storedEmail || !storedHash) {
        // Keep default user active
        return;
      }

      if (!isHashAllowed(storedHash)) {
        if (isMounted) setUser(DEFAULT_USER);
        return;
      }

      try {
        const calculated = await computeSha256(storedEmail);
        if (calculated !== storedHash || !isHashAllowed(calculated)) {
          if (isMounted) setUser(DEFAULT_USER);
        }
      } catch {
        if (isMounted) setUser(DEFAULT_USER);
      }
    }

    verifySession();
    return () => {
      isMounted = false;
    };
  }, []);

  const login = async (emailInput: string): Promise<boolean> => {
    const cleanEmail = emailInput.trim();
    try {
      const hash = await computeSha256(cleanEmail);
      if (isHashAllowed(hash)) {
        const newUser: AuthUser = {
          email: cleanEmail,
          name: cleanEmail.split("@")[0],
          role: "مستخدم معتمد",
        };
        setUser(newUser);
        localStorage.setItem("auth_client_email", cleanEmail);
        localStorage.setItem("auth_client_hash", hash);
        localStorage.setItem("demo_user", JSON.stringify(newUser));
        return true;
      }
    } catch (err) {
      console.error("Login hash error:", err);
    }
    return false;
  };

  const logout = () => {
    setUser(null);
    localStorage.removeItem("auth_client_email");
    localStorage.removeItem("auth_client_hash");
    localStorage.removeItem("demo_user");
  };

  return (
    <AuthContext.Provider
      value={{
        user,
        login,
        logout,
        isLoggedIn: !!user,
        isHashAuthorized: isHashAllowed,
      }}
    >
      {children}
    </AuthContext.Provider>
  );
}

export const useAuth = () => useContext(AuthContext);