
export default function Product({ product, addToCart }: any) {

    const { id, name, description, image, price } = product

    return (

        <>
            <article
                key={id}
                className="h-full flex flex-col items-stretch rounded-2xl p-4 shadow-sm"
            >
                {/* IMAGEN: contenedor con relación de aspecto fija */}
                <div className="relative w-40 mx-auto aspect-square overflow-hidden rounded-xl">
                    <img
                        src={image}
                        alt={name}
                        className="absolute inset-0 h-full w-full object-contain block"
                        loading="lazy"
                        decoding="async"
                    />
                </div>

                {/* CONTENIDO */}
                <div className="mt-3 text-center flex flex-col gap-3">
                    <h2 className="text-blue-700 uppercase font-semibold text-[20px] leading-tight">
                        {name}
                    </h2>
                    {description && (
                        <p className="text-sm text-neutral-600">{description}</p>
                    )}
                    <p className="text-2xl text-blue-500">${price}</p>
                    <button type="button" className="bg-[#193CB8] hover:bg-[#123098] hover:cursor-pointer text-white rounded-2xl p-2 mx-auto font-semibold" onClick={() => addToCart(product)}>
                        Agregar al Carrito
                    </button>
                </div>
            </article>

        </>
    )
}
