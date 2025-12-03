import  {useState} from 'react';
import { useEffect } from 'react';
import KartuBarang from './components/KartuBarang';

function App() {
  const [products, setProducts] = useState([]);

  const [loading, setLoading] = useState(true);

useEffect(() => {
    const ambilData = async () => {
        try {
            const response = await fetch('https://fakestoreapi.com/products?limit=5');
            const data = await response.json();
            setProducts(data);
            setLoading(false);
        } catch (error) {
            console.error('Error fetching data:', error);
            setLoading(false);
        }
    }
    ambilData();
}, []);
// Tampilan jika sedang loading
if (loading) {
    return <h2 className='text-center mt-5 text-xl font-bold text-green-500'>Sedang memuat data... ⏳</h2>;
}
    return (
       <div className='p-5 max-w-6xl mx-auto'>
      <h1 className='text-center text-2xl font-bold text-amber-800'>Toko Online API 🌐</h1>
          {products.map(item   => (
            <KartuBarang key={item.id} nama={item.title} harga={'Rp. ' + item.price} gambar={item.image}/>
          ))}
       </div>
    ) 
}

export default App;