import AboutCategory from '@/lib/components/about-category/about-category';
import { getAboutData } from '@/lib/services/data.service';

function AboutPage() {
  const ABOUT_DATA = getAboutData();
  return (
    <section className='flex justify-center pt-20 min-h-screen'>
      <div className='w-100'>
        {ABOUT_DATA.aboutData.map((about, index)=><AboutCategory key={`aboutcategory${index}`} data={about} />)}
      </div>
    </section>
  )
}

export default AboutPage