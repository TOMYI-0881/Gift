import { useEffect, useState } from "react"

interface placeHolder {
    placeHolder?: string
    onQuery: (query: string) => void
}


export const CustomSearch = ({ placeHolder = "Buscar", onQuery }: placeHolder) => {

    const [valorSearch, setValorSearch] = useState("");

    useEffect(() => {
        const timeId = setTimeout(() => {
            onQuery(valorSearch);
        }, 700);

        return () => {
            clearTimeout(timeId)
        }
    }, [valorSearch, onQuery]);



    const handleSearch = () => {
        onQuery(valorSearch)
        //setValorSearch("")
    }

    const handleKeyDown = (event: React.KeyboardEvent<HTMLInputElement>) => {
        {
            if (event.key === "Enter") {
                handleSearch();
            }
        }
    }

    return (
        <div>
            <div className="search-container">
                <input
                    type="text"
                    placeholder={placeHolder}
                    value={valorSearch}
                    onChange={(event) => (setValorSearch(event.target.value))}
                    onKeyDown={(event) => (handleKeyDown(event))}
                />

                <button
                    onClick={handleSearch}>
                    Buscar</button>
            </div>
        </div>
    )
}
