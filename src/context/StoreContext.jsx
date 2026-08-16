import {
  addDoc,
  collection,
  deleteDoc,
  doc,
  onSnapshot,
  setDoc,
  updateDoc,
} from "firebase/firestore";
import { createContext, useContext, useEffect, useState } from "react";
import {
  INITIAL_BOOKS,
  INITIAL_MESSAGES,
  INITIAL_ORDERS,
  INITIAL_USERS,
} from "../data/initialData";
import { db } from "../firebase";

// Self-contained Firestore Seeding function
async function seedAllFirebaseData() {
  try {
    // 1. Seed Books (b-1 to b-11)
    for (const book of INITIAL_BOOKS) {
      try {
        const bookRef = doc(db, "books", book.id);
        await setDoc(
          bookRef,
          {
            id: book.id,
            title: book.title,
            author: book.author,
            category: book.category,
            description: book.description,
            price: book.price,
            originalPrice: book.originalPrice,
            discountPercentage: book.discountPercentage,
            image: book.image,
            rating: book.rating,
            reviewCount: book.reviewCount,
            stock: book.stock,
            featured: book.featured,
            pages: book.pages,
            isbn: book.isbn,
            publishedYear: book.publishedYear,
          },
          { merge: true }
        );
      } catch (err) {
        console.warn(`Error seeding book ${book.id}:`, err);
      }
    }

    // 2. Seed Messages (msg-1, msg-2)
    for (const msg of INITIAL_MESSAGES) {
      try {
        const msgRef = doc(db, "messages", msg.id);
        await setDoc(
          msgRef,
          {
            id: msg.id,
            name: msg.name,
            email: msg.email,
            phone: msg.phone || "",
            message: msg.message,
            createdAt: msg.createdAt,
            status: msg.status,
          },
          { merge: true }
        );
      } catch (err) {
        console.warn(`Error seeding message ${msg.id}:`, err);
      }
    }

    // 3. Seed Orders (ord-8821, ord-8822)
    for (const order of INITIAL_ORDERS) {
      try {
        const orderRef = doc(db, "orders", order.id);
        await setDoc(
          orderRef,
          {
            id: order.id,
            userId: order.userId,
            userName: order.userName,
            userEmail: order.userEmail,
            items: order.items,
            totalAmount: order.totalAmount,
            status: order.status,
            shippingAddress: order.shippingAddress,
            paymentMethod: order.paymentMethod,
            createdAt: order.createdAt,
          },
          { merge: true }
        );
      } catch (err) {
        console.warn(`Error seeding order ${order.id}:`, err);
      }
    }

    // 4. Seed Users (u-1, u-2, u-3)
    if (INITIAL_USERS && Array.isArray(INITIAL_USERS)) {
      for (const user of INITIAL_USERS) {
        try {
          const userRef = doc(db, "users", user.id);
          await setDoc(
            userRef,
            {
              id: user.id,
              name: user.name,
              email: user.email,
              role: user.role,
              avatar: user.avatar,
              createdAt: user.createdAt,
              status: user.status,
            },
            { merge: true }
          );
        } catch (err) {
          console.warn(`Error seeding user ${user.id}:`, err);
        }
      }
    }

    return { success: true };
  } catch (error) {
    console.error("Fatal Firebase seeding error:", error);
    return { success: false, error: error.message };
  }
}

const StoreContext = createContext(undefined);

