import { useState } from 'react'
import Header from './component/Header'
import Opcions from './component/opcions'
import Footer from './component/Footer'

function App() {
  const [count, setCount] = useState(0)

  return (
    <>
      <section>
        
        <Header />

      </section>
      <section>
        <Opcions />
        <Footer />


      </section>

    </>
  )
}

export default App
