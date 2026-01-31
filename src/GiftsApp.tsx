import { Gifts } from './gifs/components/Gifts'
import { PreviousSearch } from './gifs/components/PreviousSearch'
import { useGifts } from './gifs/hooks/useGifts'
import { mockGifs } from './mock-data/gifs.mock'
import CustomHeader from './shared/components/CustomHeader'
import { CustomSearch } from './shared/components/CustomSearch'

export default function GiftsApp() {
    const { gifs, elementSearch, querySearch, search } = useGifts(mockGifs);

    return (
        <>
            {/* {Header} */}
            <CustomHeader titulo="Buscador de gifs" description="Descubre y comparte el gif perfecto" />
            {/* {Search} */}
            <CustomSearch placeHolder="Buscar Gifs" onQuery={elementSearch} />
            {/* {Busquedas previas} */}
            <PreviousSearch search={search} onLabelClicked={querySearch} />
            {/* {Gifts} */}
            <Gifts gifts={gifs} />
        </>
    )
}
