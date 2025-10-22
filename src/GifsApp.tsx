import { CustomHeader } from "./shared/CustomHeader"
import { SearchBar } from "./shared/SearchBar"
import { PreviousSearches } from "./gifs/PreviousSearches"
import { GifsList } from "./gifs/GifsList"

import { usegifs } from "./gifs/hooks/usegifs"

export const GifsApp = () => {
   const { gifs, previousTerms, handleSearch, handleTermClick } = usegifs()
    
    return( 
        <>
            {/* Header */}
            <CustomHeader 
                title="Buscador de gifs" 
                description='Descubre y comparte el gif perfecto'/>

            {/* Search */}
           <SearchBar 
                onQuery={ handleSearch }
                placeholder="Buscar gifs"/>

            {/* Búsquedas previas */}
            <PreviousSearches searches={ previousTerms } onLabelClicked={ handleTermClick }/>

            {/* Gifs */}
            <GifsList gifs={ gifs }/>
        </>
    )
}