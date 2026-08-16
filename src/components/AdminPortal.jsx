import {
  BookOpen,
  Database,
  Edit3,
  Lock,
  MessageSquare,
  Plus,
  Search,
  ShoppingBag,
  Trash2,
  TrendingUp,
  UserPlus,
  Users,
  X,
} from "lucide-react";
import { useState } from "react";
import { useAuth } from "../context/AuthContext";
import { useStore } from "../context/StoreContext";

export const AdminPortal = () => {
  const {
    currentUser,
    usersList,
    isAdmin,
    isEditor,
    hasAdminAccess,
    updateUserRole,
    toggleUserStatus,
    addUser,
    updateUser,
    deleteUser,
  } = useAuth();

  const {
    books,
    orders,
    messages,
    addBook,
    updateBook,
    deleteBook,
    updateOrderStatus,
    updateMessageStatus,
    seedDatabase,
    isAdminOpen,
    setIsAdminOpen,
    setIsAuthOpen,
    setActiveView,
  } = useStore();

  const [activeTab, setActiveTab] = useState("dashboard");
  const [isSeeding, setIsSeeding] = useState(false);

  // Search/Filter states inside admin
  const [bookSearch, setBookSearch] = useState("");
  const [userSearch, setUserSearch] = useState("");
  const [orderSearch, setOrderSearch] = useState("");

  // Book Modal state (Add / Edit)
  const [editingBook, setEditingBook] = useState(null);
  const [isBookModalOpen, setIsBookModalOpen] = useState(false);
  const [bookForm, setBookForm] = useState({
    title: "",
    author: "",
    category: "Fiction",
    description: "",
    price: 19.99,
    originalPrice: 24.99,
    discountPercentage: 20,
    image:
      "https://images.unsplash.com/photo-1544716278-ca5e3f4abd8c?auto=format&fit=crop&q=80&w=600",
    stock: 20,
    rating: 4.8,
    reviewCount: 10,
    pages: 300,
    isbn: "978-0123456789",
    publishedYear: 2026,
  });

  // User Modal state (Add / Edit)
  const [editingUser, setEditingUser] = useState(null);
  const [isUserModalOpen, setIsUserModalOpen] = useState(false);
  const [userForm, setUserForm] = useState({
    name: "",
    email: "",
    password: "",
    role: "customer",
    avatar:
      "https://images.unsplash.com/photo-1534528741775-53994a69daeb?auto=format&fit=crop&q=80&w=200",
  });

  if (!isAdminOpen) return null;

  // Access denied guard
  if (!hasAdminAccess) {
    return (
      <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-slate-900/80 backdrop-blur-sm">
        <div className="bg-white rounded-3xl p-8 max-w-md w-full text-center space-y-4 border border-rose-200 shadow-2xl">
          <div className="w-16 h-16 bg-rose-100 text-[#ff2e63] rounded-full flex items-center justify-center mx-auto">
            <Lock className="w-8 h-8" />
          </div>
          <h3 className="text-2xl font-black text-slate-900">
            Access Restricted
          </h3>
          <p className="text-sm text-slate-600">
            The Admin Portal requires an{" "}
            <strong className="text-slate-800">Admin</strong> or{" "}
            <strong className="text-slate-800">Editor</strong> account role.
          </p>
          <div className="pt-2 flex flex-col gap-2">
            <button
              onClick={() => {
                setIsAdminOpen(false);
                setIsAuthOpen(true);
              }}
              className="bg-indigo-600 text-white font-bold py-3 rounded-xl shadow-md hover:bg-indigo-700 transition-colors"
            >
              Sign In with Admin Account
            </button>
            <button
              onClick={() => setIsAdminOpen(false)}
              className="text-slate-500 hover:text-slate-800 font-semibold text-xs pt-1"
            >
              Return to Bookstore
            </button>
          </div>
        </div>
      </div>
    );
  }

  // Calculate Dashboard Metrics
  const totalRevenue = orders.reduce(
    (s, o) => s + (o.status !== "cancelled" ? o.totalAmount : 0),
    0
  );
  const totalBooks = books.length;
  const activeOrdersCount = orders.filter(
    (o) => o.status === "pending" || o.status === "processing"
  ).length;
  const totalUsersCount = usersList.length;

  const handleOpenAddBook = () => {
    setEditingBook(null);
    setBookForm({
      title: "",
      author: "",
      category: "Fiction",
      description: "",
      price: 15.99,
      originalPrice: 19.99,
      discountPercentage: 20,
      image:
        "https://images.unsplash.com/photo-1544716278-ca5e3f4abd8c?auto=format&fit=crop&q=80&w=600",
      stock: 25,
      rating: 4.8,
      reviewCount: 12,
      pages: 280,
      isbn: `978-${Math.floor(1000000000 + Math.random() * 9000000000)}`,
      publishedYear: 2026,
    });
    setIsBookModalOpen(true);
  };

  const handleOpenEditBook = (book) => {
    setEditingBook(book);
    setBookForm(book);
    setIsBookModalOpen(true);
  };

  const handleBookFormSubmit = (e) => {
    e.preventDefault();
    if (!bookForm.title || !bookForm.author || !bookForm.price) {
      alert("Title, Author, and Price are required.");
      return;
    }

    if (editingBook) {
      updateBook(editingBook.id, bookForm);
    } else {
      addBook(bookForm);
    }

    setIsBookModalOpen(false);
  };

  const handleOpenAddUser = () => {
    setEditingUser(null);
    setUserForm({
      name: "",
      email: "",
      password: "",
      role: "customer",
      avatar: `https://api.dicebear.com/7.x/avataaars/svg?seed=${Date.now()}`,
    });
    setIsUserModalOpen(true);
  };

  const handleOpenEditUser = (user) => {
    setEditingUser(user);
    setUserForm({
      name: user.name,
      email: user.email,
      password: user.password || "",
      role: user.role,
      avatar:
        user.avatar ||
        "https://images.unsplash.com/photo-1534528741775-53994a69daeb?auto=format&fit=crop&q=80&w=200",
    });
    setIsUserModalOpen(true);
  };

  const handleUserFormSubmit = (e) => {
    e.preventDefault();
    if (!userForm.name || !userForm.email) {
      alert("Name and Email are required.");
      return;
    }

    if (editingUser) {
      const updateData = {
        name: userForm.name,
        email: userForm.email,
        role: userForm.role,
        avatar: userForm.avatar,
      };
      if (userForm.password && userForm.password.trim()) {
        updateData.password = userForm.password.trim();
      }
      updateUser(editingUser.id, updateData);
    } else {
      addUser({
        ...userForm,
        password: userForm.password ? userForm.password.trim() : "password123",
      });
    }

    setIsUserModalOpen(false);
  };

  const filteredAdminBooks = books.filter(
    (b) =>
      b.title.toLowerCase().includes(bookSearch.toLowerCase()) ||
      b.author.toLowerCase().includes(bookSearch.toLowerCase()) ||
      b.category.toLowerCase().includes(bookSearch.toLowerCase())
  );

  const filteredAdminUsers = usersList.filter(
    (u) =>
      u.name.toLowerCase().includes(userSearch.toLowerCase()) ||
      u.email.toLowerCase().includes(userSearch.toLowerCase()) ||
      u.role.toLowerCase().includes(userSearch.toLowerCase())
  );

  const filteredAdminOrders = orders.filter(
    (o) =>
      o.id.toLowerCase().includes(orderSearch.toLowerCase()) ||
      o.userName.toLowerCase().includes(orderSearch.toLowerCase()) ||
      o.userEmail.toLowerCase().includes(orderSearch.toLowerCase())
  );

  return (
    <div className="fixed inset-0 z-50 flex bg-slate-900/80 backdrop-blur-sm overflow-hidden animate-fadeIn">
      <div className="flex h-full w-full max-w-7xl mx-auto my-0 sm:my-4 sm:rounded-2xl bg-slate-50 overflow-hidden font-sans text-slate-900 shadow-2xl border border-slate-800">
        {/* Dark Sidebar */}
        <aside className="w-64 bg-slate-900 text-slate-300 flex flex-col border-r border-slate-800 shrink-0">
          <div className="p-6 flex items-center justify-between border-b border-slate-800/80">
            <div className="flex items-center gap-3">
              <div className="w-8 h-8 bg-indigo-600 rounded-lg flex items-center justify-center font-bold text-white shadow-sm">
                A
              </div>
              <div>
                <span className="text-lg font-bold text-white tracking-tight block leading-tight">
                  AdminPortal
                </span>
                <span className="text-[10px] text-slate-400 uppercase font-mono">
                  BookStore Control
                </span>
              </div>
            </div>
            <button
              onClick={() => {
                setIsAdminOpen(false);
                setActiveView("home");
              }}
              className="text-slate-400 hover:text-white p-1 rounded-lg sm:hidden"
            >
              <X className="w-5 h-5" />
            </button>
          </div>

          <nav className="flex-1 px-4 space-y-1.5 mt-4">
            <button
              onClick={() => setActiveTab("dashboard")}
              className={`w-full flex items-center gap-3 px-4 py-3 rounded-lg text-sm font-semibold transition-colors ${
                activeTab === "dashboard"
                  ? "bg-indigo-600 text-white shadow-sm"
                  : "hover:bg-slate-800 text-slate-300"
              }`}
            >
              <TrendingUp className="w-4 h-4" />
              <span>Dashboard</span>
            </button>

            <button
              onClick={() => setActiveTab("books")}
              className={`w-full flex items-center gap-3 px-4 py-3 rounded-lg text-sm font-semibold transition-colors ${
                activeTab === "books"
                  ? "bg-indigo-600 text-white shadow-sm"
                  : "hover:bg-slate-800 text-slate-300"
              }`}
            >
              <BookOpen className="w-4 h-4" />
              <span>Books Catalog</span>
            </button>

            <button
              onClick={() => setActiveTab("orders")}
              className={`w-full flex items-center gap-3 px-4 py-3 rounded-lg text-sm font-semibold transition-colors ${
                activeTab === "orders"
                  ? "bg-indigo-600 text-white shadow-sm"
                  : "hover:bg-slate-800 text-slate-300"
              }`}
            >
              <ShoppingBag className="w-4 h-4" />
              <span>Customer Orders</span>
            </button>

            {isAdmin && (
              <button
                onClick={() => setActiveTab("users")}
                className={`w-full flex items-center gap-3 px-4 py-3 rounded-lg text-sm font-semibold transition-colors ${
                  activeTab === "users"
                    ? "bg-indigo-600 text-white shadow-sm"
                    : "hover:bg-slate-800 text-slate-300"
                }`}
              >
                <Users className="w-4 h-4" />
                <span>User Roles</span>
              </button>
            )}

            <button
              onClick={() => setActiveTab("messages")}
              className={`w-full flex items-center gap-3 px-4 py-3 rounded-lg text-sm font-semibold transition-colors ${
                activeTab === "messages"
                  ? "bg-indigo-600 text-white shadow-sm"
                  : "hover:bg-slate-800 text-slate-300"
              }`}
            >
              <MessageSquare className="w-4 h-4" />
              <span>Support Messages</span>
            </button>
          </nav>

          {/* Profile Card */}
          <div className="p-4 border-t border-slate-800 space-y-3">
            <div className="flex items-center gap-3 pt-1">
              {currentUser?.avatar ? (
                <img
                  src={currentUser.avatar}
                  alt={currentUser.name}
                  className="w-9 h-9 rounded-full object-cover border border-slate-700"
                />
              ) : (
                <div className="w-9 h-9 rounded-full bg-slate-700 flex items-center justify-center border border-slate-600 text-white font-bold text-xs">
                  {currentUser?.name.charAt(0) || "U"}
                </div>
              )}
              <div className="overflow-hidden">
                <p className="text-xs font-semibold text-white truncate">
                  {currentUser?.name}
                </p>
                <p className="text-[10px] text-indigo-400 uppercase font-bold tracking-wider">
                  {currentUser?.role}
                </p>
              </div>
            </div>
          </div>
        </aside>

        {/* Main Content Area */}
        <main className="flex-1 flex flex-col overflow-hidden bg-slate-50">
          {/* Header Bar */}
          <header className="h-16 bg-white border-b border-slate-200 flex items-center justify-between px-6 sm:px-8 shadow-xs shrink-0">
            <div className="flex items-center gap-2 text-slate-500 text-xs sm:text-sm font-medium">
              <span>Management</span>
              <span className="text-slate-300">/</span>
              <span className="text-indigo-600 font-bold capitalize">
                {activeTab === "dashboard"
                  ? "Overview Stats"
                  : `${activeTab} Management`}
              </span>
            </div>

            <div className="flex items-center gap-3">
              <button
                onClick={async () => {
                  setIsSeeding(true);
                  await seedDatabase();
                  setIsSeeding(false);
                }}
                disabled={isSeeding}
                className="bg-emerald-50 text-emerald-700 border border-emerald-200 px-3.5 py-2 rounded-lg text-xs font-bold hover:bg-emerald-100 transition-colors flex items-center gap-2 shadow-2xs cursor-pointer disabled:opacity-50"
                title="Sync all default books (b-1 to b-11), messages, and orders to Firebase Firestore"
              >
                <Database
                  className={`w-3.5 h-3.5 ${
                    isSeeding ? "animate-spin" : "text-emerald-600"
                  }`}
                />
                <span>
                  {isSeeding
                    ? "Syncing to Firebase..."
                    : "Push / Sync to Firebase"}
                </span>
              </button>

              {activeTab === "books" && (
                <button
                  onClick={handleOpenAddBook}
                  className="bg-indigo-600 text-white px-4 py-2 rounded-lg text-xs sm:text-sm font-semibold hover:bg-indigo-700 transition-colors flex items-center gap-1.5 shadow-xs cursor-pointer"
                >
                  <Plus className="w-4 h-4" />
                  <span>Add New Book</span>
                </button>
              )}

              {activeTab === "users" && isAdmin && (
                <button
                  onClick={handleOpenAddUser}
                  className="bg-indigo-600 text-white px-4 py-2 rounded-lg text-xs sm:text-sm font-semibold hover:bg-indigo-700 transition-colors flex items-center gap-1.5 shadow-xs cursor-pointer"
                >
                  <UserPlus className="w-4 h-4" />
                  <span>Add New User</span>
                </button>
              )}

              <button
                onClick={() => {
                  setIsAdminOpen(false);
                  setActiveView("home");
                }}
                className="p-2 text-slate-400 hover:text-slate-700 transition-colors rounded-lg hover:bg-slate-100"
                title="Exit Admin Portal"
              >
                <X className="w-5 h-5" />
              </button>
            </div>
          </header>

          {/* Section Canvas */}
          <section className="p-6 sm:p-8 flex-1 flex flex-col gap-6 overflow-y-auto">
            {/* TAB 1: DASHBOARD OVERVIEW */}
            {activeTab === "dashboard" && (
              <div className="space-y-6">
                {/* 3 Metric Cards */}
                <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                  <div className="bg-white p-6 rounded-xl border border-slate-200 shadow-xs">
                    <p className="text-xs font-bold text-slate-500 uppercase tracking-wide">
                      Total Sales Revenue
                    </p>
                    <h3 className="text-3xl font-black text-slate-900 mt-2">
                      ${totalRevenue.toFixed(2)}
                    </h3>
                    <p className="text-xs text-emerald-600 font-bold mt-2 flex items-center gap-1">
                      <span>↑ 12% from last month</span>
                    </p>
                  </div>

                  <div className="bg-white p-6 rounded-xl border border-slate-200 shadow-xs">
                    <p className="text-xs font-bold text-slate-500 uppercase tracking-wide">
                      Active Content Items
                    </p>
                    <h3 className="text-3xl font-black text-slate-900 mt-2">
                      {totalBooks}
                    </h3>
                    <p className="text-xs text-slate-500 font-semibold mt-2">
                      Across 8 categories
                    </p>
                  </div>

                  <div className="bg-white p-6 rounded-xl border border-slate-200 shadow-xs">
                    <p className="text-xs font-bold text-slate-500 uppercase tracking-wide">
                      System Security Status
                    </p>
                    <h3 className="text-3xl font-black text-emerald-600 mt-2 flex items-center gap-2">
                      <span className="w-3 h-3 rounded-full bg-emerald-500 inline-block animate-pulse"></span>
                      Healthy
                    </h3>
                    <p className="text-xs text-slate-500 font-semibold mt-2">
                      Last audit: 2h ago
                    </p>
                  </div>
                </div>

                {/* Dashboard Table Component */}
                <div className="bg-white border border-slate-200 rounded-xl shadow-xs flex flex-col overflow-hidden">
                  <div className="px-6 py-4 border-b border-slate-200 bg-slate-50/50 flex justify-between items-center">
                    <h2 className="font-bold text-slate-900 text-sm">
                      Recent Customer Orders
                    </h2>
                    <button
                      onClick={() => setActiveTab("orders")}
                      className="text-xs text-indigo-600 font-semibold hover:underline"
                    >
                      View All Orders &rarr;
                    </button>
                  </div>

                  <div className="overflow-x-auto">
                    <table className="w-full text-left border-collapse text-xs">
                      <thead className="bg-white border-b border-slate-200 text-slate-500 uppercase font-bold text-[10px]">
                        <tr>
                          <th className="px-6 py-3.5">Order ID</th>
                          <th className="px-6 py-3.5">Customer Info</th>
                          <th className="px-6 py-3.5">Items</th>
                          <th className="px-6 py-3.5">Amount</th>
                          <th className="px-6 py-3.5">Status</th>
                          <th className="px-6 py-3.5 text-right">Date</th>
                        </tr>
                      </thead>
                      <tbody className="divide-y divide-slate-100 text-sm">
                        {orders.slice(0, 5).map((o) => (
                          <tr
                            key={o.id}
                            className="hover:bg-slate-50/60 transition-colors"
                          >
                            <td className="px-6 py-4 font-mono font-bold text-slate-900">
                              {o.id}
                            </td>
                            <td className="px-6 py-4">
                              <span className="font-semibold text-slate-900 block">
                                {o.userName}
                              </span>
                              <span className="text-xs text-slate-500">
                                {o.userEmail}
                              </span>
                            </td>
                            <td className="px-6 py-4 text-xs text-slate-600">
                              {o.items.length} book(s)
                            </td>
                            <td className="px-6 py-4 font-bold text-emerald-600">
                              ${o.totalAmount.toFixed(2)}
                            </td>
                            <td className="px-6 py-4">
                              <span className="px-2.5 py-1 bg-indigo-50 text-indigo-700 rounded-md text-xs font-bold border border-indigo-100 uppercase">
                                {o.status}
                              </span>
                            </td>
                            <td className="px-6 py-4 text-xs text-slate-500 text-right">
                              {new Date(o.createdAt).toLocaleDateString()}
                            </td>
                          </tr>
                        ))}
                      </tbody>
                    </table>
                  </div>
                </div>
              </div>
            )}

            {/* TAB 2: BOOKS MANAGEMENT */}
            {activeTab === "books" && (
              <div className="bg-white border border-slate-200 rounded-xl shadow-xs flex flex-col overflow-hidden">
                <div className="px-6 py-4 border-b border-slate-200 bg-slate-50/50 flex flex-wrap justify-between items-center gap-4">
                  <div className="relative">
                    <input
                      type="text"
                      placeholder="Search books..."
                      value={bookSearch}
                      onChange={(e) => setBookSearch(e.target.value)}
                      className="pl-9 pr-4 py-2 border border-slate-200 rounded-full text-xs focus:outline-none focus:ring-2 focus:ring-indigo-500/20 focus:border-indigo-500 w-64 bg-white"
                    />
                    <Search className="w-4 h-4 text-slate-400 absolute left-3 top-2.5" />
                  </div>
                  <span className="text-xs text-slate-500 font-medium">
                    Showing {filteredAdminBooks.length} books
                  </span>
                </div>

                <div className="overflow-x-auto">
                  <table className="w-full text-left border-collapse text-xs">
                    <thead className="bg-white border-b border-slate-200 text-slate-500 uppercase font-bold text-[10px]">
                      <tr>
                        <th className="px-6 py-3.5">Cover</th>
                        <th className="px-6 py-3.5">Title & Author</th>
                        <th className="px-6 py-3.5">Category</th>
                        <th className="px-6 py-3.5">Price</th>
                        <th className="px-6 py-3.5">Stock</th>
                        <th className="px-6 py-3.5 text-right">Action</th>
                      </tr>
                    </thead>
                    <tbody className="divide-y divide-slate-100 text-xs">
                      {filteredAdminBooks.map((b) => (
                        <tr
                          key={b.id}
                          className="hover:bg-slate-50/60 transition-colors"
                        >
                          <td className="px-6 py-3">
                            <img
                              src={b.image}
                              alt={b.title}
                              className="w-10 h-12 object-cover rounded border border-slate-200 shadow-2xs"
                            />
                          </td>
                          <td className="px-6 py-3">
                            <span className="font-bold text-slate-900 block max-w-xs truncate">
                              {b.title}
                            </span>
                            <span className="text-[11px] text-slate-500">
                              By {b.author}
                            </span>
                          </td>
                          <td className="px-6 py-3">
                            <span className="px-2 py-1 bg-slate-100 text-slate-700 rounded-md text-[11px] font-bold border border-slate-200 uppercase">
                              {b.category}
                            </span>
                          </td>
                          <td className="px-6 py-3 font-bold text-slate-900">
                            ${b.price.toFixed(2)}
                          </td>
                          <td className="px-6 py-3">
                            <span
                              className={`font-semibold ${
                                b.stock < 10
                                  ? "text-rose-600"
                                  : "text-slate-700"
                              }`}
                            >
                              {b.stock} units
                            </span>
                          </td>
                          <td className="px-6 py-3 text-right">
                            <div className="flex items-center justify-end gap-2">
                              <button
                                onClick={() => handleOpenEditBook(b)}
                                className="p-1.5 text-indigo-600 hover:bg-indigo-50 rounded-md transition-colors"
                                title="Edit"
                              >
                                <Edit3 className="w-4 h-4" />
                              </button>
                              <button
                                onClick={() => {
                                  if (confirm(`Delete "${b.title}"?`))
                                    deleteBook(b.id);
                                }}
                                className="p-1.5 text-rose-600 hover:bg-rose-50 rounded-md transition-colors"
                                title="Delete"
                              >
                                <Trash2 className="w-4 h-4" />
                              </button>
                            </div>
                          </td>
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </div>
              </div>
            )}

            {/* TAB 3: ORDERS MANAGEMENT */}
            {activeTab === "orders" && (
              <div className="bg-white border border-slate-200 rounded-xl shadow-xs flex flex-col overflow-hidden">
                <div className="px-6 py-4 border-b border-slate-200 bg-slate-50/50 flex justify-between items-center">
                  <div className="relative">
                    <input
                      type="text"
                      placeholder="Search orders..."
                      value={orderSearch}
                      onChange={(e) => setOrderSearch(e.target.value)}
                      className="pl-9 pr-4 py-2 border border-slate-200 rounded-full text-xs focus:outline-none focus:ring-2 focus:ring-indigo-500/20 focus:border-indigo-500 w-64 bg-white"
                    />
                    <Search className="w-4 h-4 text-slate-400 absolute left-3 top-2.5" />
                  </div>
                </div>

                <div className="p-6 space-y-4">
                  {filteredAdminOrders.map((o) => (
                    <div
                      key={o.id}
                      className="border border-slate-200 rounded-xl p-4 bg-slate-50/50 space-y-3"
                    >
                      <div className="flex flex-wrap items-center justify-between gap-2 border-b border-slate-200 pb-2">
                        <div>
                          <span className="font-mono font-bold text-slate-900 text-sm">
                            {o.id}
                          </span>
                          <span className="text-xs text-slate-500 ml-2">
                            • {new Date(o.createdAt).toLocaleString()}
                          </span>
                          <p className="text-xs text-slate-700 font-medium">
                            Customer: {o.userName} ({o.userEmail})
                          </p>
                        </div>
                        <div className="flex items-center gap-3">
                          <span className="font-bold text-emerald-600">
                            ${o.totalAmount.toFixed(2)}
                          </span>
                          <select
                            value={o.status}
                            onChange={(e) =>
                              updateOrderStatus(o.id, e.target.value)
                            }
                            className="border border-slate-300 rounded-lg text-xs p-1.5 bg-white font-bold text-slate-800"
                          >
                            <option value="pending">Pending</option>
                            <option value="processing">Processing</option>
                            <option value="shipped">Shipped</option>
                            <option value="delivered">Delivered</option>
                            <option value="cancelled">Cancelled</option>
                          </select>
                        </div>
                      </div>
                      <div className="text-xs text-slate-500">
                        Address: {o.shippingAddress}
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            )}

            {/* TAB 4: USER ROLES MANAGEMENT */}
            {activeTab === "users" && isAdmin && (
              <div className="bg-white border border-slate-200 rounded-xl shadow-xs flex flex-col overflow-hidden">
                <div className="px-6 py-4 border-b border-slate-200 bg-slate-50/50 flex justify-between items-center">
                  <h2 className="font-bold text-slate-800 text-sm">
                    User Permissions & Roles
                  </h2>
                  <div className="relative">
                    <input
                      type="text"
                      placeholder="Search users..."
                      value={userSearch}
                      onChange={(e) => setUserSearch(e.target.value)}
                      className="pl-9 pr-4 py-2 border border-slate-200 rounded-full text-xs focus:outline-none focus:ring-2 focus:ring-indigo-500/20 focus:border-indigo-500 w-64 bg-white"
                    />
                    <Search className="w-4 h-4 text-slate-400 absolute left-3 top-2.5" />
                  </div>
                </div>

                <div className="overflow-x-auto">
                  <table className="w-full text-left border-collapse text-xs">
                    <thead className="bg-white border-b border-slate-200 text-slate-500 uppercase font-bold text-[10px]">
                      <tr>
                        <th className="px-6 py-4">User Information</th>
                        <th className="px-6 py-4">Assigned Role</th>
                        <th className="px-6 py-4">Status</th>
                        <th className="px-6 py-4 text-right">Action</th>
                      </tr>
                    </thead>
                    <tbody className="divide-y divide-slate-100 text-sm">
                      {filteredAdminUsers.map((u) => (
                        <tr key={u.id} className="hover:bg-slate-50/50">
                          <td className="px-6 py-4">
                            <div className="flex items-center gap-3">
                              <img
                                src={
                                  u.avatar ||
                                  "https://images.unsplash.com/photo-1534528741775-53994a69daeb?auto=format&fit=crop&q=80&w=200"
                                }
                                alt={u.name}
                                className="w-8 h-8 rounded-full object-cover border border-slate-200"
                              />
                              <div className="flex flex-col">
                                <span className="font-semibold text-slate-900">
                                  {u.name}
                                </span>
                                <span className="text-xs text-slate-500">
                                  {u.email}
                                </span>
                              </div>
                            </div>
                          </td>
                          <td className="px-6 py-4">
                            <select
                              value={u.role}
                              onChange={(e) =>
                                updateUserRole(u.id, e.target.value)
                              }
                              className="px-2.5 py-1 bg-indigo-50 text-indigo-700 rounded-md text-xs font-bold border border-indigo-100 uppercase"
                            >
                              <option value="admin">ADMIN</option>
                              <option value="editor">EDITOR</option>
                              <option value="customer">CUSTOMER</option>
                            </select>
                          </td>
                          <td className="px-6 py-4">
                            <span
                              className={`flex items-center gap-1.5 font-medium text-xs ${
                                u.status === "active"
                                  ? "text-emerald-600"
                                  : "text-rose-600"
                              }`}
                            >
                              <span
                                className={`w-1.5 h-1.5 rounded-full ${
                                  u.status === "active"
                                    ? "bg-emerald-500"
                                    : "bg-rose-500"
                                }`}
                              ></span>
                              {u.status === "active" ? "Active" : "Suspended"}
                            </span>
                          </td>
                          <td className="px-6 py-4 text-right">
                            <div className="flex items-center justify-end gap-3">
                              <button
                                onClick={() => handleOpenEditUser(u)}
                                className="p-1.5 text-indigo-600 hover:bg-indigo-50 rounded-md transition-colors"
                                title="Edit User Details"
                              >
                                <Edit3 className="w-4 h-4" />
                              </button>
                              <button
                                onClick={() => toggleUserStatus(u.id)}
                                className="text-xs text-slate-600 font-bold hover:text-slate-900 hover:underline"
                              >
                                {u.status === "active" ? "Suspend" : "Activate"}
                              </button>
                              <button
                                onClick={() => {
                                  if (
                                    confirm(
                                      `Are you sure you want to delete user "${u.name}"?`
                                    )
                                  ) {
                                    deleteUser(u.id);
                                  }
                                }}
                                className="p-1.5 text-rose-600 hover:bg-rose-50 rounded-md transition-colors"
                                title="Delete User"
                              >
                                <Trash2 className="w-4 h-4" />
                              </button>
                            </div>
                          </td>
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </div>
              </div>
            )}

            {/* TAB 5: MESSAGES */}
            {activeTab === "messages" && (
              <div className="bg-white border border-slate-200 rounded-xl shadow-xs p-6 space-y-4">
                <h3 className="font-bold text-slate-900 text-sm">
                  Customer Contact Messages
                </h3>
                {messages.length === 0 ? (
                  <p className="text-xs text-slate-500">No messages found.</p>
                ) : (
                  messages.map((m) => (
                    <div
                      key={m.id}
                      className="p-4 border border-slate-200 rounded-lg bg-slate-50/50 space-y-2"
                    >
                      <div className="flex justify-between items-center text-xs">
                        <span className="font-bold text-slate-900">
                          {m.name} ({m.email})
                        </span>
                        <span className="text-slate-400">
                          {new Date(m.createdAt).toLocaleString()}
                        </span>
                      </div>
                      <p className="text-xs text-slate-700 bg-white p-3 rounded border border-slate-200">
                        "{m.message}"
                      </p>
                    </div>
                  ))
                )}
              </div>
            )}
          </section>
        </main>
      </div>

      {/* Book Add/Edit Modal */}
      {isBookModalOpen && (
        <div className="fixed inset-0 z-[60] flex items-center justify-center p-4 bg-slate-950/80 backdrop-blur-xs">
          <div className="bg-white border border-slate-200 text-slate-900 rounded-2xl max-w-lg w-full p-6 space-y-4 max-h-[90vh] overflow-y-auto shadow-2xl">
            <div className="flex items-center justify-between border-b border-slate-200 pb-3">
              <h3 className="text-lg font-extrabold text-slate-900">
                {editingBook ? "Edit Book Item" : "Add New Book to Catalog"}
              </h3>
              <button
                onClick={() => setIsBookModalOpen(false)}
                className="p-1 text-slate-400 hover:text-slate-700"
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            <form onSubmit={handleBookFormSubmit} className="space-y-3 text-xs">
              <div>
                <label className="block font-bold text-slate-700 mb-1">
                  Book Title *
                </label>
                <input
                  type="text"
                  required
                  value={bookForm.title || ""}
                  onChange={(e) =>
                    setBookForm({ ...bookForm, title: e.target.value })
                  }
                  className="w-full bg-slate-50 border border-slate-200 rounded-lg p-2.5 text-slate-900 focus:outline-none focus:border-indigo-500"
                />
              </div>

              <div className="grid grid-cols-2 gap-3">
                <div>
                  <label className="block font-bold text-slate-700 mb-1">
                    Author Name *
                  </label>
                  <input
                    type="text"
                    required
                    value={bookForm.author || ""}
                    onChange={(e) =>
                      setBookForm({ ...bookForm, author: e.target.value })
                    }
                    className="w-full bg-slate-50 border border-slate-200 rounded-lg p-2.5 text-slate-900 focus:outline-none focus:border-indigo-500"
                  />
                </div>

                <div>
                  <label className="block font-bold text-slate-700 mb-1">
                    Category
                  </label>
                  <select
                    value={bookForm.category || "Fiction"}
                    onChange={(e) =>
                      setBookForm({ ...bookForm, category: e.target.value })
                    }
                    className="w-full bg-slate-50 border border-slate-200 rounded-lg p-2.5 text-slate-900 focus:outline-none focus:border-indigo-500"
                  >
                    <option value="Fiction">Fiction</option>
                    <option value="Romance">Romance</option>
                    <option value="Classics">Classics</option>
                    <option value="Personal Finance">Personal Finance</option>
                    <option value="Self-Help">Self-Help</option>
                    <option value="Memoir">Memoir</option>
                    <option value="Fantasy">Fantasy</option>
                    <option value="Philosophy">Philosophy</option>
                  </select>
                </div>
              </div>

              <div className="grid grid-cols-3 gap-3">
                <div>
                  <label className="block font-bold text-slate-700 mb-1">
                    Price ($) *
                  </label>
                  <input
                    type="number"
                    step="0.01"
                    required
                    value={bookForm.price || 0}
                    onChange={(e) =>
                      setBookForm({
                        ...bookForm,
                        price: parseFloat(e.target.value) || 0,
                      })
                    }
                    className="w-full bg-slate-50 border border-slate-200 rounded-lg p-2.5 text-slate-900 focus:outline-none focus:border-indigo-500"
                  />
                </div>

                <div>
                  <label className="block font-bold text-slate-700 mb-1">
                    Original Price ($)
                  </label>
                  <input
                    type="number"
                    step="0.01"
                    value={bookForm.originalPrice || 0}
                    onChange={(e) =>
                      setBookForm({
                        ...bookForm,
                        originalPrice: parseFloat(e.target.value) || 0,
                      })
                    }
                    className="w-full bg-slate-50 border border-slate-200 rounded-lg p-2.5 text-slate-900 focus:outline-none focus:border-indigo-500"
                  />
                </div>

                <div>
                  <label className="block font-bold text-slate-700 mb-1">
                    Discount %
                  </label>
                  <input
                    type="number"
                    value={bookForm.discountPercentage || 0}
                    onChange={(e) =>
                      setBookForm({
                        ...bookForm,
                        discountPercentage: parseInt(e.target.value) || 0,
                      })
                    }
                    className="w-full bg-slate-50 border border-slate-200 rounded-lg p-2.5 text-slate-900 focus:outline-none focus:border-indigo-500"
                  />
                </div>
              </div>

              <div>
                <label className="block font-bold text-slate-700 mb-1">
                  Cover Image URL
                </label>
                <input
                  type="text"
                  value={bookForm.image || ""}
                  onChange={(e) =>
                    setBookForm({ ...bookForm, image: e.target.value })
                  }
                  className="w-full bg-slate-50 border border-slate-200 rounded-lg p-2.5 text-slate-900 focus:outline-none focus:border-indigo-500"
                />
              </div>

              <div>
                <label className="block font-bold text-slate-700 mb-1">
                  Synopsis Description
                </label>
                <textarea
                  rows={3}
                  value={bookForm.description || ""}
                  onChange={(e) =>
                    setBookForm({ ...bookForm, description: e.target.value })
                  }
                  className="w-full bg-slate-50 border border-slate-200 rounded-lg p-2.5 text-slate-900 focus:outline-none focus:border-indigo-500 resize-none"
                ></textarea>
              </div>

              <div className="grid grid-cols-2 gap-3">
                <div>
                  <label className="block font-bold text-slate-700 mb-1">
                    Stock Quantity
                  </label>
                  <input
                    type="number"
                    value={bookForm.stock || 0}
                    onChange={(e) =>
                      setBookForm({
                        ...bookForm,
                        stock: parseInt(e.target.value) || 0,
                      })
                    }
                    className="w-full bg-slate-50 border border-slate-200 rounded-lg p-2.5 text-slate-900 focus:outline-none focus:border-indigo-500"
                  />
                </div>

                <div>
                  <label className="block font-bold text-slate-700 mb-1">
                    Pages
                  </label>
                  <input
                    type="number"
                    value={bookForm.pages || 300}
                    onChange={(e) =>
                      setBookForm({
                        ...bookForm,
                        pages: parseInt(e.target.value) || 0,
                      })
                    }
                    className="w-full bg-slate-50 border border-slate-200 rounded-lg p-2.5 text-slate-900 focus:outline-none focus:border-indigo-500"
                  />
                </div>
              </div>

              <div className="pt-3 flex items-center justify-end gap-3">
                <button
                  type="button"
                  onClick={() => setIsBookModalOpen(false)}
                  className="px-4 py-2 text-slate-500 hover:text-slate-800 font-semibold"
                >
                  Cancel
                </button>
                <button
                  type="submit"
                  className="bg-indigo-600 hover:bg-indigo-700 text-white font-bold px-6 py-2 rounded-lg shadow-sm cursor-pointer"
                >
                  Save Book Item
                </button>
              </div>
            </form>
          </div>
        </div>
      )}

      {/* User Add/Edit Modal */}
      {isUserModalOpen && (
        <div className="fixed inset-0 z-[60] flex items-center justify-center p-4 bg-slate-950/80 backdrop-blur-xs">
          <div className="bg-white border border-slate-200 text-slate-900 rounded-2xl max-w-md w-full p-6 space-y-4 shadow-2xl">
            <div className="flex items-center justify-between border-b border-slate-200 pb-3">
              <h3 className="text-lg font-extrabold text-slate-900">
                {editingUser ? "Edit User Profile" : "Add New User Account"}
              </h3>
              <button
                onClick={() => setIsUserModalOpen(false)}
                className="p-1 text-slate-400 hover:text-slate-700"
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            <form onSubmit={handleUserFormSubmit} className="space-y-3 text-xs">
              <div>
                <label className="block font-bold text-slate-700 mb-1">
                  Full Name *
                </label>
                <input
                  type="text"
                  required
                  placeholder="e.g. John Doe"
                  value={userForm.name}
                  onChange={(e) =>
                    setUserForm({ ...userForm, name: e.target.value })
                  }
                  className="w-full bg-slate-50 border border-slate-200 rounded-lg p-2.5 text-slate-900 focus:outline-none focus:border-indigo-500"
                />
              </div>

              <div>
                <label className="block font-bold text-slate-700 mb-1">
                  Email Address *
                </label>
                <input
                  type="email"
                  required
                  placeholder="e.g. john@example.com"
                  value={userForm.email}
                  onChange={(e) =>
                    setUserForm({ ...userForm, email: e.target.value })
                  }
                  className="w-full bg-slate-50 border border-slate-200 rounded-lg p-2.5 text-slate-900 focus:outline-none focus:border-indigo-500"
                />
              </div>

              <div>
                <label className="block font-bold text-slate-700 mb-1">
                  Password {editingUser ? "(Leave empty to keep current)" : "*"}
                </label>
                <input
                  type="password"
                  required={!editingUser}
                  placeholder={
                    editingUser
                      ? "Enter new password or leave blank"
                      : "e.g. securepass123"
                  }
                  value={userForm.password || ""}
                  onChange={(e) =>
                    setUserForm({ ...userForm, password: e.target.value })
                  }
                  className="w-full bg-slate-50 border border-slate-200 rounded-lg p-2.5 text-slate-900 focus:outline-none focus:border-indigo-500"
                />
              </div>

              <div>
                <label className="block font-bold text-slate-700 mb-1">
                  Account Role
                </label>
                <select
                  value={userForm.role}
                  onChange={(e) =>
                    setUserForm({ ...userForm, role: e.target.value })
                  }
                  className="w-full bg-slate-50 border border-slate-200 rounded-lg p-2.5 text-slate-900 focus:outline-none focus:border-indigo-500 uppercase font-bold"
                >
                  <option value="admin">ADMIN (Full Access)</option>
                  <option value="editor">EDITOR (Catalog Only)</option>
                  <option value="customer">CUSTOMER (Shopper)</option>
                </select>
              </div>

              <div>
                <label className="block font-bold text-slate-700 mb-1">
                  Avatar Image URL
                </label>
                <input
                  type="text"
                  value={userForm.avatar}
                  onChange={(e) =>
                    setUserForm({ ...userForm, avatar: e.target.value })
                  }
                  className="w-full bg-slate-50 border border-slate-200 rounded-lg p-2.5 text-slate-900 focus:outline-none focus:border-indigo-500"
                />
              </div>

              <div className="pt-3 flex items-center justify-end gap-3">
                <button
                  type="button"
                  onClick={() => setIsUserModalOpen(false)}
                  className="px-4 py-2 text-slate-500 hover:text-slate-800 font-semibold"
                >
                  Cancel
                </button>
                <button
                  type="submit"
                  className="bg-indigo-600 hover:bg-indigo-700 text-white font-bold px-6 py-2 rounded-lg shadow-sm cursor-pointer"
                >
                  Save Account
                </button>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  );
};
