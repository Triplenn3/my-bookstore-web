import {
  createUserWithEmailAndPassword,
  onAuthStateChanged,
  sendPasswordResetEmail,
  signInWithEmailAndPassword,
  signOut,
  updateProfile,
} from "firebase/auth";
import {
  collection,
  deleteDoc,
  doc,
  getDoc,
  onSnapshot,
  setDoc,
  updateDoc,
} from "firebase/firestore";
import { createContext, useContext, useEffect, useState } from "react";
import { INITIAL_USERS } from "../data/initialData";
import { auth, db } from "../firebase";

const AuthContext = createContext(undefined);

export const AuthProvider = ({ children }) => {
  const [currentUser, setCurrentUser] = useState(null);
  const [usersList, setUsersList] = useState(INITIAL_USERS);
  const [loading, setLoading] = useState(true);

  // Listen to Firebase Auth state
  useEffect(() => {
    let unsubscribeFirestore = () => {};

    const unsubscribeAuth = onAuthStateChanged(auth, async (firebaseUser) => {
      if (firebaseUser) {
        try {
          const userDocRef = doc(db, "users", firebaseUser.uid);
          const userDocSnap = await getDoc(userDocRef);

          if (userDocSnap.exists()) {
            const userData = userDocSnap.data();
            setCurrentUser({
              id: firebaseUser.uid,
              uid: firebaseUser.uid,
              ...userData,
            });
          } else {
            // First time auth sign in or provider login
            const isAdmin =
              firebaseUser.email?.toLowerCase() === "admin@bookstore.com" ||
              firebaseUser.email?.toLowerCase() === "phairanuth168@gmail.com";

            const newUserData = {
              name:
                firebaseUser.displayName ||
                firebaseUser.email?.split("@")[0] ||
                "User",
              email: firebaseUser.email || "",
              role: isAdmin ? "admin" : "customer",
              avatar:
                firebaseUser.photoURL ||
                `https://api.dicebear.com/7.x/avataaars/svg?seed=${encodeURIComponent(
                  firebaseUser.displayName || "user"
                )}`,
              createdAt: new Date().toISOString(),
              status: "active",
            };

            await setDoc(userDocRef, newUserData);
            setCurrentUser({
              id: firebaseUser.uid,
              uid: firebaseUser.uid,
              ...newUserData,
            });
          }
        } catch (err) {
          console.warn(
            "Firestore fetch user error (using basic auth user):",
            err
          );
          setCurrentUser({
            id: firebaseUser.uid,
            uid: firebaseUser.uid,
            email: firebaseUser.email,
            name:
              firebaseUser.displayName ||
              firebaseUser.email?.split("@")[0] ||
              "User",
            role: firebaseUser.email?.toLowerCase().includes("admin")
              ? "admin"
              : "customer",
            status: "active",
            avatar:
              firebaseUser.photoURL ||
              `https://api.dicebear.com/7.x/avataaars/svg?seed=${encodeURIComponent(
                firebaseUser.displayName || "user"
              )}`,
          });
        }
      } else {
        // Check if there is a local session fallback
        const saved = localStorage.getItem("bookstore_current_user");
        if (saved) {
          try {
            setCurrentUser(JSON.parse(saved));
          } catch {
            setCurrentUser(null);
          }
        } else {
          setCurrentUser(null);
        }
      }
      setLoading(false);
    });

    // Real-time listener for users collection in Firestore
    try {
      const usersCol = collection(db, "users");
      unsubscribeFirestore = onSnapshot(
        usersCol,
        (snapshot) => {
          if (!snapshot.empty) {
            const list = snapshot.docs.map((d) => ({ id: d.id, ...d.data() }));
            setUsersList(list);
          }
        },
        (err) => {
          console.warn("Firestore users collection snapshot warning:", err);
        }
      );
    } catch (e) {
      console.warn("Firestore users listener error:", e);
    }

    return () => {
      unsubscribeAuth();
      unsubscribeFirestore();
    };
  }, []);

  // Save current user locally for backup state
  useEffect(() => {
    if (currentUser) {
      localStorage.setItem(
        "bookstore_current_user",
        JSON.stringify(currentUser)
      );
    } else {
      localStorage.removeItem("bookstore_current_user");
    }
  }, [currentUser]);

  // Login
  const login = async (email, password) => {
    const cleanEmail = email.trim().toLowerCase();
    try {
      // 1. Try Firebase Authentication
      const userCredential = await signInWithEmailAndPassword(
        auth,
        cleanEmail,
        password
      );
      const userDocRef = doc(db, "users", userCredential.user.uid);
      const userDoc = await getDoc(userDocRef);

      if (userDoc.exists() && userDoc.data().status === "suspended") {
        await signOut(auth);
        return {
          success: false,
          message: "This account has been suspended. Please contact support.",
        };
      }

      return { success: true, message: "Logged in successfully!" };
    } catch (firebaseError) {
      // 2. Demo fallback for seeded accounts (admin@bookstore.com, etc.)
      const localUser = INITIAL_USERS.find(
        (u) => u.email.toLowerCase() === cleanEmail
      );
      if (localUser && localUser.password === password) {
        setCurrentUser(localUser);
        return { success: true, message: `Logged in as ${localUser.name}!` };
      }

      let errorMsg =
        "Invalid email or password. Please check your credentials.";
      if (firebaseError.code === "auth/user-not-found") {
        errorMsg = "No account found with this email. Please sign up first.";
      } else if (
        firebaseError.code === "auth/wrong-password" ||
        firebaseError.code === "auth/invalid-credential"
      ) {
        errorMsg =
          'Incorrect password. Please try again or use "Forgot Password".';
      } else if (firebaseError.code === "auth/invalid-email") {
        errorMsg = "Please enter a valid email address.";
      } else if (firebaseError.code === "auth/too-many-requests") {
        errorMsg =
          "Access temporarily disabled due to many failed attempts. Please try again later.";
      } else if (firebaseError.message) {
        errorMsg = firebaseError.message;
      }

      return { success: false, message: errorMsg, code: firebaseError.code };
    }
  };

  // Register
  const register = async (name, email, password) => {
    const cleanEmail = email.trim().toLowerCase();
    try {
      const userCredential = await createUserWithEmailAndPassword(
        auth,
        cleanEmail,
        password
      );
      const user = userCredential.user;

      try {
        await updateProfile(user, { displayName: name });
      } catch (profileErr) {
        console.warn("Could not update auth displayName:", profileErr);
      }

      const isAdmin =
        cleanEmail === "admin@bookstore.com" ||
        cleanEmail === "phairanuth168@gmail.com";

      const newUserData = {
        name,
        email: cleanEmail,
        role: isAdmin ? "admin" : "customer",
        avatar: `https://api.dicebear.com/7.x/avataaars/svg?seed=${encodeURIComponent(
          name
        )}`,
        createdAt: new Date().toISOString(),
        status: "active",
      };

      try {
        await setDoc(doc(db, "users", user.uid), newUserData);
      } catch (firestoreErr) {
        console.warn("Firestore setDoc user profile warning:", firestoreErr);
      }

      setCurrentUser({ id: user.uid, uid: user.uid, ...newUserData });
      return { success: true, message: "Account created successfully!" };
    } catch (firebaseError) {
      let msg =
        "Registration failed. Please check your information and try again.";
      if (firebaseError.code === "auth/email-already-in-use") {
        msg =
          "An account with this email address already exists. Please sign in instead.";
      } else if (firebaseError.code === "auth/weak-password") {
        msg = "Password should be at least 6 characters long.";
      } else if (firebaseError.code === "auth/invalid-email") {
        msg = "Please provide a valid email address.";
      } else if (firebaseError.message) {
        msg = firebaseError.message;
      }
      return { success: false, message: msg, code: firebaseError.code };
    }
  };

  // Logout
  const logout = async () => {
    try {
      await signOut(auth);
    } catch (e) {
      console.warn("Sign out error:", e);
    }
    setCurrentUser(null);
    localStorage.removeItem("bookstore_current_user");
  };

  // Password Reset
  const resetPassword = async (email) => {
    try {
      await sendPasswordResetEmail(auth, email.trim());
      return {
        success: true,
        message: `Password reset email sent to ${email}!`,
      };
    } catch (err) {
      return {
        success: false,
        message: err.message || "Unable to send password reset email.",
      };
    }
  };

  // User Profile Update
  const updateUser = async (userId, updatedData) => {
    try {
      if (userId && !userId.startsWith("u-")) {
        const userRef = doc(db, "users", userId);
        await updateDoc(userRef, updatedData);
      }
    } catch (e) {
      console.warn("Update user firestore error:", e);
    }

    setUsersList((prev) =>
      prev.map((u) => (u.id === userId ? { ...u, ...updatedData } : u))
    );
    if (currentUser && currentUser.id === userId) {
      setCurrentUser((prev) => (prev ? { ...prev, ...updatedData } : null));
    }
  };

  // Admin: Role Update
  const updateUserRole = async (userId, newRole) => {
    try {
      if (userId && !userId.startsWith("u-")) {
        await updateDoc(doc(db, "users", userId), { role: newRole });
      }
    } catch (e) {
      console.warn("Update user role error:", e);
    }
    setUsersList((prev) =>
      prev.map((u) => (u.id === userId ? { ...u, role: newRole } : u))
    );
    if (currentUser && currentUser.id === userId) {
      setCurrentUser((prev) => (prev ? { ...prev, role: newRole } : null));
    }
  };

  // Admin: Suspend/Activate User
  const toggleUserStatus = async (userId) => {
    const user = usersList.find((u) => u.id === userId);
    if (!user) return;
    const newStatus = user.status === "active" ? "suspended" : "active";

    try {
      if (userId && !userId.startsWith("u-")) {
        await updateDoc(doc(db, "users", userId), { status: newStatus });
      }
    } catch (e) {
      console.warn("Toggle user status error:", e);
    }

    setUsersList((prev) =>
      prev.map((u) => (u.id === userId ? { ...u, status: newStatus } : u))
    );
  };

  // Admin: Add User
  const addUser = async (userData) => {
    const newId = `u-${Date.now()}`;
    const newUser = {
      id: newId,
      name: userData.name || "New User",
      email: userData.email || "user@example.com",
      role: userData.role || "customer",
      avatar:
        userData.avatar ||
        `https://api.dicebear.com/7.x/avataaars/svg?seed=${encodeURIComponent(
          userData.name || "user"
        )}`,
      createdAt: new Date().toISOString(),
      status: userData.status || "active",
    };

    try {
      await setDoc(doc(db, "users", newId), newUser);
    } catch (e) {
      console.warn("Add user firestore error:", e);
    }

    setUsersList((prev) => [...prev, newUser]);
  };

  // Admin: Delete User
  const deleteUser = async (userId) => {
    try {
      if (userId && !userId.startsWith("u-")) {
        await deleteDoc(doc(db, "users", userId));
      }
    } catch (e) {
      console.warn("Delete user firestore error:", e);
    }
    setUsersList((prev) => prev.filter((u) => u.id !== userId));
    if (currentUser && currentUser.id === userId) {
      setCurrentUser(null);
    }
  };

  const isAdmin = currentUser?.role === "admin";
  const isEditor = currentUser?.role === "editor";
  const hasAdminAccess = isAdmin || isEditor;

  return (
    <AuthContext.Provider
      value={{
        currentUser,
        usersList,
        login,
        register,
        logout,
        updateUser,
        updateUserRole,
        toggleUserStatus,
        addUser,
        deleteUser,
        resetPassword,
        isAdmin,
        isEditor,
        hasAdminAccess,
        loading,
      }}
    >
      {children}
    </AuthContext.Provider>
  );
};

export const useAuth = () => {
  const context = useContext(AuthContext);
  if (!context) {
    throw new Error("useAuth must be used within an AuthProvider");
  }
  return context;
};
