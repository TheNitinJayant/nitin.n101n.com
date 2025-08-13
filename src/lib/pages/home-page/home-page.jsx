import { PROFILE_IMAGE } from "@/lib/assets/profile";
import ContactCard from "@/lib/components/contact-card/contact-card";
import { getContactData } from "@/lib/services/data.service";

function HomePage() {
  const contactData = getContactData();
  return (
    <section className="flex flex-col gap-6 items-center min-h-screen justify-center bg-gray-100">
      <h2 className="text-3xl">Hi, Nitin Here</h2>
      <img src={PROFILE_IMAGE} alt="Nitin Jayant" className="rounded-full w-96 h-96" />
      <div className="flex gap-4">
        {
        contactData.contactData.map((contact, index ) => <ContactCard key={index} link={contact.link} icon={contact.id} />)
        }
      </div>
    </section>
  )
}

export default HomePage;