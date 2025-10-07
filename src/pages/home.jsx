import { useNavigate } from "react-router"

export const Home = () => {

    const nav = useNavigate()

    const handleStart = () => {
        nav('/start')
    }

    return(
        <div className=' w-screen h-screen flex justify-center items-center flex-col gap-10'>

            <h1 className='uppercase text-5xl'>Uma carta de amor</h1>
            <button className='text-3xl border-2 rounded-2xl p-3 flex justify-center items-center
             bg-blue-500 cursor-pointer hover:opacity-55 duration-200' onClick={() => handleStart()}>
             Iniciar</button>
        
        </div>
    )
}