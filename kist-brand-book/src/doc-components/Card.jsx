const DocCard = ({title, content}) => {
    return (
        <div className="doc-card">
            <h3 className="doc-card-title">{title}</h3>
            <p className="doc-card-content">{content}</p>
        </div>
    )
}

export default DocCard