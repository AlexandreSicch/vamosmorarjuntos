import { photos } from "../components/photos"

export const Gallery = () => {
    return(
        <div className="w-[80%] mt-8 flex flex-col justify-center items-center pb-24">
            <h1 className="uppercase mt-8 mb-8">Fotinhas</h1>
            <div className="w-[100%] h-full gap-6 flex flex-wrap justify-center items-center">
                {photos.map(item => 
                    <div key={item.id}  className="text-white flex">
                        <img src={item.url} className="w-[200px]"/>
                    </div>
                )}
            </div>
            <button className="border-2 rounded p-2 hover:bg-blue-400 duration-200 cursor-pointer mt-24">Ver fotos Ampliadas</button>
        </div>
    )
}