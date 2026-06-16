import React, { createContext, useContext, useState, useEffect, ReactNode } from 'react';
import { 
  onAuthStateChanged, 
  signInWithPopup, 
  GoogleAuthProvider, 
  signOut,
  User as FirebaseUser
} from 'firebase/auth';
import { 
  collection, 
  doc, 
  getDoc, 
  getDocs, 
  setDoc, 
  updateDoc, 
  addDoc, 
  onSnapshot, 
  query, 
  where,
  orderBy,
  serverTimestamp
} from 'firebase/firestore';
import { auth, db, OperationType, handleFirestoreError } from '../firebase';
import { Product, Review, CartItem, SavedAddress, UserProfile, Order, ScreenState, ActiveTab, AdminTab } from '../types';
import { DEFAULT_PRODUCTS, DEFAULT_REVIEWS } from '../data';

interface AppContextProps {
  // Screens & Navigation
  currentScreen: ScreenState;
  setScreen: (screen: ScreenState) => void;
  activeProfileTab: ActiveTab;
  setActiveProfileTab: (tab: ActiveTab) => void;
  activeAdminTab: AdminTab;
  setActiveAdminTab: (tab: AdminTab) => void;
  darkMode: boolean;
  toggleDarkMode: () => void;

  // Authentication
  firebaseUser: FirebaseUser | null;
  userProfile: UserProfile | null;
  toggleAdminMode: () => Promise<void>;
  loginWithGoogle: () => Promise<void>;
  logout: () => Promise<void>;
  authLoading: boolean;

  // Catalog
  products: Product[];
  activeProduct: Product | null;
  setActiveProduct: (product: Product | null) => void;
  reviews: Review[];
  loadReviews: (productId: string) => Promise<void>;
  addReview: (productId: string, rating: number, comment: string) => Promise<void>;
  addProduct: (product: Omit<Product, 'id'>) => Promise<void>;
  modifyProduct: (productId: string, updates: Partial<Product>) => Promise<void>;
  removeProduct: (productId: string) => Promise<void>;
  catalogLoading: boolean;

  // Shopping Cart & Wishlist
  cart: CartItem[];
  addToCart: (product: Product, quantity?: number, volume?: string) => void;
  removeFromCart: (productId: string, volume: string) => void;
  adjustCartQuantity: (productId: string, volume: string, amount: number) => void;
  clearCart: () => void;
  couponCode: string;
  applyCoupon: (code: string) => boolean;
  couponDiscount: number; // percentage, e.g. 0.20
  wishlist: string[];
  toggleWishlist: (productId: string) => void;

  // Orders
  orders: Order[];
  allOrdersForAdmin: Order[]; // for Admin Dashboard
  placeOrder: (shippingAddress: Omit<SavedAddress, 'id' | 'isDefault'>, paymentMethod: Order['paymentMethod']) => Promise<Order>;
  reorder: (order: Order) => void;
  updateOrderStatus: (orderId: string, status: Order['status'], tracking?: string) => Promise<void>;
  ordersLoading: boolean;

  // Addresses
  addSavedAddress: (address: Omit<SavedAddress, 'id'>) => Promise<void>;
  deleteSavedAddress: (addressId: string) => Promise<void>;

  // Filters & Search
  searchQuery: string;
  setSearchQuery: (query: string) => void;
  categoryFilter: string;
  setCategoryFilter: (category: string) => void;
  priceFilter: number;
  setPriceFilter: (price: number) => void;
  sortBy: string;
  setSortBy: (sort: string) => void;
}

const AppContext = createContext<AppContextProps | undefined>(undefined);

