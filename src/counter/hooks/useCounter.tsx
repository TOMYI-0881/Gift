import { useState } from "react";


export const useCounter = (initalValue: number = 10) => {

    const [contador, setContador] = useState<number>(initalValue);

    //forma para darle un valor a contador, desde afuera (desde MyCounterApp)
    // const handleAdd = (valor: () => number) => {
    //     setContador(valor);
    // }

    const handleAdd = () => {
        setContador(contador + 1);
    }


    const handleRemove = () => {
        setContador((prevState) => prevState - 1);
    }

    const handleReset = () => {
        setContador(initalValue);
    }

    return {
        handleAdd,
        handleRemove,
        handleReset,
        contador
    }
}






