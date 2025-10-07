import { useState } from "react"
import { photos } from "../components/photos"
import { useNavigate } from "react-router"

export const GalleryAmp = () => {

    const [atual, setAtual] = useState(0)
    const nav = useNavigate()

    const buttonNext = () => {
        setAtual(atual + 1)
    }

    const buttonPrev = () => {
        setAtual(atual - 1)
    }

    const buttonChangePage = () => {
        nav('/gallery')
    }

    return (
        <div className="w-screen h-screen flex flex-col justify-center items-center gap-10">
            <h1 className="uppercase text-2xl">Algumas de nossas Fotinhas</h1>
            <div className="flex w-screen justify-around items-center overflow-hidden">
                {atual == 0 ? '' : <button className="border-2 rounded p-2 hover:bg-blue-400 duration-200 cursor-pointer" onClick={() => {buttonPrev()}}>Anterior</button>}
                <img src={photos[atual].url} className="w-[30%]"/>
                {atual == 44 ? <button className="border-2 rounded p-2 hover:bg-blue-400 duration-200 cursor-pointer" onClick={() => {buttonChangePage()}}>Galeria</button> :  <button className="border-2 rounded p-2 hover:bg-blue-400 duration-200 cursor-pointer" onClick={() => {buttonNext()}}>Proximo</button>}
            </div>
            
        </div>
    )

}