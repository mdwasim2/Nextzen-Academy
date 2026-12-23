import { Tab, Tabs, TabList, TabPanel } from "react-tabs";
import { Section, SectionHead } from "../../common/ui";

const LOGO_BASE = "https://www.creativeitinstitute.com/images/cit_partner/";

const groups = [
  { title: "Working with", logos: ["1_partner_logo_1663044423", "3_partner_logo_1663044423", "6_partner_logo_1663044474", "4_partner_logo_1663044423", "5_partner_logo_1663044423", "6_partner_logo_1663044423", "7_partner_logo_1663044423", "8_partner_logo_1663044423"] },
  { title: "Members of", logos: ["1_partner_logo_1663044599", "2_partner_logo_1663044599", "3_partner_logo_1663044599", "4_partner_logo_1663044599", "5_partner_logo_1663044599", "6_partner_logo_1663044599"] },
  { title: "Our concerns", logos: ["1_partner_logo_1663044599", "2_partner_logo_1663044837", "4_partner_logo_1663044837", "5_partner_logo_1663044837", "7_partner_logo_1663044837", "8_partner_logo_1663044837", "5_partner_logo_1663044599", "6_partner_logo_1663044599"] },
];

const Connected_to_Us = () => (
  <Section className="bg-white">
    <SectionHead title="3000+ companies are connected to us" />
    <Tabs className="mt-10">
      <TabList className="flex gap-6 overflow-x-auto border-b border-line sm:gap-8">
        {groups.map((group) => (
          <Tab
            key={group.title}
            className="-mb-px shrink-0 cursor-pointer border-b-2 border-transparent py-3 font-medium transition-colors duration-150 hover:text-ink"
            selectedClassName="border-cyan! text-ink"
          >
            {group.title}
          </Tab>
        ))}
      </TabList>
      {groups.map((group) => (
        <TabPanel key={group.title}>
          <div className="grid grid-cols-2 gap-x-8 gap-y-6 pt-10 md:grid-cols-4">
            {group.logos.map((logo) => (
              <div key={logo} className="flex h-24 items-center justify-center">
                <img src={`${LOGO_BASE}${logo}.png`} alt="Partner logo" loading="lazy" className="max-h-full max-w-full object-contain" />
              </div>
            ))}
          </div>
        </TabPanel>
      ))}
    </Tabs>
  </Section>
);

export default Connected_to_Us;
