import { FaLinkedin } from "react-icons/fa";
import { FaGithub } from "react-icons/fa";
import { FaFacebook } from "react-icons/fa";
import { FaInstagram } from "react-icons/fa";
import { FaYoutube } from "react-icons/fa";
import { FaEnvelope } from "react-icons/fa";
import { FaGlobe } from "react-icons/fa";
import { FaSquareXTwitter } from "react-icons/fa6";

export const getIconsMap = (
    size = "2.5rem",
    styles = {
        default: {
            opacity: 0.5,
            "&:hover": {
                opacity: 1,
                cursor: "pointer",
            },
        },
    }
) => {
    return {
        linkedin: <FaLinkedin size={size} style={styles.default} />,
        github: <FaGithub size={size} style={styles.default} />,
        x: <FaSquareXTwitter size={size} style={styles.default} />,
        facebook: <FaFacebook size={size} style={styles.default} />,
        instagram: <FaInstagram size={size} style={styles.default} />,
        youtube: <FaYoutube size={size} style={styles.default} />,
        email: <FaEnvelope size={size} style={styles.default} />,
        website: <FaGlobe size={size} style={styles.default} />,
    };
};
