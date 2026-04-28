import './Introduction.css'

import AvatarPhoto from './Avatar';

interface Introduction {
    photo: string
    name: string
    position: string
    company:string
}

function IntroductionBox ({photo, name, position, company}: Introduction){
    return(
        <div>
            <AvatarPhoto avatar={photo}/>
            <h1 className="name">{name}</h1>
            <p className="role" >{position}</p>
            <p className="company">{company}</p>
        </div>
    )
}

export default IntroductionBox;