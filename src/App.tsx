import './App.css'
import LiquidEther from './components/LiquidEther'

function App() {

  return (
    <>
      <section className="relative w-full h-screen flex items-center justify-center">
        <div className="absolute inset-0 -z-10 w-full h-full bg-black">
          <LiquidEther
            colors={['#5227FF', '#FF9FFC', '#B497CF']}
            mouseForce={20}
            cursorSize={100}
            isViscous
            viscous={30}
            iterationsViscous={32}
            iterationsPoisson={32}
            resolution={0.5}
            isBounce={false}
            autoDemo
            autoSpeed={0.5}
            autoIntensity={2.2}
            takeoverDuration={0.25}
            autoResumeDelay={3000}
            autoRampDuration={0.6}
          />
        </div>

        <article className=" relative z-10 min-h-screen flex flex-col items-center justify-center px-4 text-white" style={{ maxWidth: '1200px' }}>

          <h1 className="heroSectionTitle">Giovana Alves</h1>
          <div className="w-full flex justify-start gap-4">

            <a href="#" className="
      px-6
      py-3
      rounded-xl
      bg-white
      text-black
      font-semibold
      transition
      hover:opacity-80
    ">Ver projetos</a>
            <a href="#" className="
      px-6
      py-3
      rounded-xl
      border
      border-white
      text-white
      font-semibold
      transition
      hover:bg-white
      hover:text-black
    ">Entrar em contato</a>

          </div>

        </article>

      </section>
    </>
  )
}

export default App
