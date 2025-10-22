
import type { FC } from "react"
import type { Gif } from "./interfaces/gif.interface"

interface Props {
    gifs: Gif[]
}

export const GifsList: FC<Props> = ({ gifs }) => {

    return(
         <div className="gifs-container">
            {
                gifs.map( ({ id, url, title,width, height }) => (
                    <div key={ id } className="gif-card">
                        <img src={ url } alt={ title } />
                        <h3>{ title }</h3>
                        <p>
                            { width }x{ height }
                        </p>
                    </div>
                ))
            }
        </div>
    )
}