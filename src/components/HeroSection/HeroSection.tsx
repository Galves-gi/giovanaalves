import style from "./HeroSection.module.css"
import LetterGlitch from "../LetterGlitch";

export function HeroSection() {
    return (
        <section className="relative w-full h-screen flex items-center justify-center">
            <div className="absolute inset-0 -z-10 w-full h-full">
                <LetterGlitch
                    glitchColors={["#2b4539", "#61dca3", "#61b3dc"]}
                    glitchSpeed={50}
                    centerVignette={true}
                    outerVignette={true}
                    smooth
                    characters={'ABCDEFGHIJKLMNOPQRSTUVWXYZ!@#$&*()-_+=/[]{};:<>.,0123456789'}
                />
            </div>

            <article className=" relative z-10 min-h-screen flex flex-col items-center justify-center px-4 text-white" style={{ maxWidth: '1200px' }}>

                <h1 className={style.heroSectionTitle}>Giovana Alves</h1>

                {/* <p>
                    Lorem, ipsum dolor sit amet consectetur adipisicing elit. Ducimus enim distinctio reiciendis quas quos sint laburi unde, at modi amet.
                </p> */}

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
    )
}