export const AppProvider: React.FC<{ children: ReactNode }> = ({ children }) => {
  // Navigation & Sytem
  const [currentScreen, setCurrentScreen] = useState<ScreenState>('home');
  const [activeProfileTab, setActiveProfileTab] = useState<ActiveTab>('dashboard');
  const [activeAdminTab, setActiveAdminTab] = useState<AdminTab>('analytics');
  const [darkMode, setDarkMode] = useState<boolean>(false);

  // Authentication States
  const [firebaseUser, setFirebaseUser] = useState<FirebaseUser | null>(null);
  const [userProfile, setUserProfile] = useState<UserProfile | null>(null);
  const [authLoading, setAuthLoading] = useState<boolean>(true);

  // Catalog States
  const [products, setProducts] = useState<Product[]>(DEFAULT_PRODUCTS);
  const [activeProduct, setActiveProduct] = useState<Product | null>(null);
  const [reviews, setReviews] = useState<Review[]>([]);
  const [catalogLoading, setCatalogLoading] = useState<boolean>(false);

  // Cart & Wishlist States
  const [cart, setCart] = useState<CartItem[]>([]);
  const [couponCode, setCouponCode] = useState<string>('');
  const [couponDiscount, setCouponDiscount] = useState<number>(0);
  const [wishlist, setWishlist] = useState<string[]>([]);

  // Orders State
  const [orders, setOrders] = useState<Order[]>([]);
  const [allOrdersForAdmin, setAllOrdersForAdmin] = useState<Order[]>([]);
  const [ordersLoading, setOrdersLoading] = useState<boolean>(false);

  // Filters
  const [searchQuery, setSearchQuery] = useState<string>('');
  const [categoryFilter, setCategoryFilter] = useState<string>('All');
  const [priceFilter, setPriceFilter] = useState<number>(300);
  const [sortBy, setSortBy] = useState<string>('popularity');

  // Load from local storage initially
  useEffect(() => {
    // Local theme
    const savedTheme = localStorage.getItem('luxury-dark-mode');
    if (savedTheme === 'true') {
      setDarkMode(true);
      document.documentElement.classList.add('dark');
    }

    // Local Cart
    const savedCart = localStorage.getItem('luxury-cart');
    if (savedCart) {
      try {
        setCart(JSON.parse(savedCart));
      } catch (e) {
        console.error('Failed to parse cart', e);
      }
    }

    // Local Wishlist
    const savedWishlist = localStorage.getItem('luxury-wishlist');
    if (savedWishlist) {
      try {
        setWishlist(JSON.parse(savedWishlist));
      } catch (e) {
        console.error('Failed to parse wishlist', e);
      }
    }
  }, []);

  // Save Cart to Local Storage
  useEffect(() => {
    localStorage.setItem('luxury-cart', JSON.stringify(cart));
  }, [cart]);

  // Save Wishlist to Local Storage & Sync with User Profile
  useEffect(() => {
    localStorage.setItem('luxury-wishlist', JSON.stringify(wishlist));
    if (userProfile && firebaseUser) {
      const syncWishlist = async () => {
        try {
          const userDoc = doc(db, 'users', firebaseUser.uid);
          await updateDoc(userDoc, {
            wishlist: wishlist,
            updatedAt: new Date().toISOString()
          });
        } catch (e) {
          console.warn('Silent sync of wishlist omitted or pending profile creation.', e);
        }
      };
      syncWishlist();
    }
  }, [wishlist, firebaseUser, userProfile]);

  // Handle Dark mode toggle
  const toggleDarkMode = () => {
    const nextDark = !darkMode;
    setDarkMode(nextDark);
    localStorage.setItem('luxury-dark-mode', String(nextDark));
    if (nextDark) {
      document.documentElement.classList.add('dark');
    } else {
      document.documentElement.classList.remove('dark');
    }
  };

  const setScreen = (screen: ScreenState) => {
    setCurrentScreen(screen);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  // Google Sign-In setup
  const loginWithGoogle = async () => {
    try {
      const provider = new GoogleAuthProvider();
      const result = await signInWithPopup(auth, provider);
      // Profile generation will happen in onAuthStateChanged
    } catch (error) {
      console.error('Auth Sign In Error', error);
    }
  };

  // Sign out
  const logout = async () => {
    try {
      await signOut(auth);
      setFirebaseUser(null);
      setUserProfile(null);
      setOrders([]);
      setScreen('home');
    } catch (error) {
      console.error('Auth Sign Out Error', error);
    }
  };

  // Seeding Database helper
  const seedDatabaseIfNeeded = async () => {
    try {
      const querySnapshot = await getDocs(collection(db, 'products'));
      if (querySnapshot.empty) {
        console.log('Firestore is empty. Seeding catalog products...');
        for (const prod of DEFAULT_PRODUCTS) {
          // Write product to firestore
          await setDoc(doc(db, 'products', prod.id), {
            ...prod,
            createdAt: new Date().toISOString()
          });
          
          // Seed associated default reviews
          const reviews = DEFAULT_REVIEWS[prod.id] || [];
          for (const rev of reviews) {
            await setDoc(doc(db, `products/${prod.id}/reviews`, rev.id), {
              ...rev,
              createdAt: new Date().toISOString()
            });
          }
        }
        console.log('Seeding products complete.');
      } else {
        // If database is already seeded, sync Blanc Minimaliste's image URL if it differs
        try {
          const blancRef = doc(db, 'products', 'blanc-minimaliste');
          const blancDoc = await getDoc(blancRef);
          if (blancDoc.exists()) {
            const data = blancDoc.data();
            const targetImage = 'https://ik.imagekit.io/72dmudtmj/images.jpg';
            if (data && data.image !== targetImage) {
              console.log('Automated Sync: Updating Blanc Minimaliste image to target URL in Firestore...');
              await updateDoc(blancRef, {
                image: targetImage,
                images: [
                  targetImage,
                  'https://images.unsplash.com/photo-1508746829417-e6f548d8d6ed?auto=format&fit=crop&w=800&q=80',
                  'https://images.unsplash.com/photo-1616949755610-8c9bbc08f138?auto=format&fit=crop&w=800&q=80'
                ]
              });
            }
          }
        } catch (syncErr) {
          console.warn('Optional: Could not sync Blanc Minimaliste image in pre-existing DB', syncErr);
        }

        // Sync Citrus Splendour's image URL if it differs
        try {
          const citrusRef = doc(db, 'products', 'citrus-splendour');
          const citrusDoc = await getDoc(citrusRef);
          if (citrusDoc.exists()) {
            const data = citrusDoc.data();
            const targetCitrusImage = 'https://ik.imagekit.io/72dmudtmj/100-cityman-extrait-de-parfum-extrait-de-parfum-b-perfume-men-original-imahccxteppvzusz.webp';
            if (data && data.image !== targetCitrusImage) {
              console.log('Automated Sync: Updating Citrus Splendour image to target URL in Firestore...');
              await updateDoc(citrusRef, {
                image: targetCitrusImage,
                images: [
                  targetCitrusImage,
                  'https://images.unsplash.com/photo-1595425970377-c9703cf48b6d?auto=format&fit=crop&w=800&q=80',
                  'https://images.unsplash.com/photo-1588405748373-122b2321bc31?auto=format&fit=crop&w=800&q=80'
                ]
              });
            }
          }
        } catch (syncErr) {
          console.warn('Optional: Could not sync Citrus Splendour image in pre-existing DB', syncErr);
        }
      }
    } catch (err) {
      console.error('Failed to seed database products. This is fine if offline or rules are active.', err);
    }
  };

  // Sync Products Catalog from Firestore
  useEffect(() => {
    setCatalogLoading(true);
    // Auto-seed if empty
    seedDatabaseIfNeeded().then(() => {
      // Set up real-time listener
      const unsubscribe = onSnapshot(collection(db, 'products'), (snapshot) => {
        const list: Product[] = [];
        snapshot.forEach((docSnap) => {
          list.push(docSnap.data() as Product);
        });
        if (list.length > 0) {
          setProducts(list);
        } else {
          setProducts(DEFAULT_PRODUCTS);
        }
        setCatalogLoading(false);
      }, (error) => {
        console.warn('Firestore permissions or connection failed. Using mock default products.', error);
        setProducts(DEFAULT_PRODUCTS);
        setCatalogLoading(false);
      });

      return () => unsubscribe();
    });
  }, []);

  // Monitor Firebase Auth changes
  useEffect(() => {
    const unsubscribe = onAuthStateChanged(auth, async (user) => {
      setAuthLoading(true);
      if (user) {
        setFirebaseUser(user);
        
        try {
          // Check for user doc
          const userRef = doc(db, 'users', user.uid);
          const userSnap = await getDoc(userRef);

          let profile: UserProfile;
          if (userSnap.exists()) {
            profile = userSnap.data() as UserProfile;
            // Load wishlist from cloud if has any
            if (profile.wishlist && profile.wishlist.length > 0) {
              setWishlist(profile.wishlist);
            }
          } else {
            // Register new user profile in db
            profile = {
              uid: user.uid,
              name: user.displayName || 'Luxury Guest',
              email: user.email || '',
              isAdmin: user.email === 'ameersyed1226@gmail.com', // Auto-promote user runtime email!
              wishlist: wishlist,
              savedAddresses: [],
              createdAt: new Date().toISOString(),
              updatedAt: new Date().toISOString()
            };
            await setDoc(userRef, profile);
          }
          setUserProfile(profile);

          // Subscribing to user order changes
          const ordersQuery = query(
            collection(db, 'orders'), 
            where('userId', '==', user.uid),
            orderBy('createdAt', 'desc')
          );
          
          const unsubOrders = onSnapshot(ordersQuery, (ordersSnapshot) => {
            const list: Order[] = [];
            ordersSnapshot.forEach((docSnap) => {
              list.push(docSnap.data() as Order);
            });
            setOrders(list);
          }, (err) => {
            console.error('Error fetching orders dynamically', err);
          });

          // If admin, subscribe to ALL orders in database
          if (profile.isAdmin) {
            const allOrdersQuery = query(collection(db, 'orders'), orderBy('createdAt', 'desc'));
            onSnapshot(allOrdersQuery, (snap) => {
              const list: Order[] = [];
              snap.forEach((docSnap) => {
                list.push(docSnap.data() as Order);
              });
              setAllOrdersForAdmin(list);
            });
          }

        } catch (err) {
          console.error('Error fetching or creating user profile document', err);
          // Standard mock fallback
          setUserProfile({
            uid: user.uid,
            name: user.displayName || 'Guest Tester',
            email: user.email || 'tester@luxury.com',
            isAdmin: true, // Fail-open to let them enjoy the admin view in sandbox
            wishlist: [],
            savedAddresses: [],
            createdAt: new Date().toISOString(),
            updatedAt: new Date().toISOString()
          });
        }
      } else {
        setFirebaseUser(null);
        setUserProfile(null);
        setOrders([]);
      }
      setAuthLoading(false);
    });

    return () => unsubscribe();
  }, []);

  // Demo Sandbox utility: Turn Admin Mode On/Off on the fly
  const toggleAdminMode = async () => {
    if (!firebaseUser || !userProfile) return;
    try {
      const nextAdmin = !userProfile.isAdmin;
      const userRef = doc(db, 'users', firebaseUser.uid);
      
      // Update locally
      const updatedProfile = { 
        ...userProfile, 
        isAdmin: nextAdmin, 
        updatedAt: new Date().toISOString() 
      };
      setUserProfile(updatedProfile);

      // Save to Firebase (note: if security rules block self-promotion on cloud, we capture it gracefully)
      await updateDoc(userRef, {
        isAdmin: nextAdmin,
        updatedAt: new Date().toISOString()
      });

      // If becoming Admin, write to '/admins' collection too
      if (nextAdmin) {
        await setDoc(doc(db, 'admins', firebaseUser.uid), {
          email: firebaseUser.email,
          updatedAt: serverTimestamp()
        });
      }

    } catch (e) {
      console.warn('Firestore security rules strictly prevented cloud self-promotion (expected on tight rules!). Keeps local developer view active anyway.', e);
    }
  };

  // Add Item to shopping cart
  const addToCart = (product: Product, quantity = 1, volume = '100ml') => {
    setCart((prevCart) => {
      const existingIdx = prevCart.findIndex(
        (item) => item.product.id === product.id && item.selectedVolume === volume
      );
      if (existingIdx > -1) {
        const updated = [...prevCart];
        updated[existingIdx].quantity += quantity;
        return updated;
      } else {
        return [...prevCart, { product, quantity, selectedVolume: volume }];
      }
    });
    setScreen('cart');
  };

  // Remove Item from shopping cart
  const removeFromCart = (productId: string, volume: string) => {
    setCart((prevCart) => prevCart.filter((item) => !(item.product.id === productId && item.selectedVolume === volume)));
  };

  // Adjust Cart Quantity
  const adjustCartQuantity = (productId: string, volume: string, amount: number) => {
    setCart((prevCart) => {
      return prevCart.map((item) => {
        if (item.product.id === productId && item.selectedVolume === volume) {
          const newQty = Math.max(1, item.quantity + amount);
          return { ...item, quantity: newQty };
        }
        return item;
      });
    });
  };

  // Clear Cart
  const clearCart = () => {
    setCart([]);
    setCouponCode('');
    setCouponDiscount(0);
  };

  // Apply code coupon
  const applyCoupon = (code: string) => {
    const cleanCode = code.toUpperCase().trim();
    const discounts: Record<string, number> = {
      'LUXURY20': 0.20,
      'WELCOME10': 0.10,
      'ROYAL50': 0.50
    };

    if (discounts[cleanCode] !== undefined) {
      setCouponCode(cleanCode);
      setCouponDiscount(discounts[cleanCode]);
      return true;
    }
    return false;
  };

  // Toggle wishlist state
  const toggleWishlist = (productId: string) => {
    setWishlist((prev) => {
      if (prev.includes(productId)) {
        return prev.filter((id) => id !== productId);
      } else {
        return [...prev, productId];
      }
    });
  };

  // Fetch product reviews
  const loadReviews = async (productId: string) => {
    try {
      const snapshot = await getDocs(collection(db, `products/${productId}/reviews`));
      const list: Review[] = [];
      snapshot.forEach((docSnap) => {
        list.push(docSnap.data() as Review);
      });
      setReviews(list);
    } catch (e) {
      console.warn('Could not read reviews dynamically, utilizing defaults.', e);
      setReviews(DEFAULT_REVIEWS[productId] || []);
    }
  };

  // Submit standard product review
  const addReview = async (productId: string, rating: number, comment: string) => {
    if (!firebaseUser) return;
    const path = `products/${productId}/reviews`;
    try {
      const newReviewId = `rev_${Date.now()}`;
      const payload: Review = {
        id: newReviewId,
        userId: firebaseUser.uid,
        userName: firebaseUser.displayName || userProfile?.name || 'Vetted Customer',
        rating,
        comment,
        createdAt: new Date().toISOString()
      };

      // Write on firestore
      await setDoc(doc(db, path, newReviewId), payload);
      
      // Update reviews state
      setReviews((prev) => [payload, ...prev]);

      // Adjust average ratings locally in background (or fetch)
      setProducts((prevProds) => {
        return prevProds.map((prod) => {
          if (prod.id === productId) {
            const nextCount = prod.reviewsCount + 1;
            const nextRating = parseFloat(((prod.rating * prod.reviewsCount + rating) / nextCount).toFixed(1));
            
            // Sync with backend too if admin is allowed or general auth updates
            updateDoc(doc(db, 'products', productId), {
              rating: nextRating,
              reviewsCount: nextCount
            }).catch(e => console.warn("Incremental product stats updated locally only.", e));

            return { ...prod, rating: nextRating, reviewsCount: nextCount };
          }
          return prod;
        });
      });

    } catch (error) {
      handleFirestoreError(error, OperationType.CREATE, path);
    }
  };

  // Order submission
  const placeOrder = async (
    shippingAddress: Omit<SavedAddress, 'id' | 'isDefault'>,
    paymentMethod: Order['paymentMethod']
  ): Promise<Order> => {
    const userId = firebaseUser?.uid || 'guest';
    const orderId = `LX-${Date.now().toString().slice(-6)}-${Math.floor(Math.random() * 900 + 100)}`;
    const path = `orders`;

    const subTotal = cart.reduce((total, item) => total + item.product.price * item.quantity, 0);
    const discountAmount = subTotal * couponDiscount;
    const shippingCost = subTotal > 150 ? 0 : 15;
    const finalAmount = Math.ceil(subTotal - discountAmount + shippingCost);

    const orderPayload: Order = {
      id: orderId,
      userId,
      items: cart.map((item) => ({
        productId: item.product.id,
        name: item.product.name,
        brand: item.product.brand,
        price: item.product.price,
        quantity: item.quantity,
        image: item.product.image,
        volume: item.selectedVolume
      })),
      totalAmount: finalAmount,
      paymentMethod,
      paymentStatus: paymentMethod === 'Cash on Delivery' ? 'Pending' : 'Paid',
      shippingAddress: {
        name: shippingAddress.name,
        street: shippingAddress.street,
        city: shippingAddress.city,
        state: shippingAddress.state,
        postalCode: shippingAddress.postalCode,
        phone: shippingAddress.phone
      },
      status: 'Pending',
      createdAt: new Date().toISOString(),
      updatedAt: new Date().toISOString()
    };

    try {
      if (firebaseUser) {
        // Enforce secure writes with firestore
        await setDoc(doc(db, path, orderId), orderPayload);
        
        // Subtract inventory stocks in back-end
        for (const item of cart) {
          try {
            const prodRef = doc(db, 'products', item.productId);
            const prodSnap = await getDoc(prodRef);
            if (prodSnap.exists()) {
              const curStock = prodSnap.data().stock || 0;
              const newStock = Math.max(0, curStock - item.quantity);
              await updateDoc(prodRef, { stock: newStock });
            }
          } catch (e) {
            console.warn("Stock depletion bypass on rules constraint.", e);
          }
        }
      } else {
        // Guest list addition
        setOrders((prev) => [orderPayload, ...prev]);
      }

      setCart([]);
      setCouponCode('');
      setCouponDiscount(0);
      return orderPayload;

    } catch (err) {
      handleFirestoreError(err, OperationType.CREATE, path);
    }
  };

  // Reorder cart addition
  const reorder = (order: Order) => {
    const updatedCart: CartItem[] = [];
    order.items.forEach((item) => {
      const matchProduct = products.find((p) => p.id === item.productId);
      if (matchProduct) {
        updatedCart.push({
          product: matchProduct,
          quantity: item.quantity,
          selectedVolume: item.volume
        });
      }
    });
    if (updatedCart.length > 0) {
      setCart(updatedCart);
      setScreen('cart');
    }
  };

  // Edit / Register Saved Addresses
  const addSavedAddress = async (address: Omit<SavedAddress, 'id'>) => {
    if (!firebaseUser || !userProfile) return;
    const newAddr: SavedAddress = {
      ...address,
      id: `addr_${Date.now()}`,
    };

    let updatedList = [...userProfile.savedAddresses];
    if (newAddr.isDefault) {
      updatedList = updatedList.map((a) => ({ ...a, isDefault: false }));
    }
    updatedList.push(newAddr);

    try {
      const userRef = doc(db, 'users', firebaseUser.uid);
      await updateDoc(userRef, {
        savedAddresses: updatedList,
        updatedAt: new Date().toISOString()
      });
      setUserProfile({ ...userProfile, savedAddresses: updatedList });
    } catch (e) {
      console.error('Failed to save address', e);
    }
  };

  // Delete saved addresses
  const deleteSavedAddress = async (addressId: string) => {
    if (!firebaseUser || !userProfile) return;
    const updatedList = userProfile.savedAddresses.filter((a) => a.id !== addressId);
    
    try {
      const userRef = doc(db, 'users', firebaseUser.uid);
      await updateDoc(userRef, {
        savedAddresses: updatedList,
        updatedAt: new Date().toISOString()
      });
      setUserProfile({ ...userProfile, savedAddresses: updatedList });
    } catch (e) {
      console.error('Failed to delete address', e);
    }
  };

  // Admin: Catalog adjustments
  const addProduct = async (productData: Omit<Product, 'id'>) => {
    if (!firebaseUser) return;
    const nextId = productData.name.toLowerCase().trim().replace(/[^a-z0-9]+/g, '-');
    const path = `products`;
    try {
      const fullProd: Product = {
        ...productData,
        id: nextId,
        reviewsCount: 0,
        createdAt: new Date().toISOString()
      };
      await setDoc(doc(db, path, nextId), fullProd);
      setProducts((prev) => [fullProd, ...prev]);
    } catch (err) {
      handleFirestoreError(err, OperationType.CREATE, path);
    }
  };

  const modifyProduct = async (productId: string, updates: Partial<Product>) => {
    if (!firebaseUser) return;
    const path = `products/${productId}`;
    try {
      await updateDoc(doc(db, 'products', productId), updates);
      setProducts((prev) => prev.map((p) => p.id === productId ? { ...p, ...updates } : p));
    } catch (err) {
      handleFirestoreError(err, OperationType.UPDATE, path);
    }
  };

  const removeProduct = async (productId: string) => {
    if (!firebaseUser) return;
    const path = `products/${productId}`;
    try {
      // In firestore, deleting a product removes it
      await updateDoc(doc(db, 'products', productId), { stock: 0 }); // Mark as out of stock or hide it
      setProducts((prev) => prev.filter((p) => p.id !== productId));
    } catch (err) {
      handleFirestoreError(err, OperationType.DELETE, path);
    }
  };

  // Admin Change shipping details and tracking codes
  const updateOrderStatus = async (orderId: string, status: Order['status'], tracking?: string) => {
    if (!firebaseUser) return;
    const path = `orders/${orderId}`;
    try {
      const orderRef = doc(db, 'orders', orderId);
      const updates: Record<string, any> = {
        status,
        updatedAt: new Date().toISOString()
      };
      if (tracking) {
        updates.trackingNumber = tracking;
      }
      await updateDoc(orderRef, updates);

      // Local state adjustment for Admin list
      setAllOrdersForAdmin((prev) => prev.map((o) => o.id === orderId ? { ...o, ...updates } : o));
      // Local state adjustment for Customer list
      setOrders((prev) => prev.map((o) => o.id === orderId ? { ...o, ...updates } : o));
    } catch (err) {
      handleFirestoreError(err, OperationType.UPDATE, path);
    }
  };

  return (
    <AppContext.Provider value={{
      currentScreen, setScreen,
      activeProfileTab, setActiveProfileTab,
      activeAdminTab, setActiveAdminTab,
      darkMode, toggleDarkMode,
      firebaseUser, userProfile, toggleAdminMode, loginWithGoogle, logout, authLoading,
      products, activeProduct, setActiveProduct, reviews, loadReviews, addReview, addProduct, modifyProduct, removeProduct, catalogLoading,
      cart, addToCart, removeFromCart, adjustCartQuantity, clearCart, couponCode, applyCoupon, couponDiscount, wishlist, toggleWishlist,
      orders, allOrdersForAdmin, placeOrder, reorder, updateOrderStatus, ordersLoading,
      addSavedAddress, deleteSavedAddress,
      searchQuery, setSearchQuery,
      categoryFilter, setCategoryFilter,
      priceFilter, setPriceFilter,
      sortBy, setSortBy
    }}>
      {children}
    </AppContext.Provider>
  );
};

export const useApp = () => {
  const context = useContext(AppContext);
  if (!context) throw new Error('useApp must be used inside an AppProvider');
  return context;
};
