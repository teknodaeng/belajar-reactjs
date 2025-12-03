// src/components/KartuBarang.jsx

function KartuBarang(props) {
  // props adalah "paket data" yang dikirim dari Induk (App.jsx)
  return (
    <div style={{ 
      border: '1px solid #ccc', 
      borderRadius: '8px', 
      padding: '16px', 
      marginBottom: '10px',
      backgroundColor: '#f9f9f9'
    }}>
      <img 
        src={props.gambar} 
        alt={props.nama} 
        style={{ width: '100%', height: '200px', objectFit: 'contain', marginBottom: '10px' }} 
      />
      <h3 style={{ margin: 0 }}>{props.nama}</h3>
      <p style={{ color: 'green', fontWeight: 'bold' }}>
        Harga: {props.harga}
      </p>
    </div>
  );
}

export default KartuBarang;