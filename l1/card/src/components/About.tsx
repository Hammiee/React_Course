import './About.css'

interface About {
    text: string
}

function TextBox ({text}: About){
    return(
        <div>
            <p className="infoText">{text}</p>
        </div>
    )
}

export default TextBox;