import type { FC } from "react"

interface Props {
    searches: string[];


    onLabelClicked: ( term: string ) => void;
}


export const PreviousSearches: FC<Props> = ({ searches: previousSearches, onLabelClicked }) => {

    return(
        <div className="previous-searches">
            <h2>búsquedas previas</h2>
            <ul 
                className="previous-searches-list">
                {
                    previousSearches.map( term => (
                        <li onClick={ () => onLabelClicked( term )}
                            key={ term }>
                                { term }
                        </li>
                    ))
                }
            </ul>
        </div>
    )
}