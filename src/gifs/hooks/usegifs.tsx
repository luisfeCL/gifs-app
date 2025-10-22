import { useRef, useState } from "react";
import { getGifsByQuery } from "../actions/get-gifs-by-query.action";

import type { Gif } from "../interfaces/gif.interface";

export const usegifs = () => {
    const [ previousTerms, setPreviousTerms ] = useState<string[]>([]);
    const [ gifs, setGifs ] = useState<Gif[]>([]);

    const gifsCache = useRef<Record<string, Gif[]>>({})

    const handleTermClick = async ( term: string ) => {
        if( gifsCache.current[ term ]){
            setGifs( gifsCache.current[ term ])
            return;
        }

        const gifs = await getGifsByQuery(term)
        setGifs(gifs)
        gifsCache.current[term] = gifs;
    }

    const handleSearch = async( query: string ) => {
        if(query.trim().length === 0) return;
        query = query.toLowerCase().trim()
        
        if( previousTerms.includes( query )) return

        const currentTerms = previousTerms.slice(0, 7)
        currentTerms.unshift( query );

        setPreviousTerms( currentTerms );

        const gifs = await getGifsByQuery( query );

        setGifs( gifs );

        gifsCache.current[ query ] = gifs;
    }


    return{
        gifs, 
        previousTerms,
        
        handleSearch,
        handleTermClick,
    }
}