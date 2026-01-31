import { useRef, useState } from 'react'
import { getGiftsByQuery } from "../actions/get-gifs-by-query.action"
import type { Gif } from '../interfaces/gif.interface'

//const giftCache: Record<string, Gif[]> = {};

export const useGifts = (mockGifs: Gif[]) => {

    const [search, setSearcH] = useState<string[]>([]);
    const [gifs, setGifs] = useState<Gif[]>(mockGifs);

    const giftCache = useRef<Record<string, Gif[]>>({});

    const elementSearch = async (term: string = "") => {
        term = term.trim().toLowerCase();

        if (term.length === 0) return;

        if (search.includes(term)) return;

        setSearcH((prev) => [term, ...prev].slice(0, 8));
        const gifs = await getGiftsByQuery(term);
        setGifs(gifs);

        giftCache.current[term] = gifs;
        console.log(giftCache)
    };

    const querySearch = (query: string) => {
        if (giftCache.current[query]) return setGifs(giftCache.current[query]);
    }


    return {
        //properties
        gifs,

        //methods
        search,
        elementSearch,
        querySearch,
    }
}


