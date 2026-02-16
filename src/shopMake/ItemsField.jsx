export default function ItemsField({ ItemPicture, filteredItems, handleOpenItem, handleToggleFavorite, handleAddToCartClick, favorites, justAdded }) {

    return (
        <div style={{ display: 'flex', flexWrap: 'wrap', gap: '30px', padding: '10px' }}>
            {filteredItems.map(item => (
                <div
                    style={{ display: 'flex', border: '1px solid #ccc', borderRadius: '8px', overflow: 'hidden', cursor: 'pointer', 
                        boxShadow: '0 4px 8px rgba(0,0,0,0.1)', width: '300px', backgroundColor: '#fff', flexDirection: 'column' }}
                    key={item.id}
                    onClick={() => handleOpenItem(item.id)}
                >
                    <img 
                        src={ItemPicture}
                        alt={item.name} 
                        style={{ width: '100%', height: '200px', objectFit: 'cover' }} 
                    />
                    <div style={{ padding: '10px', display: 'flex', flexDirection: 'column', justifyContent: 'space-between', flexGrow: 1 }}>
                        <h3 style={{ margin: '5px 0' }}>{item.name}</h3>
                        <p style={{ margin: '5px 0' }}>{item.price} грн</p>
                        <p style={{ margin: '5px 0' }}>{item.inStock ? 'В наявності' : 'Відсутній'}</p>
                        <div style={{ display: 'flex', justifyContent: 'space-between', gap: '10px', marginTop: '10px' }}>
                            <button 
                                onClick={(e)=>{ e.stopPropagation(); handleToggleFavorite(item.id); }}
                            >
                                {favorites.includes(item.id) ? '❤️' : '♡'}
                            </button>
                            <button 
                                style={{ backgroundColor: justAdded === item.id ? 'gray' : 'white' }}
                                onClick={(e) => { e.stopPropagation(); handleAddToCartClick(item.id); }}
                            >
                                🛒 {justAdded === item.id ? 'Додано!' : 'В корзину'}
                            </button>
                        </div>
                    </div>
                </div>
            ))}
        </div>
    )
}
