import { useEffect, useState } from 'react'
import Product from '../../Product'
import Axios from '../../lib/Axios';


export default function ProductsGrid() {

    const [parts, setParts] = useState([]);
    const [cart, setCart] = useState<any[]>([])

         function addToCart(item: any){
        // setCart(prevCart => [...prevCart, item])
        setCart(prevCart => [structuredClone(prevCart,item)])
        console.log("Agregando");
        console.log(cart);
    }

    useEffect(() => {
        {
            const fetchPosts = async () => {
                try {
                    const response = await Axios.get('/Parts');
                    setParts(response.data);
                } catch (err) {
                }
            }
            fetchPosts();
        }
    },[])



    return (
        <>
            <main className='mt-5'>
                <h2 className='text-center text-5xl font-semibold m-30'>Los articulos más calientes del momento</h2>
                <div className='grid grid-cols-3 m-5 gap-20 items-center justify-items-center' >

                    {parts.map((product, i) => (
                        <Product
                            key={i}
                            product={product}
                            cart= {cart}
                            setCart= {setCart}
                            addToCart= {addToCart}
                        />
                    ))}
                </div>
            </main>

        </>
    )
}
