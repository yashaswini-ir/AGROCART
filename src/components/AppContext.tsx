import React, { createContext, useContext, useState, useEffect } from 'react';
import { 
  onAuthStateChanged, 
  signInWithEmailAndPassword, 
  createUserWithEmailAndPassword, 
  signOut, 
  sendPasswordResetEmail,
  signInWithPopup,
  GoogleAuthProvider,
  User as FirebaseUser
} from 'firebase/auth';
import { 
  doc, 
  getDoc, 
  setDoc, 
  updateDoc, 
  collection, 
  onSnapshot, 
  addDoc, 
  getDocs, 
  query, 
  where 
} from 'firebase/firestore';
import { auth, db, handleFirestoreError, OperationType } from '../firebase';
import { UserProfile, FarmerProfile, Product, CartItem, Order, UserRole, OrderStatus, PaymentMethod } from '../types';
import { Language } from '../translations';

interface AppContextType {
  currentUser: FirebaseUser | null;
  userProfile: UserProfile | null;
  farmerProfile: FarmerProfile | null;
  loading: boolean;
  language: Language;
  cart: CartItem[];
  products: Product[];
  orders: Order[];
  allUsers: UserProfile[]; // For admin panel
  allFarmers: FarmerProfile[]; // For admin panel
  
  // Search & Category states
  searchQuery: string;
  setSearchQuery: (query: string) => void;
  selectedCategory: string;
  setSelectedCategory: (category: string) => void;
  
  changeLanguage: (lang: Language) => void;
  addToCart: (product: Product, quantity?: number) => void;
  removeFromCart: (productId: string) => void;
  updateCartQuantity: (productId: string, quantity: number) => void;
  clearCart: () => void;
  
  registerUser: (email: string, name: string, role: UserRole, password?: string) => Promise<void>;
  loginUser: (email: string, password?: string) => Promise<void>;
  loginWithGoogle: () => Promise<void>;
  resetPassword: (email: string) => Promise<void>;
  logoutUser: () => Promise<void>;
  updateProfileAddress: (address: string) => Promise<void>;
  
  // Farmer actions
  saveFarmerProfile: (name: string, location: string, upiId: string) => Promise<void>;
  addProduct: (name: string, category: string, price: number, stock: number, desc: string, imageUrl: string) => Promise<void>;
  editProduct: (productId: string, name: string, category: string, price: number, stock: number, desc: string, imageUrl: string) => Promise<void>;
  deleteProduct: (productId: string) => Promise<void>;
  updateOrderStatus: (orderId: string, status: OrderStatus) => Promise<void>;
  
  // Direct buyer checkout
  placeOrder: (address: string, method: PaymentMethod, upiTxId?: string, targetFarmerId?: string) => Promise<string>;
  cancelOrder: (orderId: string) => Promise<void>;
  
  // Admin actions
  approveProduct: (productId: string) => Promise<void>;
  rejectProduct: (productId: string) => Promise<void>;
  updateUserRole: (uid: string, role: UserRole) => Promise<void>;
  
  // Banners / Alerts
  showToast: (message: string, type: 'success' | 'error' | 'info') => void;
  toast: { message: string, type: 'success' | 'error' | 'info' } | null;
}

const AppContext = createContext<AppContextType | undefined>(undefined);

