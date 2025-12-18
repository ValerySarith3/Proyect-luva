import React, { createContext, useState, useEffect } from 'react';

export const ShopContext = createContext(null);

const getDefaultCart = () => {
    return [];
};

export const ShopContextProvider = (props) => {
    const [cartItems, setCartItems] = useState(getDefaultCart());
    const [favorites, setFavorites] = useState([]);
    const [products, setProducts] = useState([]);
    const [loading] = useState(true);

    // Mock Data (Fallback)
    const dummyProducts = [
        {
            id: 1,
            nombre: "Rose Elixir Lipstick",
            precio: 25.00,
            imagen: require('../Assets/product_lipstick.png'),
            descripcion: "Labial mate de alta pigmentación en tono rosa clásico."
        },
        {
            id: 2,
            nombre: "Velvet Bloom Blush",
            precio: 32.00,
            imagen: require('../Assets/product_blush.png'),
            descripcion: "Rubor compacto satinado para un acabado natural y radiante."
        },
        {
            id: 3,
            nombre: "Luminous Skin Serum",
            precio: 45.00,
            imagen: require('../Assets/banner2.png'),
            descripcion: "Suero hidratante con ácido hialurónico."
        }
    ];

    // Helper to resolve images (since DB has filenames, not full paths/imports)
    const resolveImage = (imgName) => {
        try {
            if (!imgName) return 'https://via.placeholder.com/300';
            if (imgName.startsWith('http')) return imgName;
            return require(`../Assets/${imgName}`); // Dynamic require for local assets
        } catch (err) {
            console.warn(`Image not found: ${imgName}`, err);
            return 'https://via.placeholder.com/300';
        }
    };

    // Fetch Products
    useEffect(() => {
        const fetchProducts = async () => {
            try {
                // Fetch real data from Django Backend
                const response = await fetch('http://localhost:8000/api/productos/listar/');
                const data = await response.json();

                if (Array.isArray(data) && data.length > 0) {
                    // Map the data to include resolved images
                    const mappedProducts = data.map(p => ({
                        ...p,
                        imagen: resolveImage(p.imagen)
                    }));
                    setProducts(mappedProducts);
                } else {
                    setProducts(dummyProducts);
                }
            } catch (error) {
                console.error("Error fetching products:", error);
                // Fallback to dummy if backend fails
                setProducts(dummyProducts);
            }
        };
        fetchProducts();
    }, []);

    // Cart & Favorites Logic
    const addToCart = (itemId) => {
        setCartItems((prev) => {
            const existing = prev.find((item) => item.id === itemId);
            if (existing) {
                return prev.map((item) =>
                    item.id === itemId ? { ...item, quantity: item.quantity + 1 } : item
                );
            }
            return [...prev, { id: itemId, quantity: 1 }];
        });
    };

    const removeFromCart = (itemId) => {
        setCartItems((prev) => prev.filter((item) => item.id !== itemId));
    };

    const updateCartItemCount = (newAmount, itemId) => {
        setCartItems((prev) =>
            prev.map((item) => item.id === itemId ? { ...item, quantity: newAmount } : item)
        );
    };

    const toggleFavorite = (itemId) => {
        if (favorites.includes(itemId)) {
            setFavorites((prev) => prev.filter((id) => id !== itemId));
        } else {
            setFavorites((prev) => [...prev, itemId]);
        }
    };

    const getTotalCartAmount = () => {
        let totalAmount = 0;
        for (const item of cartItems) {
            const product = products.find((p) => p.id === item.id);
            if (product) {
                totalAmount += product.precio * item.quantity;
            }
        }
        return totalAmount;
    };

    const contextValue = {
        cartItems,
        addToCart,
        removeFromCart,
        updateCartItemCount,
        getTotalCartAmount,
        favorites,
        toggleFavorite,
        products,
        loading
    };

    return (
        <ShopContext.Provider value={contextValue}>
            {props.children}
        </ShopContext.Provider>
    );
};
