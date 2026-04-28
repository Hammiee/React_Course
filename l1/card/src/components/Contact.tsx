import './Contact.css'

interface Contact {
  phone: string
  email: string
  website: string
}

function ContactBox ({phone, email, website}: Contact){
    return(
        <div className="contact-box">
          <p>{phone}</p>
          <p>
            <a href={`mailto:${email}`}>{email}</a>
          </p>
          <p>
            <a href={`https://${website}`}>{website}</a>
          </p>
        </div>
    )
}

export default ContactBox;