import React from 'react'
import SocialIcon from '../social-icon/social-icon';

function ContactCard(props) {
    const { link, icon } = props;
    return (
        <a href={link} className="contact-card" target="_blank" rel="noopener noreferrer">
            <SocialIcon icon={icon} />
        </a>
    )
}

export default ContactCard