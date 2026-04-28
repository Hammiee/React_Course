import './Avatar.css'

interface AvatarPhotoProps{
    avatar: string;
}

function AvatarPhoto ({avatar}: AvatarPhotoProps){
    return(
        <div>
            <img src={avatar} alt="Cat" className="profile"/>
        </div>
    )
}

export default AvatarPhoto;