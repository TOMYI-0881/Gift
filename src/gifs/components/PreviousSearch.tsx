interface HistoryGifts {
    search: string[],
    onLabelClicked: (term: string) => void;
}

export const PreviousSearch = ({ search, onLabelClicked }: HistoryGifts) => {
    return (
        <div className="previous-searches">
            <h2>Busquedas</h2>
            <ul className="previous-searches-list">
                {search.map((i) => {
                    return <li key={i} onClick={() => onLabelClicked(i)} >{i}</li>
                })}

            </ul>
        </div>
    )
}

