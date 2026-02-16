export default function ItemModal({ ItemPicture, activeItem, favorites, handleCloseModal, justAdded, handleAddToCartClick, handleToggleFavorite }) {

if (!activeItem) return null;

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
      width: '600px',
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

        <img
          src={ItemPicture}
          alt={activeItem.name}
          style={{ width: '100%', height: '300px', objectFit: 'cover', borderRadius: '8px' }}
        />

        <h3>{activeItem.name}</h3>
        <p>{activeItem.description}</p>
        <h3>{activeItem.price} грн</h3>
        <p>{activeItem.inStock ? 'В наявності' : 'Відсутній'}</p>

        <div style={{ display: 'flex', justifyContent: 'space-between', marginTop: '15px' }}>
          <button onClick={() => handleToggleFavorite(activeItem.id)}>
            {favorites.includes(activeItem.id) ? '❤️' : '♡'}
          </button>

          <button
            style={{ backgroundColor: justAdded === activeItem.id ? 'gray' : 'white' }}
            onClick={() => handleAddToCartClick(activeItem.id)}
          >
            🛒 {justAdded === activeItem.id ? 'Додано!' : 'В кошик'}
          </button>
        </div>

      </div>
    </div>
  );
}
