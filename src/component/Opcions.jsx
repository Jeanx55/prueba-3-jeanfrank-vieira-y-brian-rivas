import React from 'react'


const Opcions = () => {
    return (
        <div>

            <div className='flex px-20 py-7'>

                <section className='flex bg-gray-300 border border-gray-500 justify-center w-[90%] gap-6 p-4'>
                    <img src="src/assets/img/camion.png" alt="hola" />
                    <div className=''>
                        <h1 className='text-[1.25rem]'>
                            <b>Envio Gratis</b>
                        </h1>
                        <h2>
                            Envios a todo el pais
                        </h2>
                    </div>
                </section>
                <section className='flex bg-gray-300 border border-gray-500 justify-center w-[90%] gap-6 p-4'>
                    <img src="src/assets/img/ticket.png" alt="hola" />
                    <div className=''>
                        <h1 className='text-[1.25rem]'>
                            <b>Ofertas Especiales</b>
                        </h1>
                        <h2>
                            Descuentos Increibles
                        </h2>
                    </div>
                </section>
                <section className='flex bg-gray-300 border border-gray-500 justify-center w-[90%] gap-6 p-4'>
                    <img src="src/assets/img/ropa.png" alt="hola" />
                    <div className=''>
                        <h1 className='text-[1.25rem]'>
                            <b>Nueva Coleción</b>
                        </h1>
                        <h2>
                            Lo Ultimo en Moda
                        </h2>
                    </div>
                </section>
            </div>
            <div className='flex px-20 py-7'>
                <div className='flex border border-hidden justify-between w-[100%] gap-6 p-4'>
                    <h1 className='text-3xl'><b>Productos Destacados</b></h1>
                    <button className='border border-gray-600 px-5 py-2'><a href="#">Ver Mas</a></button>
                </div>

            </div>
            <div className='flex px-20 py-7 '>
                <div className='justify-center w-[90%] gap-6 p-4'>
                    <img src="src/assets/img/blanca.jpg" alt="hola" />
                    <h1>Camisa Blanca</h1>
                    <h2>$19.99</h2>
<button className='bg-blue-400 text-white p-3 gap-3 border w-[80%]'><a href="#">Compra Ahora</a></button>
                </div>
                <div className='justify-center w-[90%] gap-6 p-4'>
                    <img src="src/assets/img/negra.jpg" alt="hola" />
                    <h1>sudadera negra</h1>
                    <h2>$34.99</h2>
<button className='bg-blue-400 text-white p-3 w-40 border '><a href="#">Compra Ahora</a></button>
                </div>
                <div className='justify-center w-[90%] gap-6 p-4'>
                    <img src="src/assets/img/images (4).jpg" alt="hola" />
                    <h1>camisa casual</h1>
                    <h2>$29.99</h2>
<button className='bg-blue-400 text-white p-3 w-40 border '><a href="#">Compra Ahora</a></button>
                </div>
                <div className='justify-center w-[90%] gap-6 p-4'>
                    <img src="src/assets/img/camisa.jpg" alt="hola" />
                    <h1>Gorra Unisex</h1>
                    <h2>$14.99</h2>
<button className='bg-blue-400 text-white p-3 w-40 border '><a href="#">Compra Ahora</a></button>
                </div>
            </div>
        </div>

    )
}

export default Opcions
