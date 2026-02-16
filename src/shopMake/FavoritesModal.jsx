

export default function FavoritesModal({ activeModal, handleCloseModal, justAdded, favorites, handleToggleFavorite, handleAddToCartClick, handleOpenItem, favoriteItems }) {

    if (activeModal?.type !== 'favorites') return null;

    return (
            <div
                style={{
                    position: 'fixed',
                    top: 0,
                    left: 0,
                    width: '100vw',
                    height: '100vh',
                    backgroundColor: 'rgba(0,0,0,0.5)',
                    display: 'flex',
                    justifyContent: 'center',
                    alignItems: 'center',
                    zIndex: 1000
                }}
                onClick={handleCloseModal}
                >
                <div
                    style={{
                    position: 'relative', // 🔥 оце важливо
                    width: '800px',
                    maxHeight: '80vh', // 🔥 не більше 80% висоти екрану
                    overflowY: 'auto', // 🔥 зʼявиться скрол
                    backgroundColor: '#fff',
                    borderRadius: '10px',
                    padding: '20px',
                    boxShadow: '0 10px 30px rgba(0,0,0,0.3)'
                    }}
                    onClick={(e) => e.stopPropagation()}
                >

                    {/* Кнопка закриття */}
                <button
                style={{
                    position: 'absolute',
                    top: '10px',
                    right: '15px',
                    border: 'none',
                    background: 'none',
                    fontSize: '22px',
                    cursor: 'pointer',
                    transition: '0.2s'
                }}
                onClick={handleCloseModal}
                onMouseEnter={(e) => e.target.style.color = 'red'}
                onMouseLeave={(e) => e.target.style.color = 'black'}
                >
                ✕
                </button>
                <h1>Обрані вами товари..</h1>
                    {favoriteItems.length === 0 ? (
                        <p style={{ marginTop: '20px' }}>У вас поки немає обраних товарів</p>
                    ) : (
                        favoriteItems.map(item => (
                        <div
                            key={item.id}
                            style={{
                                display: 'flex',
                                alignItems: 'center',
                                gap: '15px',
                                padding: '10px 0',
                                borderBottom: '1px solid #eee'
                            }}
                            >
                            <div
                            onClick={() => handleOpenItem(item.id)}
                            style={{ flex: 2 }}>{item.name}</div>
                            <div style={{ width: '100px' }}>{item.price} грн</div>
                            <div style={{ width: '120px' }}>
                                {item.inStock ? 'В наявності' : 'Відсутній'}
                            </div>
                            <div style={{ width: '40px' }}>
                                <button onClick={() => handleToggleFavorite(item.id)}>
                                {favorites.includes(item.id) ? '❤️' : '♡'}
                                </button>
                            </div>
                            <div style={{ width: '140px' }}>
                                <button
                                style={{ backgroundColor: justAdded === item.id ? 'gray' : 'white' }}
                                onClick={() => handleAddToCartClick(item.id)}
                                >
                                🛒 {justAdded === item.id ? 'Додано!' : 'В кошик'}
                                </button>
                            </div>
                            </div>  
                    )))}
                    </div>
                </div>
    );
}