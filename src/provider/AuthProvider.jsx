import { useState, useEffect, useCallback } from "react";
import { AuthContext } from "../context/AuthContext";
import api from "../utils/api";

export default function AuthProvider({ children }) {
  const [user, setUser] = useState(() => {
    try {
      const stored = localStorage.getItem("user");
      return stored ? JSON.parse(stored) : null;
    } catch {
      return null;
    }
  });
  const [accessToken, setAccessToken] = useState(() =>
    localStorage.getItem("accessToken")
  );
  const [refreshToken, setRefreshToken] = useState(() =>
    localStorage.getItem("refreshToken")
  );
  const [isLoading, setIsLoading] = useState(true);

  // Sync session on mount if token exists
  useEffect(() => {
    const verifySession = async () => {
      const token = localStorage.getItem("accessToken");
      if (!token) {
        setIsLoading(false);
        return;
      }
      try {
        const res = await api.get("/auth/me");
        const userData = res.data?.user || res.data;
        if (userData?.id) {
          setUser(userData);
          localStorage.setItem("user", JSON.stringify(userData));
        }
      } catch {
        // If verify fails, tokens might be expired, let interceptor handle or keep local
      } finally {
        setIsLoading(false);
      }
    };

    verifySession();
  }, []);

  const saveAuthSession = useCallback((userData, access, refresh) => {
    setUser(userData);
    setAccessToken(access);
    setRefreshToken(refresh);
    localStorage.setItem("user", JSON.stringify(userData));
    localStorage.setItem("accessToken", access);
    localStorage.setItem("refreshToken", refresh);
  }, []);

  const login = async (email, password) => {
    try {
      const res = await api.post("/auth/login", { email, password });
      const { user: userData, accessToken: access, refreshToken: refresh } = res.data;
      saveAuthSession(userData, access, refresh);
      return res.data;
    } catch (err) {
      // Offline fallback for demo accounts when backend server is offline
      if (!err.response && (email === "attendee@eventlws.com" || email === "organizer@eventlws.com")) {
        const isOrganizer = email === "organizer@eventlws.com";
        const mockUser = {
          id: isOrganizer ? 1 : 2,
          name: isOrganizer ? "Reactive Accelerator Community" : "Akash Ahmed",
          email,
          role: isOrganizer ? "organizer" : "attendee",
          avatar: isOrganizer ? "assets/images/sumit-saha.jpg" : "",
          bio: isOrganizer
            ? "Leading tech learning and engineering accelerator in Bangladesh."
            : "Frontend developer enthusiastic about modern React ecosystem.",
          website: isOrganizer ? "https://learnwithsumit.com" : "https://github.com/akashusr",
        };
        const mockToken = "mock_jwt_token_" + Date.now();
        saveAuthSession(mockUser, mockToken, mockToken);
        return { user: mockUser, accessToken: mockToken, refreshToken: mockToken };
      }
      throw err;
    }
  };

  const registerAttendee = async (name, email, password) => {
    try {
      const res = await api.post("/auth/register", { name, email, password });
      const { user: userData, accessToken: access, refreshToken: refresh } = res.data;
      saveAuthSession(userData, access, refresh);
      return res.data;
    } catch (err) {
      if (!err.response) {
        const mockUser = {
          id: Date.now(),
          name,
          email,
          role: "attendee",
          avatar: "",
          bio: "",
          website: "",
        };
        const mockToken = "mock_jwt_token_" + Date.now();
        saveAuthSession(mockUser, mockToken, mockToken);
        return { user: mockUser, accessToken: mockToken, refreshToken: mockToken };
      }
      throw err;
    }
  };

  const registerOrganizer = async (name, email, password, website) => {
    try {
      const res = await api.post("/auth/register-organizer", {
        name,
        email,
        password,
        website,
      });
      const { user: userData, accessToken: access, refreshToken: refresh } = res.data;
      saveAuthSession(userData, access, refresh);
      return res.data;
    } catch (err) {
      if (!err.response) {
        const mockUser = {
          id: Date.now(),
          name,
          email,
          role: "organizer",
          avatar: "",
          bio: "",
          website: website || "",
        };
        const mockToken = "mock_jwt_token_" + Date.now();
        saveAuthSession(mockUser, mockToken, mockToken);
        return { user: mockUser, accessToken: mockToken, refreshToken: mockToken };
      }
      throw err;
    }
  };

  const logout = useCallback(() => {
    setUser(null);
    setAccessToken(null);
    setRefreshToken(null);
    localStorage.removeItem("user");
    localStorage.removeItem("accessToken");
    localStorage.removeItem("refreshToken");
  }, []);

  const updateUser = useCallback((updatedData) => {
    setUser((prev) => {
      const merged = { ...prev, ...updatedData };
      localStorage.setItem("user", JSON.stringify(merged));
      return merged;
    });
  }, []);

  const value = {
    user,
    accessToken,
    refreshToken,
    isLoading,
    login,
    registerAttendee,
    registerOrganizer,
    logout,
    updateUser,
  };

  return <AuthContext.Provider value={value}>{children}</AuthContext.Provider>;
}