export const AppProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const [currentUser, setCurrentUser] = useState<FirebaseUser | null>(null);
  const [userProfile, setUserProfile] = useState<UserProfile | null>(null);
  const [farmerProfile, setFarmerProfile] = useState<FarmerProfile | null>(null);
  const [loading, setLoading] = useState(true);
  const [language, setLanguage] = useState<Language>('en');
  const [cart, setCart] = useState<CartItem[]>([]);
  const [products, setProducts] = useState<Product[]>([]);
  const [orders, setOrders] = useState<Order[]>([]);
  const [allUsers, setAllUsers] = useState<UserProfile[]>([]);
  const [allFarmers, setAllFarmers] = useState<FarmerProfile[]>([]);
  const [toast, setToast] = useState<{ message: string, type: 'success' | 'error' | 'info' } | null>(null);

  // Global search filters
  const [searchQuery, setSearchQuery] = useState('');
  const [selectedCategory, setSelectedCategory] = useState('All');

  // Load language settings on mount
  useEffect(() => {
    const savedLang = localStorage.getItem('agri_cart_lang') as Language;
    if (savedLang && ['en', 'hi', 'kn'].includes(savedLang)) {
      setLanguage(savedLang);
    }
  }, []);

  const changeLanguage = (lang: Language) => {
    setLanguage(lang);
    localStorage.setItem('agri_cart_lang', lang);
    showToast(
      lang === 'en' ? "Language changed to English" : lang === 'hi' ? "भाषा बदलकर हिंदी की गई" : "ಭಾಷೆಯನ್ನು ಕನ್ನಡಕ್ಕೆ ಬದಲಾಯಿಸಲಾಗಿದೆ",
      'info'
    );
  };

  const showToast = (message: string, type: 'success' | 'error' | 'info') => {
    setToast({ message, type });
    setTimeout(() => {
      setToast(null);
    }, 4000);
  };

  // --- Auth & User Load ---
  useEffect(() => {
    const unsubscribe = onAuthStateChanged(auth, async (fireUser) => {
      setLoading(true);
      setCurrentUser(fireUser);
      if (fireUser) {
        // Fetch user profile from Firestore path: users/{uid}
        const userRef = doc(db, 'users', fireUser.uid);
        try {
          const userDoc = await getDoc(userRef);
          if (userDoc.exists()) {
            const data = userDoc.data() as UserProfile;
            setUserProfile(data);
            
            // If they are a farmer, fetch farmer profile
            if (data.role === 'farmer') {
              const farmRef = doc(db, 'farmers', fireUser.uid);
              const farmDoc = await getDoc(farmRef);
              if (farmDoc.exists()) {
                setFarmerProfile(farmDoc.data() as FarmerProfile);
              } else {
                setFarmerProfile(null);
              }
            } else {
              setFarmerProfile(null);
            }
          } else {
            // User exists in Auth but not in Firestore yet! (e.g., Google login first-run)
            const newUser: UserProfile = {
              uid: fireUser.uid,
              name: fireUser.displayName || fireUser.email?.split('@')[0] || 'Member',
              email: fireUser.email || '',
              role: 'customer', // Default to Customer on first run, they can choose to build farm later
              preferredLanguage: language,
              createdAt: new Date().toISOString()
            };
            await setDoc(userRef, newUser);
            setUserProfile(newUser);
            setFarmerProfile(null);
          }
        } catch (error) {
          console.error("Error fetching user profile:", error);
          // Graceful fallback
          setUserProfile(null);
        }
      } else {
        setUserProfile(null);
        setFarmerProfile(null);
        setCart([]); // Clear cart on logout
      }
      setLoading(false);
    });

    return () => unsubscribe();
  }, [language]);

  // --- Products & Setup Sync ---
  useEffect(() => {
    if (!currentUser) return;

    // Load active products in market
    const productsRef = collection(db, 'products');
    const unsubProducts = onSnapshot(productsRef, (snapshot) => {
      const items: Product[] = [];
      snapshot.forEach((docSnap) => {
        items.push(docSnap.data() as Product);
      });
      setProducts(items);

      // Seed data generation check for demonstration purposes
      if (items.length === 0) {
        seedInitialProducts();
      }
    }, (error) => {
      handleFirestoreError(error, OperationType.LIST, 'products');
    });

    // Load active orders based on role or admin
    let itemsQuery = query(collection(db, 'orders'));
    if (userProfile?.role === 'customer') {
      itemsQuery = query(collection(db, 'orders'), where('customerId', '==', currentUser.uid));
    } else if (userProfile?.role === 'farmer') {
      itemsQuery = query(collection(db, 'orders'), where('farmerId', '==', currentUser.uid));
    }

    const unsubOrders = onSnapshot(itemsQuery, (snapshot) => {
      const ords: Order[] = [];
      snapshot.forEach((docSnap) => {
        ords.push(docSnap.data() as Order);
      });
      // Sort orders descending
      ords.sort((a,b) => b.createdAt.localeCompare(a.createdAt));
      setOrders(ords);
    }, (error) => {
      handleFirestoreError(error, OperationType.LIST, 'orders');
    });

    // If Admin, load lists of all users and farmers
    let unsubUsers = () => {};
    let unsubFarmers = () => {};
    if (userProfile?.role === 'admin') {
      const usersQuery = collection(db, 'users');
      unsubUsers = onSnapshot(usersQuery, (snapshot) => {
        const list: UserProfile[] = [];
        snapshot.forEach((docSnap) => list.push(docSnap.data() as UserProfile));
        setAllUsers(list);
      });

      const farmersQuery = collection(db, 'farmers');
      unsubFarmers = onSnapshot(farmersQuery, (snapshot) => {
        const list: FarmerProfile[] = [];
        snapshot.forEach((docSnap) => list.push(docSnap.data() as FarmerProfile));
        setAllFarmers(list);
      });
    }

    return () => {
      unsubProducts();
      unsubOrders();
      unsubUsers();
      unsubFarmers();
    };
  }, [currentUser, userProfile]);

  // Seed DB with some premium starter products
  const seedInitialProducts = async () => {
    const starterSeeds = [
      {
        productId: "p_seed_tomat",
        productName: "Organic Red Vine Tomatoes",
        category: "Vegetables",
        price: 38,
        stock: 350,
        farmerId: "sys_seed_farmer_shiva",
        farmerName: "Shiva Gowda",
        description: "Plump, vine-ripened organic red tomatoes harvested daily. Rich in lycopene and perfect for curries, salads, and soups.",
        images: ["https://images.unsplash.com/photo-1595855759920-86582396756a?auto=format&fit=crop&q=80&w=600"],
        approved: true,
        createdAt: new Date().toISOString()
      },
      {
        productId: "p_seed_mango",
        productName: "Premium Devgad Alphonso Mangoes",
        category: "Fruits",
        price: 180,
        stock: 120,
        farmerId: "sys_seed_farmer_patil",
        farmerName: "Ramesh Patil",
        description: "The King of Mangoes! Direct from Devgad's coastal orchards. Incredibly sweet, fiberless, and packed with luscious aroma.",
        images: ["https://images.unsplash.com/photo-1553279768-865429fa0078?auto=format&fit=crop&q=80&w=600"],
        approved: true,
        createdAt: new Date().toISOString()
      },
      {
        productId: "p_seed_rice",
        productName: "Premium 12-Month Aged Basmati Rice",
        category: "Rice & Grains",
        price: 115,
        stock: 1000,
        farmerId: "sys_seed_farmer_shiva",
        farmerName: "Shiva Gowda",
        description: "Super long grain, pearl white traditional basmati rice, pristine-aged for maximum fragrance, fluffiness, and authentic taste.",
        images: ["https://images.unsplash.com/photo-1586201375761-83865001e31c?auto=format&fit=crop&q=80&w=600"],
        approved: true,
        createdAt: new Date().toISOString()
      },
      {
        productId: "p_seed_honey",
        productName: "Unfiltered Wild Himalayan Honey",
        category: "Organic Products",
        price: 340,
        stock: 80,
        farmerId: "sys_seed_farmer_patil",
        farmerName: "Ramesh Patil",
        description: "100% pure, single-origin honey, nectar-sampled from wildflower blooms in the Western Ghats and Himalayan foothills.",
        images: ["https://images.unsplash.com/photo-1587049352846-4a222e784d38?auto=format&fit=crop&q=80&w=600"],
        approved: true,
        createdAt: new Date().toISOString()
      },
      {
        productId: "p_seed_paneer",
        productName: "Fresh Block Malai Paneer",
        category: "Dairy",
        price: 85,
        stock: 140,
        farmerId: "sys_seed_farmer_shiva",
        farmerName: "Shiva Gowda",
        description: "Soft, rich cottage cheese made from 100% pure full-cream milk. Absolutely no preservatives or synthetic coagulants.",
        images: ["https://images.unsplash.com/photo-1631452180519-c014fe946bc7?auto=format&fit=crop&q=80&w=600"],
        approved: true,
        createdAt: new Date().toISOString()
      },
      {
        productId: "p_seed_grapes",
        productName: "Sweet Organic Seedless Green Grapes",
        category: "Fruits",
        price: 99,
        stock: 215,
        farmerId: "sys_seed_farmer_patil",
        farmerName: "Ramesh Patil",
        description: "Crisp, sweet, and bursting with fresh juice. Naturally grown without dangerous insecticides or ripening chemicals.",
        images: ["https://images.unsplash.com/photo-1537640538966-79f369143f8f?auto=format&fit=crop&q=80&w=600"],
        approved: true,
        createdAt: new Date().toISOString()
      },
      {
        productId: "p_seed_spinach",
        productName: "Hydroponic Baby Spinach Leaves",
        category: "Vegetables",
        price: 35,
        stock: 180,
        farmerId: "sys_seed_farmer_shiva",
        farmerName: "Shiva Gowda",
        description: "Triple-washed, nutrient-dense hydroponic spinach. Ultra-crispy texture ideal for healthy green smoothies and stir-fries.",
        images: ["https://images.unsplash.com/photo-1576045057995-568f588f82fb?auto=format&fit=crop&q=80&w=600"],
        approved: true,
        createdAt: new Date().toISOString()
      },
      {
        productId: "p_seed_eggs",
        productName: "Country-Fresh Brown Farm Eggs",
        category: "Organic Products",
        price: 75,
        stock: 250,
        farmerId: "sys_seed_farmer_patil",
        farmerName: "Ramesh Patil",
        description: "Pack of 6 premium free-range farm brown eggs. High in protein, packed with healthy fats and pasture-raised nutrition.",
        images: ["https://images.unsplash.com/photo-1516448624380-0dd3a129c5a7?auto=format&fit=crop&q=80&w=600"],
        approved: true,
        createdAt: new Date().toISOString()
      },
      {
        productId: "p_seed_apples",
        productName: "Crisp Crunchy Royal Gala Apples",
        category: "Fruits",
        price: 165,
        stock: 220,
        farmerId: "sys_seed_farmer_patil",
        farmerName: "Ramesh Patil",
        description: "Freshly imported from Himachal valleys. Richly sweet and delightfully crispy red apples containing dietary fibers.",
        images: ["https://images.unsplash.com/photo-1560806887-1e4cd0b6cbd6?auto=format&fit=crop&q=80&w=600"],
        approved: true,
        createdAt: new Date().toISOString()
      },
      {
        productId: "p_seed_cauli",
        productName: "Stalk Fresh Local Cauliflower",
        category: "Vegetables",
        price: 45,
        stock: 190,
        farmerId: "sys_seed_farmer_shiva",
        farmerName: "Shiva Gowda",
        description: "Pure white, tightly-packed florets surrounded by protective fresh green leaves. Organically cultivated in local farms.",
        images: ["https://images.unsplash.com/photo-1568584711075-3d021a7c3ca3?auto=format&fit=crop&q=80&w=600"],
        approved: true,
        createdAt: new Date().toISOString()
      },
      {
        productId: "p_seed_milk",
        productName: "A2 Cows Fresh Creamy Milk",
        category: "Dairy",
        price: 64,
        stock: 300,
        farmerId: "sys_seed_farmer_shiva",
        farmerName: "Shiva Gowda",
        description: "Freshly pasteurized A2 cow milk packed with calcium. Straight from cows fed on organic pasture grass in Mandya hills.",
        images: ["https://images.unsplash.com/photo-1550583724-b2692b85b150?auto=format&fit=crop&q=80&w=600"],
        approved: true,
        createdAt: new Date().toISOString()
      },
      {
        productId: "p_seed_ghee",
        productName: "Pure Hand-Churned Vedic Cow Ghee",
        category: "Dairy",
        price: 480,
        stock: 75,
        farmerId: "sys_seed_farmer_patil",
        farmerName: "Ramesh Patil",
        description: "Authentic, golden Bilona ghee hand-churned from pure cow curds. Loaded with digestive enzymes and delicious nutty aroma.",
        images: ["https://images.unsplash.com/photo-1589733901241-5e5148685df5?auto=format&fit=crop&q=80&w=600"],
        approved: true,
        createdAt: new Date().toISOString()
      }
    ];

    try {
      // First register seed users profiles if they don't exist, to keep DB constraints perfect!
      const mockFarmers = [
        {
          uid: "sys_seed_farmer_shiva",
          name: "Shiva Gowda",
          email: "shiva.gowda@seedfarmer.com",
          role: "farmer" as UserRole,
          preferredLanguage: "kn" as Language,
          createdAt: new Date().toISOString()
        },
        {
          uid: "sys_seed_farmer_patil",
          name: "Ramesh Patil",
          email: "ramesh.patil@seedfarmer.com",
          role: "farmer" as UserRole,
          preferredLanguage: "hi" as Language,
          createdAt: new Date().toISOString()
        }
      ];

      for (const f of mockFarmers) {
        await setDoc(doc(db, 'users', f.uid), f);
        await setDoc(doc(db, 'farmers', f.uid), {
          userId: f.uid,
          farmerName: f.name,
          farmLocation: f.uid === "sys_seed_farmer_shiva" ? "Mandya, Karnataka" : "Devgad, Maharashtra",
          upiId: f.uid === "sys_seed_farmer_shiva" ? "shivagowda@okaxis" : "patilfarm@okicici",
          createdAt: new Date().toISOString()
        });
      }

      // Add products
      for (const prod of starterSeeds) {
        await setDoc(doc(db, 'products', prod.productId), prod);
      }
      console.log("Database seeded successfully with initial products!");
    } catch (err) {
      console.error("Data seed error: ", err);
    }
  };

  // --- Cart Actions ---
  const addToCart = (product: Product, quantity: number = 1) => {
    setCart((prev) => {
      const idx = prev.findIndex((item) => item.product.productId === product.productId);
      if (idx !== -1) {
        const next = [...prev];
        next[idx] = { ...next[idx], quantity: next[idx].quantity + quantity };
        showToast(`Added more ${product.productName} to cart!`, 'success');
        return next;
      }
      showToast(`${product.productName} added to cart!`, 'success');
      return [...prev, { product, quantity }];
    });
  };

  const removeFromCart = (productId: string) => {
    setCart((prev) => {
      const removedItem = prev.find(item => item.product.productId === productId);
      if (removedItem) {
        showToast(`Removed ${removedItem.product.productName} from cart`, 'info');
      }
      return prev.filter((item) => item.product.productId !== productId);
    });
  };

  const updateCartQuantity = (productId: string, quantity: number) => {
    if (quantity <= 0) {
      removeFromCart(productId);
      return;
    }
    setCart((prev) =>
      prev.map((item) =>
        item.product.productId === productId ? { ...item, quantity } : item
      )
    );
  };

  const clearCart = () => {
    setCart([]);
  };

  // --- Authentications ---
  const registerUser = async (email: string, name: string, role: UserRole, password?: string) => {
    try {
      if (!password) throw new Error("A strong password is required.");
      const val = await createUserWithEmailAndPassword(auth, email, password);
      // Create user document in `/users` collection
      const profile: UserProfile = {
        uid: val.user.uid,
        name,
        email,
        role,
        preferredLanguage: language,
        createdAt: new Date().toISOString()
      };
      await setDoc(doc(db, 'users', val.user.uid), profile);
      setUserProfile(profile);

      // If registered as a farmer, pre-create empty farmer setup
      if (role === 'farmer') {
        const farmProfile: FarmerProfile = {
          userId: val.user.uid,
          farmerName: name,
          farmLocation: "",
          upiId: "",
          createdAt: new Date().toISOString()
        };
        await setDoc(doc(db, 'farmers', val.user.uid), farmProfile);
        setFarmerProfile(farmProfile);
      }
      showToast("Account registered successfully!", "success");
    } catch (error) {
      showToast(error instanceof Error ? error.message : "Registration failed", "error");
      throw error;
    }
  };

  const loginUser = async (email: string, password?: string) => {
    try {
      if (!password) throw new Error("Password field cannot be empty.");
      await signInWithEmailAndPassword(auth, email, password);
      showToast("Logged in successfully!", 'success');
    } catch (error) {
      showToast(error instanceof Error ? error.message : "Authentication failed", 'error');
      throw error;
    }
  };

  const loginWithGoogle = async () => {
    try {
      const provider = new GoogleAuthProvider();
      const val = await signInWithPopup(auth, provider);
      showToast(`Welcome ${val.user.displayName}!`, 'success');
    } catch (error) {
      showToast(error instanceof Error ? error.message : "Google Sign-in failed", 'error');
      throw error;
    }
  };

  const resetPassword = async (email: string) => {
    try {
      await sendPasswordResetEmail(auth, email);
      showToast("Password reset link sent to your email inbox!", 'success');
    } catch (error) {
      showToast(error instanceof Error ? error.message : "Password reset failed", 'error');
      throw error;
    }
  };

  const logoutUser = async () => {
    try {
      await signOut(auth);
      showToast("You have been signed out.", 'info');
    } catch (error) {
      showToast("Sign out failed", 'error');
    }
  };

  const updateProfileAddress = async (address: string) => {
    if (!currentUser) return;
    const pathRef = `users/${currentUser.uid}`;
    try {
      await updateDoc(doc(db, 'users', currentUser.uid), { address });
      setUserProfile((prev) => prev ? { ...prev, address } : null);
      showToast("Delivery address updated!", "success");
    } catch (error) {
      handleFirestoreError(error, OperationType.UPDATE, pathRef);
    }
  };

  // --- Farmer Actions ---
  const saveFarmerProfile = async (name: string, location: string, upiId: string) => {
    if (!currentUser) return;
    const pathRef = `farmers/${currentUser.uid}`;
    try {
      const updateData: FarmerProfile = {
        userId: currentUser.uid,
        farmerName: name,
        farmLocation: location,
        upiId: upiId,
        createdAt: farmerProfile?.createdAt || new Date().toISOString()
      };
      await setDoc(doc(db, 'farmers', currentUser.uid), updateData);
      setFarmerProfile(updateData);
      
      // Update Name inside the main profile
      await updateDoc(doc(db, 'users', currentUser.uid), { name });
      setUserProfile((prev) => prev ? { ...prev, name } : null);
      showToast("Farmer location and UPI settings updated!", "success");
    } catch (error) {
      handleFirestoreError(error, OperationType.UPDATE, pathRef);
    }
  };

  const addProduct = async (name: string, category: string, price: number, stock: number, desc: string, imageUrl: string) => {
    if (!currentUser || !userProfile) return;
    const pathRef = 'products';
    const randId = 'p_' + Math.random().toString(36).substr(2, 9);
    try {
      const item: Product = {
        productId: randId,
        productName: name,
        category,
        price,
        stock,
        farmerId: currentUser.uid,
        farmerName: farmerProfile?.farmerName || userProfile.name,
        description: desc,
        images: imageUrl ? [imageUrl] : ["https://images.unsplash.com/photo-1542838132-92c53300491e?auto=format&fit=crop&q=80&w=600"],
        approved: false, // Default pending state to represent professional checks
        createdAt: new Date().toISOString()
      };
      await setDoc(doc(db, 'products', randId), item);
      showToast("Product added! Waiting for Admin Approval.", "success");
    } catch (error) {
      handleFirestoreError(error, OperationType.CREATE, pathRef);
    }
  };

  const editProduct = async (productId: string, name: string, category: string, price: number, stock: number, desc: string, imageUrl: string) => {
    if (!currentUser) return;
    const pathRef = `products/${productId}`;
    try {
      const matchp = products.find(p => p.productId === productId);
      const updatePayload = {
        productName: name,
        category,
        price,
        stock,
        description: desc,
        images: imageUrl ? [imageUrl] : (matchp?.images || ["https://images.unsplash.com/photo-1542838132-92c53300491e?auto=format&fit=crop&q=80&w=600"])
      };
      await updateDoc(doc(db, 'products', productId), updatePayload);
      showToast("Product updated successfully!", "success");
    } catch (error) {
      handleFirestoreError(error, OperationType.UPDATE, pathRef);
    }
  };

  const deleteProduct = async (productId: string) => {
    if (!currentUser) return;
    const pathRef = `products/${productId}`;
    try {
      await updateDoc(doc(db, 'products', productId), { stock: 0 }); // Deactivate by zeroing stock in safe terms, or we can use deleteDoc if users want real removals
      // Under our strict rule checks, farmers can delete as well:
      // await deleteDoc(doc(db, 'products', productId));
      showToast("Product removed from market listings.", "info");
    } catch (error) {
      handleFirestoreError(error, OperationType.DELETE, pathRef);
    }
  };

  const updateOrderStatus = async (orderId: string, status: OrderStatus) => {
    if (!currentUser) return;
    const pathRef = `orders/${orderId}`;
    try {
      await updateDoc(doc(db, 'orders', orderId), { orderStatus: status });
      showToast(`Order updated to: ${status.toUpperCase()}`, "success");
    } catch (error) {
      handleFirestoreError(error, OperationType.UPDATE, pathRef);
    }
  };

  // --- Buyer Checkout Action ---
  const placeOrder = async (address: string, method: PaymentMethod, upiTxId?: string, targetFarmerId?: string) => {
    if (!currentUser || !userProfile) throw new Error("Sign in required to checkout");
    if (cart.length === 0) throw new Error("Cart is empty");
    
    const pathRef = 'orders';
    const finalId = 'ord_' + Math.random().toString(36).substr(2, 9);
    
    // Calculate total amount
    const totalAmount = cart.reduce((acc, c) => acc + (c.product.price * c.quantity), 0);
    // Find farmer associated with the first product in the cart (for free single farmer QR route)
    const farmerId = targetFarmerId || cart[0].product.farmerId;
    
    try {
      // Map products simple list to avoid saving nesting complexities
      const productsMapped = cart.map(item => ({
        productId: item.product.productId,
        productName: item.product.productName,
        quantity: item.quantity,
        price: item.product.price,
        images: item.product.images
      }));

      const newOrder: Order = {
        orderId: finalId,
        customerId: currentUser.uid,
        customerName: userProfile.name,
        products: productsMapped,
        totalAmount,
        orderStatus: 'pending',
        paymentMethod: method,
        deliveryAddress: address,
        upiTransactionId: upiTxId || "",
        farmerId,
        createdAt: new Date().toISOString()
      };

      // Write to firestore orders/{orderId}
      await setDoc(doc(db, 'orders', finalId), newOrder);
      
      // Reduce stocks for purchased products automatically
      for (const item of cart) {
        const prodRef = doc(db, 'products', item.product.productId);
        const nextStock = Math.max(0, item.product.stock - item.quantity);
        await updateDoc(prodRef, { stock: nextStock });
      }

      // Update delivery address in user profile for seamless next-purchase memory
      if (!userProfile.address) {
        await updateDoc(doc(db, 'users', currentUser.uid), { address });
      }

      clearCart();
      showToast("Order placed successfully!", "success");
      return finalId;
    } catch (error) {
      handleFirestoreError(error, OperationType.CREATE, pathRef);
      throw error;
    }
  };

  const cancelOrder = async (orderId: string) => {
    if (!currentUser) return;
    const pathRef = `orders/${orderId}`;
    try {
      await updateDoc(doc(db, 'orders', orderId), { orderStatus: 'cancelled' });
      showToast("Order has been cancelled.", "info");
    } catch (error) {
      handleFirestoreError(error, OperationType.UPDATE, pathRef);
    }
  };

  // --- Admin Console Functions ---
  const approveProduct = async (productId: string) => {
    if (userProfile?.role !== 'admin') return;
    const pathRef = `products/${productId}`;
    try {
      await updateDoc(doc(db, 'products', productId), { approved: true });
      showToast("Produce approved for public listing!", "success");
    } catch (error) {
      handleFirestoreError(error, OperationType.UPDATE, pathRef);
    }
  };

  const rejectProduct = async (productId: string) => {
    if (userProfile?.role !== 'admin') return;
    const pathRef = `products/${productId}`;
    try {
      await updateDoc(doc(db, 'products', productId), { approved: false, stock: 0 }); // revoke list
      showToast("Produce declined/removed.", "info");
    } catch (error) {
      handleFirestoreError(error, OperationType.UPDATE, pathRef);
    }
  };

  const updateUserRole = async (uid: string, role: UserRole) => {
    if (userProfile?.role !== 'admin') return;
    const pathRef = `users/${uid}`;
    try {
      await updateDoc(doc(db, 'users', uid), { role });
      showToast(`User role updated to ${role.toUpperCase()}`, "success");
    } catch (error) {
      handleFirestoreError(error, OperationType.UPDATE, pathRef);
    }
  };

  return (
    <AppContext.Provider value={{
      currentUser,
      userProfile,
      farmerProfile,
      loading,
      language,
      cart,
      products,
      orders,
      allUsers,
      allFarmers,
      searchQuery,
      setSearchQuery,
      selectedCategory,
      setSelectedCategory,
      changeLanguage,
      addToCart,
      removeFromCart,
      updateCartQuantity,
      clearCart,
      registerUser,
      loginUser,
      loginWithGoogle,
      resetPassword,
      logoutUser,
      updateProfileAddress,
      saveFarmerProfile,
      addProduct,
      editProduct,
      deleteProduct,
      updateOrderStatus,
      placeOrder,
      cancelOrder,
      approveProduct,
      rejectProduct,
      updateUserRole,
      showToast,
      toast
    }}>
      {children}
    </AppContext.Provider>
  );
};

export const useApp = () => {
  const context = useContext(AppContext);
  if (context === undefined) {
    throw new Error('useApp must be used within an AppProvider');
  }
  return context;
};
