import React from 'react'

export default function Header() {
  return (
    <section >
      <div className="bg-amber-300 p-5 flex justify-center gap-160 h-18">
        <h1 className='text-2xl'> <b>TiendaModa</b></h1>
        <div className='flex gap-7'>
          <a href="#">inicio</a>
          <a href="#">Hombre</a>
          <a href="#">Mujer</a>
          <a href="#">Ofertas</a>
          <figure className='flex gap-4 h-7'>
            <img src="src/assets/img/buscar.svg" alt="hola" />
            <img src="src/assets/img/compra.png" alt="hola" />
            <img src="src/assets/img/carro.png" alt="hola" />
          </figure>

        </div>

      </div>

      <div className=" bg-[url('src/assets/img/fashion.jpg')] bg-cover relative w-full h-150 flex flex-col gap-7 px-20 py-60">
      <div className=' text-gray-700'>
      <h1 className='text-5xl'><b>Moda Casual</b></h1>
      <h2 className='text-4xl'><b>para Todos</b></h2>
      </div>
      <button className='bg-blue-400 text-white p-3 w-40 border rounded-2xl'><a href="#">Compra Ahora</a></button>
      </div>
    </section>
  )
}
