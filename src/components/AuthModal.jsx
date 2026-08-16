import {
  ArrowLeft,
  CheckCircle2,
  Edit3,
  Eye,
  EyeOff,
  Lock,
  LogOut,
  Mail,
  RefreshCw,
  ShieldCheck,
  Sparkles,
  User,
  X,
} from "lucide-react";
import { useEffect, useState } from "react";
import { useAuth } from "../context/AuthContext";
import { useStore } from "../context/StoreContext";

export const AuthModal = () => {
  const {
    currentUser,
    login,
    register,
    logout,
    updateUser,
    resetPassword,
    hasAdminAccess,
  } = useAuth();

  const { isAuthOpen, setIsAuthOpen, setIsAdminOpen, setActiveView } =
    useStore();

  const [mode, setMode] = useState("login");
  const [email, setEmail] = useState("");
  const [name, setName] = useState("");
  const [password, setPassword] = useState("");
  const [showPassword, setShowPassword] = useState(false);
  const [resetCode, setResetCode] = useState("");
  const [newPassword, setNewPassword] = useState("");
  const [showNewPassword, setShowNewPassword] = useState(false);
  const [forgotStep, setForgotStep] = useState(1);
  const [errorMsg, setErrorMsg] = useState("");
  const [successMsg, setSuccessMsg] = useState("");

  // Profile Edit State
  const [isEditingProfile, setIsEditingProfile] = useState(false);
  const [profileName, setProfileName] = useState("");
  const [profileEmail, setProfileEmail] = useState("");
  const [profileAvatar, setProfileAvatar] = useState("");
  const [profileSuccessMsg, setProfileSuccessMsg] = useState("");
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [isEmailInUse, setIsEmailInUse] = useState(false);

  // Initialize profile form values when currentUser changes
  useEffect(() => {
    if (currentUser) {
      setProfileName(currentUser.name);
      setProfileEmail(currentUser.email);
      setProfileAvatar(currentUser.avatar || "");
      setProfileSuccessMsg("");
    }
  }, [currentUser, isEditingProfile]);

  if (!isAuthOpen) return null;

  const handleSubmit = async (e) => {
    e.preventDefault();
    setErrorMsg("");
    setSuccessMsg("");
    setIsEmailInUse(false);
    setIsSubmitting(true);

    try {
      if (mode === "login") {
        if (!email.trim() || !password) {
          setErrorMsg("Please enter both your email address and password.");
          setIsSubmitting(false);
          return;
        }
        const res = await login(email, password);
        if (res && res.success) {
          setIsAuthOpen(false);
          setPassword("");
          setErrorMsg("");
        } else {
          setErrorMsg(
            res?.message || "Login failed. Please check your credentials."
          );
        }
      } else if (mode === "register") {
        if (!name.trim() || !email.trim() || !password) {
          setErrorMsg("Please fill in all fields (Name, Email, and Password).");
          setIsSubmitting(false);
          return;
        }
        if (password.length < 6) {
          setErrorMsg("Password must be at least 6 characters long.");
          setIsSubmitting(false);
          return;
        }
        const res = await register(name, email, password);
        if (res && res.success) {
          setIsAuthOpen(false);
          setPassword("");
          setName("");
          setErrorMsg("");
        } else {
          setErrorMsg(res?.message || "Registration failed.");
          if (res?.code === "auth/email-already-in-use") {
            setIsEmailInUse(true);
          }
        }
      } else if (mode === "forgot") {
        if (!email.trim()) {
          setErrorMsg("Please enter your email address.");
          setIsSubmitting(false);
          return;
        }
        const res = await resetPassword(email);
        if (res && res.success) {
          setSuccessMsg(res.message || `Password reset link sent to ${email}`);
        } else {
          setErrorMsg(res?.message || "Failed to send reset email.");
        }
      }
    } catch (err) {
      setErrorMsg(err.message || "An unexpected error occurred.");
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-slate-900/60 backdrop-blur-xs animate-fadeIn">
      <div className="relative bg-white rounded-3xl shadow-2xl max-w-md w-full border border-slate-100 overflow-hidden">
        {/* Top Header Accent */}
        <div className="bg-slate-900 text-white p-6 relative">
          <button
            onClick={() => setIsAuthOpen(false)}
            className="absolute top-4 right-4 p-1.5 text-slate-400 hover:text-white hover:bg-slate-800 rounded-lg transition-colors cursor-pointer"
          >
            <X className="w-5 h-5" />
          </button>

          <div className="flex items-center gap-2 text-indigo-400 font-bold text-xs uppercase tracking-wider mb-1">
            <Sparkles className="w-4 h-4" />
            <span>Secure Book Store Auth</span>
          </div>

          <h3 className="text-2xl font-black text-white">
            {currentUser
              ? isEditingProfile
                ? "Edit Profile"
                : "My Account"
              : mode === "login"
              ? "Welcome Back"
              : mode === "register"
              ? "Create Account"
              : "Reset Password"}
          </h3>
          <p className="text-xs text-slate-400 mt-1">
            {currentUser
              ? isEditingProfile
                ? "Update your personal information and avatar"
                : `Logged in as ${currentUser.name}`
              : mode === "login"
              ? "Sign in to access your orders and admin controls"
              : mode === "register"
              ? "Sign up for exclusive offers and book tracking"
              : "Recover your account password in two easy steps"}
          </p>
        </div>

        {/* Modal Body */}
        <div className="p-6 space-y-6">
          {currentUser ? (
            isEditingProfile ? (
              /* EDIT PROFILE FORM */
              <form
                onSubmit={(e) => {
                  e.preventDefault();
                  if (!profileName.trim() || !profileEmail.trim()) {
                    setErrorMsg("Name and Email are required.");
                    return;
                  }
                  updateUser(currentUser.id, {
                    name: profileName,
                    email: profileEmail,
                    avatar: profileAvatar,
                  });
                  setProfileSuccessMsg(
                    "Your profile has been updated successfully!"
                  );
                  setTimeout(() => {
                    setIsEditingProfile(false);
                    setProfileSuccessMsg("");
                  }, 1200);
                }}
                className="space-y-4"
              >
                {profileSuccessMsg && (
                  <div className="bg-emerald-50 border border-emerald-200 text-emerald-700 p-3 rounded-lg text-xs font-bold flex items-center gap-2">
                    <CheckCircle2 className="w-4 h-4 text-emerald-600 shrink-0" />
                    <span>{profileSuccessMsg}</span>
                  </div>
                )}

                {/* Avatar Preview & Randomizer */}
                <div className="flex flex-col items-center gap-3 py-2 bg-slate-50 p-4 rounded-xl border border-slate-100">
                  <div className="relative w-20 h-20 rounded-full overflow-hidden border-2 border-indigo-600 shadow-xs group">
                    <img
                      src={
                        profileAvatar ||
                        `https://api.dicebear.com/7.x/avataaars/svg?seed=${encodeURIComponent(
                          profileName || "user"
                        )}`
                      }
                      alt="Avatar Preview"
                      className="w-full h-full object-cover"
                    />
                  </div>
                  <div className="flex items-center gap-2">
                    <button
                      type="button"
                      onClick={() => {
                        const randomSeed = Math.random()
                          .toString(36)
                          .substring(7);
                        setProfileAvatar(
                          `https://api.dicebear.com/7.x/avataaars/svg?seed=${randomSeed}`
                        );
                      }}
                      className="inline-flex items-center gap-1.5 bg-indigo-50 hover:bg-indigo-100 text-indigo-700 font-bold text-xs px-3 py-1.5 rounded-lg border border-indigo-200 transition-colors cursor-pointer"
                    >
                      <RefreshCw className="w-3.5 h-3.5" />
                      <span>Randomize Avatar</span>
                    </button>
                  </div>
                </div>

                {/* Name */}
                <div>
                  <label className="block text-xs font-bold text-slate-700 uppercase mb-1">
                    Full Name *
                  </label>
                  <div className="relative">
                    <User className="w-4 h-4 text-slate-400 absolute left-3 top-1/2 -translate-y-1/2" />
                    <input
                      type="text"
                      required
                      value={profileName}
                      onChange={(e) => setProfileName(e.target.value)}
                      className="w-full bg-slate-50 border border-slate-200 rounded-lg pl-9 pr-3 py-2.5 text-sm text-slate-800 focus:outline-none focus:ring-2 focus:ring-indigo-500/20 focus:border-indigo-500"
                    />
                  </div>
                </div>

                {/* Email */}
                <div>
                  <label className="block text-xs font-bold text-slate-700 uppercase mb-1">
                    Email Address *
                  </label>
                  <div className="relative">
                    <Mail className="w-4 h-4 text-slate-400 absolute left-3 top-1/2 -translate-y-1/2" />
                    <input
                      type="email"
                      required
                      value={profileEmail}
                      onChange={(e) => setProfileEmail(e.target.value)}
                      className="w-full bg-slate-50 border border-slate-200 rounded-lg pl-9 pr-3 py-2.5 text-sm text-slate-800 focus:outline-none focus:ring-2 focus:ring-indigo-500/20 focus:border-indigo-500"
                    />
                  </div>
                </div>

                {/* Custom Avatar URL */}
                <div>
                  <label className="block text-xs font-bold text-slate-700 uppercase mb-1">
                    Avatar Image URL
                  </label>
                  <input
                    type="text"
                    value={profileAvatar}
                    placeholder="https://images.unsplash.com/..."
                    onChange={(e) => setProfileAvatar(e.target.value)}
                    className="w-full bg-slate-50 border border-slate-200 rounded-lg px-3 py-2 text-xs text-slate-800 focus:outline-none focus:ring-2 focus:ring-indigo-500/20 focus:border-indigo-500"
                  />
                </div>

                <div className="pt-2 flex items-center justify-end gap-3">
                  <button
                    type="button"
                    onClick={() => setIsEditingProfile(false)}
                    className="flex items-center gap-1 text-slate-500 hover:text-slate-800 font-semibold text-xs py-2 px-3"
                  >
                    <ArrowLeft className="w-3.5 h-3.5" />
                    <span>Back</span>
                  </button>
                  <button
                    type="submit"
                    className="bg-indigo-600 hover:bg-indigo-700 text-white font-bold text-xs px-6 py-2.5 rounded-lg shadow-xs cursor-pointer"
                  >
                    Save Changes
                  </button>
                </div>
              </form>
            ) : (
              /* LOGGED IN VIEW */
              <div className="space-y-4 text-center py-2">
                <div className="w-20 h-20 mx-auto rounded-full overflow-hidden border-2 border-indigo-600 shadow-sm relative group">
                  {currentUser.avatar ? (
                    <img
                      src={currentUser.avatar}
                      alt={currentUser.name}
                      className="w-full h-full object-cover"
                    />
                  ) : (
                    <div className="w-full h-full bg-indigo-600 text-white flex items-center justify-center text-2xl font-extrabold">
                      {currentUser.name.charAt(0)}
                    </div>
                  )}
                </div>

                <div>
                  <h4 className="text-xl font-bold text-slate-900">
                    {currentUser.name}
                  </h4>
                  <p className="text-xs text-slate-500">{currentUser.email}</p>
                  <div className="mt-2 inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-xs font-bold bg-indigo-50 text-indigo-700 border border-indigo-100 uppercase tracking-wider">
                    <ShieldCheck className="w-3.5 h-3.5" />
                    <span>Role: {currentUser.role}</span>
                  </div>
                </div>

                {/* Edit My Profile Button */}
                <button
                  onClick={() => setIsEditingProfile(true)}
                  className="w-full bg-slate-100 hover:bg-slate-200 text-slate-800 font-bold py-2.5 rounded-lg border border-slate-200 transition-colors flex items-center justify-center gap-2 text-xs cursor-pointer"
                >
                  <Edit3 className="w-4 h-4 text-indigo-600" />
                  <span>Edit My Profile</span>
                </button>

                {hasAdminAccess && (
                  <button
                    onClick={() => {
                      setIsAdminOpen(true);
                      setActiveView("admin");
                      setIsAuthOpen(false);
                    }}
                    className="w-full bg-indigo-600 text-white font-bold py-3 rounded-lg shadow-xs flex items-center justify-center gap-2 hover:bg-indigo-700 transition-colors cursor-pointer text-sm"
                  >
                    <ShieldCheck className="w-5 h-5" />
                    <span>Open Admin Portal</span>
                  </button>
                )}

                <button
                  onClick={logout}
                  className="w-full flex items-center justify-center gap-2 text-rose-600 hover:bg-rose-50 font-bold text-sm py-2.5 rounded-lg transition-colors cursor-pointer"
                >
                  <LogOut className="w-4 h-4" />
                  <span>Log Out</span>
                </button>
              </div>
            )
          ) : (
            /* Login, Register, or Forgot Password Form */
            <form onSubmit={handleSubmit} className="space-y-4">
              {errorMsg && (
                <div className="bg-rose-50 border border-rose-200 text-rose-700 p-3.5 rounded-xl text-xs font-semibold space-y-2">
                  <div className="flex items-start gap-2">
                    <span className="text-rose-500 font-bold mt-0.5">•</span>
                    <span>{errorMsg}</span>
                  </div>
                  {isEmailInUse && (
                    <div className="pt-1 border-t border-rose-200/60">
                      <button
                        type="button"
                        onClick={() => {
                          setMode("login");
                          setErrorMsg("");
                          setIsEmailInUse(false);
                        }}
                        className="inline-flex items-center gap-1.5 text-xs font-bold text-indigo-700 bg-white hover:bg-indigo-50 px-3 py-1.5 rounded-lg border border-indigo-200 shadow-2xs transition-colors cursor-pointer"
                      >
                        <span>Sign In with {email || "this email"}</span>
                        <ArrowLeft className="w-3 h-3 rotate-180" />
                      </button>
                    </div>
                  )}
                </div>
              )}

              {successMsg && (
                <div className="bg-emerald-50 border border-emerald-200 text-emerald-700 p-3 rounded-lg text-xs font-bold flex items-center gap-2">
                  <CheckCircle2 className="w-4 h-4 text-emerald-600 shrink-0" />
                  <span>{successMsg}</span>
                </div>
              )}

              {/* REGISTER MODE */}
              {mode === "register" && (
                <div>
                  <label className="block text-xs font-bold text-slate-700 uppercase mb-1">
                    Full Name
                  </label>
                  <div className="relative">
                    <User className="w-4 h-4 text-slate-400 absolute left-3 top-1/2 -translate-y-1/2" />
                    <input
                      type="text"
                      placeholder="e.g. Phai Ranuth"
                      value={name}
                      onChange={(e) => setName(e.target.value)}
                      required
                      className="w-full bg-slate-50 border border-slate-200 rounded-lg pl-9 pr-3 py-2.5 text-sm text-slate-800 focus:outline-none focus:ring-2 focus:ring-indigo-500/20 focus:border-indigo-500"
                    />
                  </div>
                </div>
              )}

              {/* EMAIL FIELD (LOGIN, REGISTER, FORGOT STEP 1) */}
              {(mode !== "forgot" || forgotStep === 1) && (
                <div>
                  <label className="block text-xs font-bold text-slate-700 uppercase mb-1">
                    Email Address
                  </label>
                  <div className="relative">
                    <Mail className="w-4 h-4 text-slate-400 absolute left-3 top-1/2 -translate-y-1/2" />
                    <input
                      type="email"
                      placeholder="user@example.com"
                      value={email}
                      onChange={(e) => setEmail(e.target.value)}
                      required
                      className="w-full bg-slate-50 border border-slate-200 rounded-lg pl-9 pr-3 py-2.5 text-sm text-slate-800 focus:outline-none focus:ring-2 focus:ring-indigo-500/20 focus:border-indigo-500"
                    />
                  </div>
                </div>
              )}

              {/* FORGOT STEP 2: CODE & NEW PASSWORD */}
              {mode === "forgot" && forgotStep === 2 && (
                <>
                  <div>
                    <label className="block text-xs font-bold text-slate-700 uppercase mb-1">
                      6-Digit Verification Code
                    </label>
                    <div className="relative">
                      <ShieldCheck className="w-4 h-4 text-slate-400 absolute left-3 top-1/2 -translate-y-1/2" />
                      <input
                        type="text"
                        placeholder="e.g. 123456"
                        value={resetCode}
                        onChange={(e) => setResetCode(e.target.value)}
                        required
                        className="w-full bg-slate-50 border border-slate-200 rounded-lg pl-9 pr-3 py-2.5 text-sm text-slate-800 focus:outline-none focus:ring-2 focus:ring-indigo-500/20 focus:border-indigo-500 font-mono tracking-widest"
                      />
                    </div>
                  </div>

                  <div>
                    <label className="block text-xs font-bold text-slate-700 uppercase mb-1">
                      New Password
                    </label>
                    <div className="relative">
                      <Lock className="w-4 h-4 text-slate-400 absolute left-3 top-1/2 -translate-y-1/2" />
                      <input
                        type={showNewPassword ? "text" : "password"}
                        placeholder="••••••••"
                        value={newPassword}
                        onChange={(e) => setNewPassword(e.target.value)}
                        required
                        className="w-full bg-slate-50 border border-slate-200 rounded-lg pl-9 pr-10 py-2.5 text-sm text-slate-800 focus:outline-none focus:ring-2 focus:ring-indigo-500/20 focus:border-indigo-500"
                      />
                      <button
                        type="button"
                        onClick={() => setShowNewPassword(!showNewPassword)}
                        className="absolute right-3 top-1/2 -translate-y-1/2 text-slate-400 hover:text-slate-600 p-0.5 cursor-pointer"
                        title={
                          showNewPassword ? "Hide password" : "Show password"
                        }
                      >
                        {showNewPassword ? (
                          <EyeOff className="w-4 h-4" />
                        ) : (
                          <Eye className="w-4 h-4" />
                        )}
                      </button>
                    </div>
                  </div>
                </>
              )}

              {/* PASSWORD FIELD (LOGIN & REGISTER) */}
              {(mode === "login" || mode === "register") && (
                <div>
                  <div className="flex items-center justify-between mb-1">
                    <label className="block text-xs font-bold text-slate-700 uppercase">
                      Password
                    </label>
                    {mode === "login" && (
                      <button
                        type="button"
                        onClick={() => {
                          setMode("forgot");
                          setForgotStep(1);
                          setErrorMsg("");
                          setSuccessMsg("");
                          setPassword("");
                        }}
                        className="text-xs font-semibold text-indigo-600 hover:underline cursor-pointer"
                      >
                        Forgot Password?
                      </button>
                    )}
                  </div>
                  <div className="relative">
                    <Lock className="w-4 h-4 text-slate-400 absolute left-3 top-1/2 -translate-y-1/2" />
                    <input
                      type={showPassword ? "text" : "password"}
                      placeholder="••••••••"
                      value={password}
                      onChange={(e) => setPassword(e.target.value)}
                      required
                      className="w-full bg-slate-50 border border-slate-200 rounded-lg pl-9 pr-10 py-2.5 text-sm text-slate-800 focus:outline-none focus:ring-2 focus:ring-indigo-500/20 focus:border-indigo-500"
                    />
                    <button
                      type="button"
                      onClick={() => setShowPassword(!showPassword)}
                      className="absolute right-3 top-1/2 -translate-y-1/2 text-slate-400 hover:text-slate-600 p-0.5 cursor-pointer"
                      title={showPassword ? "Hide password" : "Show password"}
                    >
                      {showPassword ? (
                        <EyeOff className="w-4 h-4" />
                      ) : (
                        <Eye className="w-4 h-4" />
                      )}
                    </button>
                  </div>
                </div>
              )}

              <button
                type="submit"
                disabled={isSubmitting}
                className="w-full bg-indigo-600 hover:bg-indigo-700 disabled:bg-indigo-400 text-white font-bold py-3 rounded-lg shadow-xs transition-colors cursor-pointer disabled:cursor-not-allowed flex items-center justify-center gap-2"
              >
                {isSubmitting ? (
                  <>
                    <RefreshCw className="w-4 h-4 animate-spin" />
                    <span>Processing...</span>
                  </>
                ) : (
                  <>
                    {mode === "login"
                      ? "Sign In"
                      : mode === "register"
                      ? "Create Account"
                      : forgotStep === 1
                      ? "Send Verification Link"
                      : "Reset Password & Sign In"}
                  </>
                )}
              </button>

              <div className="text-center text-xs text-slate-500 pt-1">
                {mode === "login" && (
                  <>
                    <span>Don't have an account? </span>
                    <button
                      type="button"
                      onClick={() => {
                        setMode("register");
                        setErrorMsg("");
                        setSuccessMsg("");
                        setPassword("");
                      }}
                      className="font-bold text-indigo-600 hover:underline cursor-pointer"
                    >
                      Sign Up
                    </button>
                  </>
                )}

                {mode === "register" && (
                  <>
                    <span>Already registered? </span>
                    <button
                      type="button"
                      onClick={() => {
                        setMode("login");
                        setErrorMsg("");
                        setSuccessMsg("");
                        setPassword("");
                      }}
                      className="font-bold text-indigo-600 hover:underline cursor-pointer"
                    >
                      Sign In
                    </button>
                  </>
                )}

                {mode === "forgot" && (
                  <>
                    <span>Remembered your password? </span>
                    <button
                      type="button"
                      onClick={() => {
                        setMode("login");
                        setForgotStep(1);
                        setErrorMsg("");
                        setSuccessMsg("");
                        setPassword("");
                      }}
                      className="font-bold text-indigo-600 hover:underline cursor-pointer"
                    >
                      Back to Sign In
                    </button>
                  </>
                )}
              </div>
            </form>
          )}
        </div>
      </div>
    </div>
  );
};
