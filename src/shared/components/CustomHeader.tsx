interface propHeader {
    titulo: string,
    description?: string
}

const CustomHeader = ({ titulo, description }: propHeader) => {
    return (
        <div className="content-center">
            <h1>{titulo}</h1>
            {description && <p>{description}</p>}
        </div>
    )
}

export default CustomHeader;

