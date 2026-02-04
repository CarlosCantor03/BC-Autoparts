import { ShoppingCart } from 'lucide-react';
import { useEffect, useRef, useState } from 'react'

export default function Cart({}:any) {

    const [openCart, setOpenCart] = useState(false);

    const cartRef = useRef<HTMLDivElement | null>(null);

    useEffect(() => {
        function onClickOutside(e: MouseEvent) {
            const target = e.target as Node | null;
            if (cartRef.current && target && !cartRef.current.contains(target)) {
                setOpenCart(false);
            }
        }

        function onEsc(e: KeyboardEvent) {
            if (e.key === "Escape") setOpenCart(false);
        }

        if (openCart) {
            document.addEventListener("mousedown", onClickOutside);
            document.addEventListener("keydown", onEsc);
        }
        return () => {
            document.removeEventListener("mousedown", onClickOutside);
            document.removeEventListener("keydown", onEsc);
        };
    }, [openCart]);

    return (
        <div className="relative" ref={cartRef}>
            <button
                type="button"
                onClick={() => setOpenCart(v => !v)}
                className="p-2 rounded-lg text-white hover:text-[#8DB4FF] focus:outline-none focus:ring-2 focus:ring-white/40"
                aria-expanded={openCart}
                aria-controls="carrito-dropdown"
                aria-label="Abrir carrito"
            >
                <ShoppingCart className="h-6 w-6" />
            </button>

            <div
                id="carrito-dropdown"
                className={`absolute right-0 mt-3 w-[26rem] origin-top-right rounded-xl bg-white shadow-xl ring-1 ring-black/5 
                transition duration-150 ease-out
                ${openCart ? "opacity-100 scale-100" : "pointer-events-none opacity-0 scale-95"}`}
            >
                <div className="p-4">
                    <p className="text-center text-gray-600">El carrito está vacío</p>

                    <div className="overflow-x-auto mt-3">
                        <table className="w-full text-sm text-left border-collapse">
                            <thead>
                                <tr className="bg-gray-100 text-gray-700">
                                    <th className="p-2">Imagen</th>
                                    <th className="p-2">Nombre</th>
                                    <th className="p-2">Precio</th>
                                    <th className="p-2">Cantidad</th>
                                    <th className="p-2"></th>
                                </tr>
                            </thead>
                            <tbody className="text-slate-800">
                                <tr className="border-b">
                                    <td className="p-2">
                                        <img
                                            className="w-16 h-16 object-contain"
                                            alt="imagen producto"
                                        />
                                    </td>
                                    <td className="p-2">SRV</td>
                                    <td className="p-2 font-bold">$299</td>
                                    <td className="p-2">
                                        <div className="flex items-center gap-2">
                                            <button className="px-2 py-1 rounded bg-gray-800 text-white hover:bg-gray-700">-</button>
                                            <span>1</span>
                                            <button className="px-2 py-1 rounded bg-gray-800 text-white hover:bg-gray-700">+</button>
                                        </div>
                                    </td>
                                    <td className="p-2">
                                        <button className="px-2 py-1 rounded bg-red-600 text-white hover:bg-red-500">X</button>
                                    </td>
                                </tr>
                            </tbody>
                        </table>
                    </div>

                    <p className="text-right mt-3 text-slate-800">
                        Total pagar: <span className="font-bold">{ }</span>
                    </p>

                    <button className="w-full mt-3 p-2 rounded bg-gray-800 text-white hover:bg-gray-700">
                        Vaciar Carrito
                    </button>
                </div>
            </div>
        </div>
    )
}
