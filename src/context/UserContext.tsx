"use client";

import React, { createContext, useContext, useState, ReactNode, useEffect } from "react";
import { MOCK_POETS, MOCK_POEMS, Poet, Poem as GlobalPoem, PoetUpdate, Tag, ClassicPoem } from "@/types";
import { MOCK_UPDATES } from "@/lib/mock-updates";

interface SavedPoem {
  id: string;
  title: string;
  preview: string;
  href: string;
}

export interface AppNotification {
  id: string;
  title: string;
  message: string;
  timestamp: string;
  read: boolean;
  category: "system" | "activity" | "announcement";
}

export interface NotificationSettings {
  system: boolean;
  activity: boolean;
  announcement: boolean;
}

export interface Poem {
  id: string;
  title: string;
  preview: string;
  status: "published" | "draft";
  commentsEnabled: boolean;
  publishedAt: string;
  alignment?: "left" | "center";
}

export interface Follower {
  id: string;
  name: string;
  username: string;
  avatar: string;
}

export interface BlockedUser {
  id: string;
  name: string;
  username: string;
}

export interface PoemComment {
  id: string;
  poemId: string;
  poemTitle: string;
  user: string;
  content: string;
  timestamp: string;
}

export interface UpdateComment {
  id: string;
  updateId: string;
  user: string;
  content: string;
  timestamp: string;
}

export interface ReportedPoet {
  poetId: string;
  poetName: string;
  reason: string;
  timestamp: string;
}

interface UserContextType {
    isPro: boolean;
    setIsPro: (value: boolean) => void;
    isAdmin: boolean;
    setIsAdmin: (value: boolean) => void;
    isAdminAuthenticated: boolean;
    adminLogin: (password: string) => boolean;
    adminLogout: () => void;
    theme: "light" | "dark";

  setTheme: (value: "light" | "dark") => void;
  toggleTheme: () => void;
  savedPoems: SavedPoem[];
  savePoem: (poem: SavedPoem) => void;
  removePoem: (id: string) => void;
  isPoemSaved: (id: string) => boolean;
  notifications: AppNotification[];
  markAsRead: (id: string) => void;
  markAllAsRead: () => void;
  addNotification: (notification: Omit<AppNotification, "id" | "read" | "timestamp">) => void;
  notificationSettings: NotificationSettings;
  updateNotificationSettings: (settings: Partial<NotificationSettings>) => void;
  // Dashboard state
  myPoems: Poem[];
  setMyPoems: React.Dispatch<React.SetStateAction<Poem[]>>;
  followers: Follower[];
  following: Follower[];
  blockedUsers: BlockedUser[];
  poemComments: PoemComment[];
  updateComments: UpdateComment[];
    unfollowUser: (id: string) => void;
    unblockUser: (id: string) => void;
    deletePoemComment: (id: string) => void;
    deleteUpdateComment: (id: string) => void;
    togglePoemStatus: (id: string) => void;
    togglePoemComments: (id: string) => void;
    deletePoem: (id: string) => void;
    blockedPoetIds: string[];
    blockPoet: (poetId: string, poetName: string) => void;
    unblockPoet: (poetId: string) => void;
  reportedPoets: ReportedPoet[];
  reportPoet: (poetId: string, poetName: string, reason: string) => void;
  ignoreReport: (poetId: string) => void;
  terminateAccount: (poetId: string) => void;
  sendWarning: (poetId: string, message: string) => void;
  // Admin Global Management
  allPoets: Poet[];
  allPoems: GlobalPoem[];
  allUpdates: PoetUpdate[];
  deleteGlobalPoem: (id: string) => void;
  deleteGlobalUpdate: (id: string) => void;
  updateGlobalPoet: (id: string, updates: Partial<Poet>) => void;
  updateGlobalPoem: (id: string, updates: Partial<GlobalPoem>) => void;
  // Profile Management
  updateMyProfile: (updates: Partial<Poet>) => void;
  // Tag Management
  allTags: Tag[];
  addTag: (name: string) => void;
  updateTag: (id: string, updates: Partial<Tag>) => void;
  deleteTag: (id: string) => void;
  addGlobalPoem: (poem: Omit<GlobalPoem, "id" | "createdAt" | "time">) => void;
  // Classics Management
  allClassics: ClassicPoem[];
  addClassicPoem: (poem: Omit<ClassicPoem, "id" | "createdAt" | "updatedAt">) => void;
  updateClassicPoem: (id: string, updates: Partial<ClassicPoem>) => void;
  deleteClassicPoem: (id: string) => void;
}

