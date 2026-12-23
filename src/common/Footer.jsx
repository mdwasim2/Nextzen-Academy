import { Link } from "react-router";
import Container from "../container/Container";
import Navberdata from "../data/navdata";
import { contact } from "../data/contact";
import Logo from "./Logo";

const courses = [
  "Electrical wiring",
  "Solar installation",
  "Inverter system",
  "Home electrical",
  "Maintenance training",
];

const linkClass = "transition-colors duration-150 hover:text-white";

const Footer = () => (
  <footer className="on-dark bg-ink text-white/70">
    <Container className="pt-16 pb-8">
      <div className="grid gap-12 md:grid-cols-2 lg:grid-cols-[2fr_1fr_1fr_1.5fr]">
        <div>
          <Logo className="text-white" />
          <p className="mt-6 max-w-sm leading-7">
            Training institute for solar and electrical system installation and maintenance, with practical learning.
          </p>
        </div>

        <div>
          <h3 className="font-medium text-white!">Pages</h3>
          <ul className="mt-4 space-y-3">
            {Navberdata.navlist.map((item) => (
              <li key={item.id}>
                <Link to={item.url} className={linkClass}>
                  {item.title}
                </Link>
              </li>
            ))}
          </ul>
        </div>

        <div>
          <h3 className="font-medium text-white!">Courses</h3>
          <ul className="mt-4 space-y-3">
            {courses.map((course) => (
              <li key={course}>{course}</li>
            ))}
          </ul>
        </div>

        <div>
          <h3 className="font-medium text-white!">Contact</h3>
          <ul className="mt-4 space-y-3">
            <li>
              <a href={contact.phoneHref} className={linkClass}>
                {contact.phone}
              </a>
            </li>
            <li>
              <a href={contact.whatsappHref} target="_blank" rel="noreferrer" className={linkClass}>
                WhatsApp
              </a>
            </li>
            <li>
              <a href={`mailto:${contact.email}`} className={linkClass}>
                {contact.email}
              </a>
            </li>
            {contact.addresses.map((address) => (
              <li key={address}>{address}</li>
            ))}
          </ul>
        </div>
      </div>

      <p className="mt-16 border-t border-white/10 pt-8 text-sm">© 2026 NextGen Academy. All rights reserved.</p>
    </Container>
  </footer>
);

export default Footer;
