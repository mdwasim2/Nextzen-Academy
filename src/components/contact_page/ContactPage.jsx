import ContactForm from "../home_page/Contact_us";
import Container from "../../container/Container";
import { contact } from "../../data/contact";

const ContactPage = () => (
  <>
    <ContactForm as="h1" />
    <Container className="pb-20 lg:pb-28">
      <iframe
        title="Map of our location"
        src={contact.mapSrc}
        className="h-112 w-full rounded-2xl border border-line"
        allowFullScreen
        loading="lazy"
        referrerPolicy="no-referrer-when-downgrade"
      />
    </Container>
  </>
);

export default ContactPage;