const MOCK_TAGS: Tag[] = [
  { id: "1", name: "Nature", description: "The beauty and power of the natural world.", poemCount: 15, coverImage: "https://images.unsplash.com/photo-1441974231531-c6227db76b6e?auto=format&fit=crop&q=80&w=400" },
  { id: "2", name: "Love", description: "Poems exploring the depths of human connection.", poemCount: 42, coverImage: "https://images.unsplash.com/photo-1518199266791-5375a83190b7?auto=format&fit=crop&q=80&w=400" },
  { id: "3", name: "Grief", description: "Processing loss and finding the light within.", poemCount: 8, coverImage: "https://images.unsplash.com/photo-1516589174184-c685266144ec?auto=format&fit=crop&q=80&w=400" }
];

const UserContext = createContext<UserContextType | undefined>(undefined);

export function UserProvider({ children }: { children: ReactNode }) {
  const [isPro, setIsPro] = useState(false);
  const handleSetIsPro = (value: boolean) => {
    setIsPro(value);
    localStorage.setItem("wordstack-is-pro", value.toString());
  };
  const [isAdmin, setIsAdmin] = useState(true); // Default to true for demo
  const [isAdminAuthenticated, setIsAdminAuthenticated] = useState(false);
  const [theme, setTheme] = useState<"light" | "dark">("light");

  const adminLogin = (password: string) => {
    if (password === "admin123") {
      setIsAdminAuthenticated(true);
      return true;
    }
    return false;
  };

  const adminLogout = () => {
    setIsAdminAuthenticated(false);
  };
  const [savedPoems, setSavedPoems] = useState<SavedPoem[]>([]);
  const [notifications, setNotifications] = useState<AppNotification[]>([]);
  const [notificationSettings, setNotificationSettings] = useState<NotificationSettings>({
    system: true,
    activity: true,
    announcement: true
  });
  const [mounted, setMounted] = useState(false);

  // Dashboard state
  const [myPoems, setMyPoems] = useState<Poem[]>([]);
  const [followers, setFollowers] = useState<Follower[]>([]);
  const [following, setFollowing] = useState<Follower[]>([]);
  const [blockedUsers, setBlockedUsers] = useState<BlockedUser[]>([]);
  const [poemComments, setPoemComments] = useState<PoemComment[]>([]);
  const [updateComments, setUpdateComments] = useState<UpdateComment[]>([]);
  const [blockedPoetIds, setBlockedPoetIds] = useState<string[]>([]);
  const [reportedPoets, setReportedPoets] = useState<ReportedPoet[]>([]);

  // Global Admin Management State
  const [allPoets, setAllPoets] = useState<Poet[]>([]);
  const [allPoems, setAllPoems] = useState<GlobalPoem[]>([]);
  const [allUpdates, setAllUpdates] = useState<PoetUpdate[]>([]);
  const [allTags, setAllTags] = useState<Tag[]>([]);
  const [allClassics, setAllClassics] = useState<ClassicPoem[]>([]);

  // Load theme and saved poems from localStorage on mount
  useEffect(() => {
    const storedPro = localStorage.getItem("wordstack-is-pro");
    if (storedPro) setIsPro(storedPro === "true");

    const storedTheme = localStorage.getItem("wordstack-theme");
    if (storedTheme) setTheme(storedTheme as any);

    const storedBlockedPoets = localStorage.getItem("wordstack-blocked-poets");
    if (storedBlockedPoets) setBlockedPoetIds(JSON.parse(storedBlockedPoets));

    const storedReported = localStorage.getItem("wordstack-reported-poets");
    if (storedReported) setReportedPoets(JSON.parse(storedReported));

    // Seed Global Admin Data
    const storedAllPoets = localStorage.getItem("wordstack-all-poets");
    if (storedAllPoets) {
      setAllPoets(JSON.parse(storedAllPoets));
    } else {
      const initial = Object.values(MOCK_POETS);
      setAllPoets(initial);
      localStorage.setItem("wordstack-all-poets", JSON.stringify(initial));
    }

    const storedAllPoems = localStorage.getItem("wordstack-all-poems");
    if (storedAllPoems) {
      const stored = JSON.parse(storedAllPoems);
      // Merge new mock poems if they don't exist in storage
      const existingIds = new Set(stored.map((p: any) => p.id));
      const newMocks = MOCK_POEMS.filter(mp => !existingIds.has(mp.id));
      if (newMocks.length > 0) {
        const merged = [...stored, ...newMocks];
        setAllPoems(merged);
        localStorage.setItem("wordstack-all-poems", JSON.stringify(merged));
      } else {
        setAllPoems(stored);
      }
    } else {
      setAllPoems(MOCK_POEMS);
      localStorage.setItem("wordstack-all-poems", JSON.stringify(MOCK_POEMS));
    }

    const storedAllUpdates = localStorage.getItem("wordstack-all-updates");
    if (storedAllUpdates) {
      setAllUpdates(JSON.parse(storedAllUpdates));
    } else {
      setAllUpdates(MOCK_UPDATES);
      localStorage.setItem("wordstack-all-updates", JSON.stringify(MOCK_UPDATES));
    }

    const storedAllTags = localStorage.getItem("wordstack-all-tags");
    if (storedAllTags) {
      setAllTags(JSON.parse(storedAllTags));
    } else {
      setAllTags(MOCK_TAGS);
      localStorage.setItem("wordstack-all-tags", JSON.stringify(MOCK_TAGS));
    }

    const storedAllClassics = localStorage.getItem("wordstack-all-classics");
    if (storedAllClassics) {
      setAllClassics(JSON.parse(storedAllClassics));
    } else {
      // Empty by default or add some mock classics if needed
      setAllClassics([]);
    }

    setMounted(true);
  }, []);

  const addClassicPoem = (poem: Omit<ClassicPoem, "id" | "createdAt" | "updatedAt">) => {
    const newPoem: ClassicPoem = {
      ...poem,
      id: Math.random().toString(36).substr(2, 9),
      createdAt: new Date().toISOString(),
      updatedAt: new Date().toISOString()
    };
    
    setAllClassics(prev => {
      const updated = [newPoem, ...prev];
      localStorage.setItem("wordstack-all-classics", JSON.stringify(updated));
      return updated;
    });
  };

  const updateClassicPoem = (id: string, updates: Partial<ClassicPoem>) => {
    setAllClassics(prev => {
      const updated = prev.map(p => p.id === id ? { ...p, ...updates, updatedAt: new Date().toISOString() } : p);
      localStorage.setItem("wordstack-all-classics", JSON.stringify(updated));
      return updated;
    });
  };

  const deleteClassicPoem = (id: string) => {
    setAllClassics(prev => {
      const updated = prev.filter(p => p.id !== id);
      localStorage.setItem("wordstack-all-classics", JSON.stringify(updated));
      return updated;
    });
  };

  const deleteGlobalPoem = (id: string) => {
    setAllPoems(prev => {
      const updated = prev.filter(p => p.id !== id);
      localStorage.setItem("wordstack-all-poems", JSON.stringify(updated));
      return updated;
    });
  };

  const deleteGlobalUpdate = (id: string) => {
    setAllUpdates(prev => {
      const updated = prev.filter(u => u.id !== id);
      localStorage.setItem("wordstack-all-updates", JSON.stringify(updated));
      return updated;
    });
  };

  const updateGlobalPoet = (id: string, updates: Partial<Poet>) => {
    setAllPoets(prev => {
      const updated = prev.map(p => p.id === id ? { ...p, ...updates } : p);
      localStorage.setItem("wordstack-all-poets", JSON.stringify(updated));
      return updated;
    });
  };

  const updateGlobalPoem = (id: string, updates: Partial<GlobalPoem>) => {
    setAllPoems(prev => {
      const updated = prev.map(p => p.id === id ? { ...p, ...updates } : p);
      localStorage.setItem("wordstack-all-poems", JSON.stringify(updated));
      return updated;
    });
  };

  const updateMyProfile = (updates: Partial<Poet>) => {
    const currentId = isPro ? "lee_creator" : "liz_poet";
    updateGlobalPoet(currentId, updates);
  };

  // Tag Management
  const addTag = (name: string) => {
    const normalized = name.trim();
    if (!normalized) return;
    
    setAllTags(prev => {
      const exists = prev.find(t => t.name.toLowerCase() === normalized.toLowerCase());
      if (exists) return prev;
      
      const newTag: Tag = {
        id: Math.random().toString(36).substr(2, 9),
        name: normalized.charAt(0).toUpperCase() + normalized.slice(1).toLowerCase(),
        description: "",
        poemCount: 0
      };
      const updated = [...prev, newTag];
      localStorage.setItem("wordstack-all-tags", JSON.stringify(updated));
      return updated;
    });
  };

  const updateTag = (id: string, updates: Partial<Tag>) => {
    setAllTags(prev => {
      const updated = prev.map(t => t.id === id ? { ...t, ...updates } : t);
      localStorage.setItem("wordstack-all-tags", JSON.stringify(updated));
      return updated;
    });
  };

  const deleteTag = (id: string) => {
    setAllTags(prev => {
      const updated = prev.filter(t => t.id !== id);
      localStorage.setItem("wordstack-all-tags", JSON.stringify(updated));
      return updated;
    });
  };

  const addGlobalPoem = (poem: Omit<GlobalPoem, "id" | "createdAt" | "time">) => {
    const newPoem: GlobalPoem = {
      ...poem,
      id: Math.random().toString(36).substr(2, 9),
      createdAt: new Date().toISOString(),
      time: "Just now",
      likes: 0,
      comments: 0
    };
    
    setAllPoems(prev => {
      const updated = [newPoem, ...prev];
      localStorage.setItem("wordstack-all-poems", JSON.stringify(updated));
      return updated;
    });

    // Update tag counts
    if (poem.tags) {
      setAllTags(prev => {
        const updated = prev.map(t => {
          if (poem.tags?.includes(t.name)) {
            return { ...t, poemCount: (t.poemCount || 0) + 1 };
          }
          return t;
        });
        localStorage.setItem("wordstack-all-tags", JSON.stringify(updated));
        return updated;
      });
    }
  };


  const toggleTheme = () => {
    const newTheme = theme === "light" ? "dark" : "light";
    setTheme(newTheme);
    localStorage.setItem("wordstack-theme", newTheme);
    
    if (newTheme === "dark") {
      document.documentElement.classList.add("dark");
    } else {
      document.documentElement.classList.remove("dark");
    }
  };

  const savePoem = (poem: SavedPoem) => {
    setSavedPoems(prev => {
      if (prev.find(p => p.id === poem.id)) return prev;
      const newSaved = [...prev, poem];
      localStorage.setItem("wordstack-saved-poems", JSON.stringify(newSaved));
      return newSaved;
    });
  };

  const removePoem = (id: string) => {
    setSavedPoems(prev => {
      const newSaved = prev.filter(p => p.id !== id);
      localStorage.setItem("wordstack-saved-poems", JSON.stringify(newSaved));
      return newSaved;
    });
  };

  const isPoemSaved = (id: string) => {
    return savedPoems.some(p => p.id === id);
  };

  const markAsRead = (id: string) => {
    setNotifications(prev => {
      const updated = prev.map(n => n.id === id ? { ...n, read: true } : n);
      localStorage.setItem("wordstack-notifications", JSON.stringify(updated));
      return updated;
    });
  };

  const markAllAsRead = () => {
    setNotifications(prev => {
      const updated = prev.map(n => ({ ...n, read: true }));
      localStorage.setItem("wordstack-notifications", JSON.stringify(updated));
      return updated;
    });
  };

  const addNotification = (n: Omit<AppNotification, "id" | "read" | "timestamp">) => {
    // Only add if category is enabled in settings
    if (!notificationSettings[n.category]) return;

    setNotifications(prev => {
      const newNotification: AppNotification = {
        ...n,
        id: Math.random().toString(36).substr(2, 9),
        read: false,
        timestamp: new Date().toISOString()
      };
      const updated = [newNotification, ...prev];
      localStorage.setItem("wordstack-notifications", JSON.stringify(updated));
      return updated;
    });
  };

  const updateNotificationSettings = (newSettings: Partial<NotificationSettings>) => {
    setNotificationSettings(prev => {
      const updated = { ...prev, ...newSettings };
      localStorage.setItem("wordstack-notification-settings", JSON.stringify(updated));
      return updated;
    });
  };

  const unfollowUser = (id: string) => {
    setFollowing(prev => {
      const updated = prev.filter(u => u.id !== id);
      localStorage.setItem("wordstack-following", JSON.stringify(updated));
      return updated;
    });
  };

  const unblockUser = (id: string) => {
    setBlockedUsers(prev => {
      const updated = prev.filter(u => u.id !== id);
      localStorage.setItem("wordstack-blocked", JSON.stringify(updated));
      return updated;
    });
  };

  const deletePoemComment = (id: string) => {
    setPoemComments(prev => {
      const updated = prev.filter(c => c.id !== id);
      localStorage.setItem("wordstack-poem-comments", JSON.stringify(updated));
      return updated;
    });
  };

  const deleteUpdateComment = (id: string) => {
    setUpdateComments(prev => {
      const updated = prev.filter(c => c.id !== id);
      localStorage.setItem("wordstack-update-comments", JSON.stringify(updated));
      return updated;
    });
  };

  const togglePoemStatus = (id: string) => {
    setMyPoems(prev => {
      const updated = prev.map(p => {
        if (p.id === id) {
          return { ...p, status: p.status === "published" ? "draft" : "published" as any };
        }
        return p;
      });
      localStorage.setItem("wordstack-my-poems", JSON.stringify(updated));
      return updated;
    });
  };

  const togglePoemComments = (id: string) => {
    setMyPoems(prev => {
      const updated = prev.map(p => {
        if (p.id === id) {
          return { ...p, commentsEnabled: !p.commentsEnabled };
        }
        return p;
      });
      localStorage.setItem("wordstack-my-poems", JSON.stringify(updated));
      return updated;
    });
  };

  const deletePoem = (id: string) => {
    setMyPoems(prev => {
      const updated = prev.filter(p => p.id !== id);
      localStorage.setItem("wordstack-my-poems", JSON.stringify(updated));
      return updated;
    });
  };

  const blockPoet = (poetId: string, poetName: string) => {
    setBlockedPoetIds(prev => {
      if (prev.includes(poetId)) return prev;
      const updated = [...prev, poetId];
      localStorage.setItem("wordstack-blocked-poets", JSON.stringify(updated));
      return updated;
    });
  };

  const unblockPoet = (poetId: string) => {
    setBlockedPoetIds(prev => {
      const updated = prev.filter(id => id !== poetId);
      localStorage.setItem("wordstack-blocked-poets", JSON.stringify(updated));
      return updated;
    });
  };

  const reportPoet = (poetId: string, poetName: string, reason: string) => {
    setReportedPoets(prev => {
      const newReport: ReportedPoet = {
        poetId,
        poetName,
        reason,
        timestamp: new Date().toISOString()
      };
      const updated = [...prev, newReport];
      localStorage.setItem("wordstack-reported-poets", JSON.stringify(updated));
      return updated;
    });
  };

  const ignoreReport = (poetId: string) => {
    setReportedPoets(prev => {
      const updated = prev.filter(r => r.poetId !== poetId);
      localStorage.setItem("wordstack-reported-poets", JSON.stringify(updated));
      return updated;
    });
  };

  const terminateAccount = (poetId: string) => {
    // In a real app this would call an API
    setReportedPoets(prev => prev.filter(r => r.poetId !== poetId));
    addNotification({
      title: "Admin Action",
      message: `Account ${poetId} has been terminated.`,
      category: "system"
    });
  };

  const sendWarning = (poetId: string, message: string) => {
    // In a real app this would call an API
    addNotification({
      title: "Community Warning",
      message: `A warning has been sent to ${poetId}: ${message}`,
      category: "system"
    });
  };

    return (
      <UserContext.Provider value={{ 
        isPro, 
        setIsPro: handleSetIsPro, 
        isAdmin,
        setIsAdmin,
        isAdminAuthenticated,
        adminLogin,
        adminLogout,
        theme, 
        setTheme, 
        toggleTheme,

      savedPoems,
      savePoem,
      removePoem,
      isPoemSaved,
      notifications,
      markAsRead,
      markAllAsRead,
      addNotification,
      notificationSettings,
      updateNotificationSettings,
      myPoems,
      setMyPoems,
      followers,
      following,
      blockedUsers,
      poemComments,
      updateComments,
      unfollowUser,
      unblockUser,
      deletePoemComment,
      deleteUpdateComment,
        togglePoemStatus,
        togglePoemComments,
        deletePoem,
        blockedPoetIds,
        blockPoet,
        unblockPoet,
        reportedPoets,
        reportPoet,
        ignoreReport,
        terminateAccount,
        sendWarning,
        allPoets,
        allPoems,
        allUpdates,
        deleteGlobalPoem,
        deleteGlobalUpdate,
        updateGlobalPoet,
        updateGlobalPoem,
        updateMyProfile,
        allTags,
        addTag,
        updateTag,
        deleteTag,
        addGlobalPoem,
        allClassics,
        addClassicPoem,
        updateClassicPoem,
        deleteClassicPoem
      }}>

      {children}
    </UserContext.Provider>
  );
}

export function useUser() {
  const context = useContext(UserContext);
  if (context === undefined) {
    throw new Error("useUser must be used within a UserProvider");
  }
  return context;
}