export const StoreProvider = ({ children }) => {
  const [books, setBooks] = useState(() => {
    const saved = localStorage.getItem("bookstore_books");
    return saved ? JSON.parse(saved) : INITIAL_BOOKS;
  });

  const [cart, setCart] = useState(() => {
    const saved = localStorage.getItem("bookstore_cart");
    return saved ? JSON.parse(saved) : [];
  });

  const [wishlist, setWishlist] = useState(() => {
    const saved = localStorage.getItem("bookstore_wishlist");
    return saved ? JSON.parse(saved) : [];
  });

  const [orders, setOrders] = useState(() => {
    const saved = localStorage.getItem("bookstore_orders");
    return saved ? JSON.parse(saved) : INITIAL_ORDERS;
  });

  const [messages, setMessages] = useState(() => {
    const saved = localStorage.getItem("bookstore_messages");
    return saved ? JSON.parse(saved) : INITIAL_MESSAGES;
  });

  const [selectedCategory, setSelectedCategory] = useState("All");
  const [searchQuery, setSearchQuery] = useState("");
  const [activeView, setActiveView] = useState("home");
  const [selectedBook, setSelectedBook] = useState(null);

  const [isCartOpen, setIsCartOpen] = useState(false);
  const [isWishlistOpen, setIsWishlistOpen] = useState(false);
  const [isAuthOpen, setIsAuthOpen] = useState(false);
  const [isAdminOpen, setIsAdminOpen] = useState(false);

  const [toasts, setToasts] = useState([]);

  // 1. Real-time Firebase Firestore Books Synchronization & Initial Seeding
  useEffect(() => {
    let unsubscribe = () => {};
    try {
      const booksCol = collection(db, "books");
      unsubscribe = onSnapshot(
        booksCol,
        async (snapshot) => {
          if (!snapshot.empty) {
            const list = snapshot.docs.map((doc) => ({
              id: doc.id,
              ...doc.data(),
            }));
            setBooks(list);
          } else {
            // Seed all collections (books, orders, messages, users) to Firestore
            await seedAllFirebaseData();
            setBooks(INITIAL_BOOKS);
          }
        },
        (err) => {
          console.warn(
            "Firestore books listener notice (using local cache):",
            err.message
          );
        }
      );
    } catch (err) {
      console.warn("Firestore books connection error:", err);
    }
    return () => unsubscribe();
  }, []);

  // 2. Real-time Firebase Firestore Orders Synchronization
  useEffect(() => {
    let unsubscribe = () => {};
    try {
      const ordersCol = collection(db, "orders");
      unsubscribe = onSnapshot(
        ordersCol,
        (snapshot) => {
          if (!snapshot.empty) {
            const list = snapshot.docs.map((doc) => ({
              id: doc.id,
              ...doc.data(),
            }));
            // sort by createdAt desc
            list.sort(
              (a, b) => new Date(b.createdAt || 0) - new Date(a.createdAt || 0)
            );
            setOrders(list);
          }
        },
        (err) => {
          console.warn("Firestore orders listener notice:", err.message);
        }
      );
    } catch (err) {
      console.warn("Firestore orders connection error:", err);
    }
    return () => unsubscribe();
  }, []);

  // 3. Real-time Firebase Firestore Messages Synchronization
  useEffect(() => {
    let unsubscribe = () => {};
    try {
      const messagesCol = collection(db, "messages");
      unsubscribe = onSnapshot(
        messagesCol,
        (snapshot) => {
          if (!snapshot.empty) {
            const list = snapshot.docs.map((doc) => ({
              id: doc.id,
              ...doc.data(),
            }));
            list.sort(
              (a, b) => new Date(b.createdAt || 0) - new Date(a.createdAt || 0)
            );
            setMessages(list);
          }
        },
        (err) => {
          console.warn("Firestore messages listener notice:", err.message);
        }
      );
    } catch (err) {
      console.warn("Firestore messages connection error:", err);
    }
    return () => unsubscribe();
  }, []);

  // Local backups
  useEffect(() => {
    localStorage.setItem("bookstore_books", JSON.stringify(books));
  }, [books]);

  useEffect(() => {
    localStorage.setItem("bookstore_cart", JSON.stringify(cart));
  }, [cart]);

  useEffect(() => {
    localStorage.setItem("bookstore_wishlist", JSON.stringify(wishlist));
  }, [wishlist]);

  useEffect(() => {
    localStorage.setItem("bookstore_orders", JSON.stringify(orders));
  }, [orders]);

  useEffect(() => {
    localStorage.setItem("bookstore_messages", JSON.stringify(messages));
  }, [messages]);

  const showToast = (message, type = "success") => {
    const id = `toast-${Date.now()}-${Math.random()}`;
    setToasts((prev) => [...prev, { id, message, type }]);
    setTimeout(() => {
      setToasts((prev) => prev.filter((t) => t.id !== id));
    }, 3500);
  };

  // Cart operations
  const addToCart = (book, quantity = 1) => {
    setCart((prev) => {
      const existing = prev.find((item) => item.book.id === book.id);
      if (existing) {
        return prev.map((item) =>
          item.book.id === book.id
            ? { ...item, quantity: item.quantity + quantity }
            : item
        );
      }
      return [...prev, { book, quantity }];
    });
    showToast(`Added "${book.title}" to cart!`);
  };

  const removeFromCart = (bookId) => {
    setCart((prev) => prev.filter((item) => item.book.id !== bookId));
    showToast("Item removed from cart", "info");
  };

  const updateCartQuantity = (bookId, quantity) => {
    if (quantity <= 0) {
      removeFromCart(bookId);
      return;
    }
    setCart((prev) =>
      prev.map((item) =>
        item.book.id === bookId ? { ...item, quantity } : item
      )
    );
  };

  const clearCart = () => {
    setCart([]);
  };

  const cartCount = cart.reduce((sum, item) => sum + item.quantity, 0);
  const cartTotal = cart.reduce(
    (sum, item) => sum + item.book.price * item.quantity,
    0
  );

  // Wishlist operations
  const toggleWishlist = (bookId) => {
    const book = books.find((b) => b.id === bookId);
    setWishlist((prev) => {
      if (prev.includes(bookId)) {
        showToast(`Removed "${book?.title || "Book"}" from wishlist`, "info");
        return prev.filter((id) => id !== bookId);
      } else {
        showToast(`Saved "${book?.title || "Book"}" to wishlist!`);
        return [...prev, bookId];
      }
    });
  };

  const isInWishlist = (bookId) => wishlist.includes(bookId);

  // Book Firestore management
  const addBook = async (newBookData) => {
    const newBook = {
      ...newBookData,
      createdAt: new Date().toISOString(),
    };
    try {
      const docRef = await addDoc(collection(db, "books"), newBook);
      setBooks((prev) => [{ id: docRef.id, ...newBook }, ...prev]);
    } catch (e) {
      console.warn("Firestore add book error (using local):", e);
      const localBook = { ...newBook, id: `b-${Date.now()}` };
      setBooks((prev) => [localBook, ...prev]);
    }
    showToast(`Book "${newBook.title}" added successfully!`);
  };

  const updateBook = async (id, updatedBook) => {
    try {
      await updateDoc(doc(db, "books", id), updatedBook);
    } catch (e) {
      console.warn("Firestore update book error:", e);
    }
    setBooks((prev) =>
      prev.map((b) => (b.id === id ? { ...b, ...updatedBook } : b))
    );
    showToast("Book details updated!");
  };

  const deleteBook = async (id) => {
    try {
      await deleteDoc(doc(db, "books", id));
    } catch (e) {
      console.warn("Firestore delete book error:", e);
    }
    setBooks((prev) => prev.filter((b) => b.id !== id));
    showToast("Book deleted from catalog", "warning");
  };

  // Order Firestore management
  const createOrder = async (orderData) => {
    const newOrder = {
      userId: orderData.userId,
      userName: orderData.userName,
      userEmail: orderData.userEmail,
      items: cart.map((item) => ({
        bookId: item.book.id,
        title: item.book.title,
        price: item.book.price,
        quantity: item.quantity,
        image: item.book.image,
      })),
      totalAmount: cartTotal,
      status: "pending",
      shippingAddress: orderData.shippingAddress,
      paymentMethod: orderData.paymentMethod,
      createdAt: new Date().toISOString(),
    };

    try {
      const docRef = await addDoc(collection(db, "orders"), newOrder);
      const created = { id: docRef.id, ...newOrder };
      setOrders((prev) => [created, ...prev]);
      clearCart();
      showToast("Order placed successfully! Thank you for your purchase.");
      return created;
    } catch (e) {
      console.warn("Firestore order error (using local):", e);
      const localOrder = {
        id: `ord-${Math.floor(1000 + Math.random() * 9000)}`,
        ...newOrder,
      };
      setOrders((prev) => [localOrder, ...prev]);
      clearCart();
      showToast("Order placed successfully!");
      return localOrder;
    }
  };

  const updateOrderStatus = async (orderId, status) => {
    try {
      await updateDoc(doc(db, "orders", orderId), { status });
    } catch (e) {
      console.warn("Firestore order status error:", e);
    }
    setOrders((prev) =>
      prev.map((o) => (o.id === orderId ? { ...o, status } : o))
    );
    showToast(`Order status changed to ${status}`);
  };

  // Contact Message Firestore management
  const addMessage = async (msg) => {
    const newMsg = {
      name: msg.name,
      email: msg.email,
      phone: msg.phone || "",
      message: msg.message,
      createdAt: new Date().toISOString(),
      status: "unread",
    };

    try {
      const docRef = await addDoc(collection(db, "messages"), newMsg);
      setMessages((prev) => [{ id: docRef.id, ...newMsg }, ...prev]);
    } catch (e) {
      console.warn("Firestore add message error:", e);
      setMessages((prev) => [{ id: `msg-${Date.now()}`, ...newMsg }, ...prev]);
    }
    showToast("Your message has been sent successfully!");
  };

  const updateMessageStatus = async (msgId, status, reply) => {
    try {
      await updateDoc(doc(db, "messages", msgId), {
        status,
        ...(reply ? { reply } : {}),
      });
    } catch (e) {
      console.warn("Firestore message status error:", e);
    }
    setMessages((prev) =>
      prev.map((m) =>
        m.id === msgId ? { ...m, status, reply: reply || m.reply } : m
      )
    );
    showToast("Message status updated");
  };

  const seedDatabase = async () => {
    showToast("Pushing books, orders & messages to Firebase...", "info");
    const res = await seedAllFirebaseData(true);
    if (res.success) {
      showToast(
        "All collections populated to Firebase Firestore successfully!"
      );
    } else {
      showToast(
        `Seeding notice: ${res.error || "Check Firebase rules"}`,
        "warning"
      );
    }
    return res;
  };

  return (
    <StoreContext.Provider
      value={{
        books,
        cart,
        wishlist,
        orders,
        messages,
        selectedCategory,
        searchQuery,
        activeView,
        selectedBook,
        isCartOpen,
        isWishlistOpen,
        isAuthOpen,
        isAdminOpen,
        toasts,

        setSelectedCategory,
        setSearchQuery,
        setActiveView,
        setSelectedBook,
        setIsCartOpen,
        setIsWishlistOpen,
        setIsAuthOpen,
        setIsAdminOpen,

        addToCart,
        removeFromCart,
        updateCartQuantity,
        clearCart,
        cartCount,
        cartTotal,

        toggleWishlist,
        isInWishlist,

        addBook,
        updateBook,
        deleteBook,

        createOrder,
        updateOrderStatus,

        addMessage,
        updateMessageStatus,

        seedDatabase,
        showToast,
      }}
    >
      {children}
    </StoreContext.Provider>
  );
};

export const useStore = () => {
  const context = useContext(StoreContext);
  if (!context) {
    throw new Error("useStore must be used within a StoreProvider");
  }
  return context;
};
