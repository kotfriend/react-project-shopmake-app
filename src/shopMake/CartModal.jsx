

export default function CartModal({ ItemPicture, cartItems, activeModal, handleCloseModal, handlePlusQty, handleMinusQty, handleRemoveCart, handleOrder}) {

    const totalPrice = cartItems.reduce((sum, item) => sum + (item.price * item.qty), 0);

    if (activeModal?.type !== 'cart') return null;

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
                    overflowY: 'auto', // 🔥 зʼявиться скрол
                    width: '800px',
                    maxHeight: '80vh', // 🔥 не більше 80% висоти екрану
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
                <h1>Кошик замовлення</h1>
                    {cartItems.length === 0 ? (
                        <p style={{ marginTop: '20px' }}>У вас поки немає вибраних товарів</p>
                    ) : (
                        cartItems.map(item => (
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
                                <img 
                                src={ItemPicture}
                                alt={item.name} 
                                style={{ width: '50px', height: '50px', objectFit: 'cover', borderRadius: '5px' }} 
                                />
                            <div style={{ flex: 2 }}>{item.name}</div>
                            <div style={{ width: '140px' }}>{item.price} грн</div>
                            <div style={{ display: 'flex', alignItems: 'center', gap: '5px', width: '150px' }}>
                            <button onClick={() => handleMinusQty(item.id)}>➖</button>
                            <span>{item.qty}</span>
                            <button onClick={() => handlePlusQty(item.id)}>➕</button>
                            </div>
                            <div style={{ width: '60px' }}>
                                <button
                                onClick={() => handleRemoveCart(item.id)}>
                                ✕ 
                                </button>
                            </div>
                            </div>  
                    )))}

                            <div style={{
                            marginTop: '20px',
                            display: 'flex',
                            justifyContent: 'space-between',
                            alignItems: 'center',
                            paddingTop: '10px',
                            borderTop: '2px solid #ddd'
                            }}>
                            <h3>Загальна вартість:   {totalPrice} грн</h3>
                            <button style={{
                                backgroundColor: 'red',
                                color: 'white',
                                border: 'none',
                                borderRadius: '5px',
                                padding: '10px 20px',
                                cursor: 'pointer'
                            }}
                            onClick={handleOrder}>
                                ЗАМОВИТИ
                            </button>
                            </div>
                    </div>
                </div>
    );
}