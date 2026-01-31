import { useCounter } from "../hooks/useCounter";


export const MyCounterApp = () => {

    const { handleAdd, handleRemove, handleReset, contador } = useCounter(5);

    return (
        <div style={{ display: 'flex', flexDirection: 'column', alignItems: 'Center' }}>
            <h1>CONTADOR : {contador}</h1>
            <div style={{ display: 'flex', gap: '12px' }}>
                <button onClick={handleAdd}>+1</button >
                <button onClick={handleRemove}>-1</button>
                <button onClick={handleReset}>reset</button>
            </div>
        </div>
    )
}




