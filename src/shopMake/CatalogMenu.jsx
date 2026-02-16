

export default function CatalogMenu({ cart, favorites, uniqCategory, selectedCategory, handleSelectCategory, searchQuery, setSearchQuery, handleOpenCart, handleOpenFavorites}) {

    const totalCartQty = cart.reduce((sum, item) => sum + item.qty, 0);

    return (
        <div
        style={{ width: '100%', display: 'flex', alignItems: 'center', justifyContent: 'space-between', padding: '0 20px' }}
        >
        
            <div style={{ display: 'flex', gap: '10px', alignItems: 'center' }}>
            <p
            onClick={() => { handleSelectCategory(null); setSearchQuery('') }}
            style={{ fontWeight: selectedCategory === null ? 'bold' : 'normal' }}
            >
                Всі категорії
            </p>
            {uniqCategory.map(uniq => (
                <p
                key={uniq}
                onClick={() => { handleSelectCategory(uniq); setSearchQuery('') }}
                style={{ fontWeight: selectedCategory === uniq ? 'bold' : 'normal' }}>
                    {uniq}
                </p>
            ))}
            </div>

            <div style={{ display: 'flex', gap: '10px', alignItems: 'center', padding: '0 40px' }}>
            <span style={{ margin: '0 10px' }}>|</span>

            <input
            type="text"
            value={searchQuery}
            onChange={e => setSearchQuery(e.target.value)}
            placeholder="Пошук..."
            />
            <p>🔍</p>
            
            <span style={{ margin: '0 10px' }}>|</span>

            <button
            onClick={handleOpenFavorites}
            >❤️ ({favorites.length})</button>
            
            <span style={{ margin: '0 10px' }}>|</span>

            <button
            onClick={handleOpenCart}
            >🛒 ({totalCartQty})</button>
            </div>

        </div>
    );
}