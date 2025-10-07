import { useState } from "react"
import { data } from "../components/data"
import { useNavigate } from "react-router"

export const Start = () => {

    const [atual, setAtual] = useState(0)
    const nav = useNavigate()

    const buttonNext = () => {
        setAtual(atual + 1)
    }

    const buttonPrev = () => {
        setAtual(atual - 1)
    }

    const buttonChangePage = () => {
        nav('/galleryamp')
    }


    return (
        <div className="w-screen h-screen flex flex-wrap">
            <div className="w-[50%] h-[80%] flex justify-center items-center">
                <img src={data[atual].img} alt="distancia" className="w-[50%] rounded" />
            </div>            
            <div className="w-[50%] h-[80%]  flex flex-col justify-center">
                <h1 className="text-4xl">{data[atual].titulo}</h1>
                <p className="w-[70%] text-xl">{data[atual].msg}</p>
            </div>            
            <div className="w-screen h-[20%] flex justify-around items-center">
                {atual == 0 ? '' : <button className="border-2 rounded p-2 hover:bg-blue-400 duration-200 cursor-pointer" onClick={() => {buttonPrev()}}>Anterior</button>}    
                {atual == 3 ? <button className="border-2 rounded p-2 hover:bg-blue-400 duration-200 cursor-pointer" onClick={() => {buttonChangePage()}}>Próximo</button> : <button className="border-2 rounded p-2 hover:bg-blue-400 duration-200 cursor-pointer" onClick={() => {buttonNext()}}>Próximo</button>}    
            </div>        
        </div>
    )
}