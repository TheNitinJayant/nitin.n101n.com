import aboutData from "../data/about.json";
import contactData from "../data/contact.json";
export const getAboutData = () => {
    return JSON.parse(JSON.stringify(aboutData));
};

export const getContactData = () => {
    return JSON.parse(JSON.stringify(contactData));
};
