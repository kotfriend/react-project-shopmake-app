import { useEffect, useState } from "react";
import itemsData from "./itemsData";
import CatalogMenu from "./CatalogMenu";
import ItemsField from "./ItemsField";
import ItemModal from "./ItemModal";
import FavoritesModal from "./FavoritesModal";
import CartModal from "./CartModal";
import ItemPicture from './img/itemPicture.jpg'

export default function ShopMake() {
    // Хуки, де ми прописуємо всі Стейти та виконуємо синхронізацію з локалСторедж
    const [items] = useState(itemsData);
    const[searchQuery, setSearchQuery] = useState('');
    const[activeModal, setActiveModal] = useState(null);
    const [justAdded, setJustAdded] = useState(null);

        // Стейти для збереження та вигрузки. Те , що покупець хоче побачити знову   
    const[selectedCategory, setSelectedCategory] = useState(() => {
        const savedSelectedCategory = localStorage.getItem('selectedCategory');
        if (savedSelectedCategory) {return JSON.parse(savedSelectedCategory)}
        return null;});
    const[cart, setCart] = useState(() => {
        const savedCart = localStorage.getItem('cart');
        if (savedCart) {return JSON.parse(savedCart)};
        return [];});
    const[favorites, setFavorites] = useState(() => {
        const savedFavorites = localStorage.getItem('favorites');
        if (savedFavorites) {return JSON.parse(savedFavorites)};
        return [];});

    function handleAddToCartClick(id) {
        handleAddToCart(id);
        setJustAdded(id);
        setTimeout(() => setJustAdded(null), 1000); // підсвітка 1 сек
}

    // Збереження наших значень, для подальшої вигрузки. Робимо через синхронізацію - useEffect
    useEffect(() => {
        localStorage.setItem('selectedCategory', JSON.stringify(selectedCategory));
    }, [selectedCategory]);
    useEffect(() => {
        localStorage.setItem('cart', JSON.stringify(cart));
    }, [cart]);
    useEffect(() => {
        localStorage.setItem('favorites', JSON.stringify(favorites));
    }, [favorites]);

    // Вибір категорії та виввід всіх категорій без дублів
    const uniqCategory = [...new Set(items.map(i => i.category))];

    function handleSelectCategory(category) {
        setSelectedCategory(category);
        setSearchQuery('');
    }

    // Пошук локальний - в вибраній категорії
    const filteredItems = items
        .filter(i => !selectedCategory || i.category === selectedCategory)
        .filter(i => i.name.toLowerCase().includes(searchQuery.toLowerCase()));

    // Робота з Обраними
    function handleToggleFavorite(id){
        setFavorites(prev =>
            prev.includes(id) ? prev.filter(fId => fId !== id) : [...prev, id]);
    }

    // Робота з Корзиною:
    function handleAddToCart(id) {
        const exists = cart.find(item => item.id === id);

        if (exists) {
            const confirmAdd = window.confirm('Ви вже додали цей товар, бажаєте додати ще +1?');
            if (!confirmAdd) return; // виходимо, якщо відмінили
            setCart(prev => prev.map(item => item.id === id ? { ...item, qty: item.qty + 1 } : item));
        } else {
            setCart(prev => [...prev, { id, qty: 1 }]);
        }}
    function handlePlusQty(id) {
        setCart(prev => {
            return prev.map(item => item.id === id ? {...item, qty: item.qty + 1} : item);
        })
    }
    function handleMinusQty(id) {
        setCart(prev => {
            return prev.map(item => item.id === id && item.qty > 1 ?{...item, qty: item.qty - 1} : item);
        })
    }
    function handleRemoveCart(id) {
        setCart(prev =>
            prev.filter(item => item.id !== id)
        )
    }
    function handleOrder() {
        alert('Ви підтвердили замовлення. Очікуйте на дзвінок менеджера!')
        setCart([]);
    }

    // Модальні вікна. Відкриття та закриття
    function handleOpenItem(id) {
        setActiveModal({ type: 'item', id});
    }
    function handleOpenCart() {
        setActiveModal({ type: 'cart'});
    }
    function handleOpenFavorites() {
        setActiveModal({ type: 'favorites'});
    }
    function handleCloseModal() {
        setActiveModal(null);
    }

    // Деякі додані моменти для зручності і спрощення модалок
    const favoriteItems = items.filter(item => 
        favorites.includes(item.id)
    )
    const cartItems = cart.map(cartItem => {
        const item = items.find(i => i.id === cartItem.id);
        return {...item, qty: cartItem.qty}
    })
    const activeItem = activeModal?.type === 'item' ? items.find(i => i.id === activeModal.id) : null;

    // Архітектура розміщення і передача пропсів
    return (
        <div 
        style={{ display: 'flex', flexDirection: 'column' }}
        >
        <CatalogMenu
        uniqCategory={uniqCategory}
        selectedCategory={selectedCategory}
        handleSelectCategory={handleSelectCategory}
        searchQuery={searchQuery}
        setSearchQuery={setSearchQuery}
        handleOpenCart={handleOpenCart}
        handleOpenFavorites={handleOpenFavorites}
        favorites={favorites}
        cart={cart}
        />

        <ItemsField
        filteredItems={filteredItems}
        handleOpenItem={handleOpenItem}
        handleToggleFavorite={handleToggleFavorite}
        handleAddToCart={handleAddToCart}
        favorites={favorites}
        justAdded={justAdded}
        handleAddToCartClick={handleAddToCartClick}
        ItemPicture={ItemPicture}
        />

        <ItemModal
        activeModal={activeModal}
        activeItem={activeItem}
        handleCloseModal={handleCloseModal}
        handleToggleFavorite={handleToggleFavorite}
        handleAddToCart={handleAddToCart}
        favorites={favorites}
        justAdded={justAdded}
        handleAddToCartClick={handleAddToCartClick}
        ItemPicture={ItemPicture}
        />

        <FavoritesModal
        activeModal={activeModal}
        handleCloseModal={handleCloseModal}
        handleAddToCartClick={handleAddToCartClick}
        handleOpenItem={handleOpenItem}
        favoriteItems={favoriteItems}
        favorites={favorites}
        handleToggleFavorite={handleToggleFavorite}
        justAdded={justAdded}
        />

        <CartModal
        cartItems={cartItems}
        activeModal={activeModal}
        handleCloseModal={handleCloseModal}
        handlePlusQty={handlePlusQty}
        handleMinusQty={handleMinusQty}
        handleRemoveCart={handleRemoveCart}
        handleOrder={handleOrder}  
        ItemPicture={ItemPicture}
        />
        </div>
        
    );


}