import site from "@/data/site.json";
import Navbar from "@/components/Navbar";
import Hero from "@/components/Hero";
import About from "@/components/About";
import Academics from "@/components/Academics";
import Faculty from "@/components/Faculty";
import Gallery from "@/components/Gallery";
import News from "@/components/News";
import Admissions from "@/components/Admissions";
import Contact from "@/components/Contact";
import Footer from "@/components/Footer";

export default function Page() {
  return (
    <main>
      <Navbar meta={site.meta} nav={site.nav} />
      <Hero data={site.hero} meta={site.meta} />
      <About data={site.about} />
      <Academics data={site.academics} />
      <Faculty data={site.faculty} />
      <Gallery data={site.gallery} />
      <News data={site.news} />
      <Admissions data={site.admissions} />
      <Contact data={site.contact} />
      <Footer meta={site.meta} footer={site.footer} nav={site.nav} />
    </main>
  );
}
