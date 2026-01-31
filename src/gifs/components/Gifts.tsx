import type { FC } from "react"
import type { Gif } from "../interfaces/gif.interface"

interface Gifts {
    gifts: Gif[]
}

//usando un objeto literal
//export const Gifts = ({ p }: { p: Gif[] }) => { 

//usando una interfaz 1 opcion
//export const Gifts = ({ gifts }: Gifts) => {

//usando una interfaz 2 opcion usando FC -> funcional component
export const Gifts: FC<Gifts> = ({ gifts }) => {
    return (
        <div className="gifs-container">
            {
                gifts.map((i) => (
                    <div key={i.id} className="gif-card">
                        <img src={i.url} alt={i.title} />
                        <h3>{i.title}</h3>
                        <p>
                            {i.width} x {i.height} (1.5mb)
                        </p>
                    </div>
                ))
            }
        </div>
    )
}

