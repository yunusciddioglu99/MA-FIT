export type Pillar = {
  slug: string;
  title: string;
  shortDescription: string;
  description: string;
};

export const PILLARS: Pillar[] = [
  {
    slug: "energie",
    title: "Energie & Vitaliteit",
    shortDescription: "Hoe fit en energiek voel je je in het dagelijks leven?",
    description:
      "Energie & Vitaliteit gaat over hoe je je voelt in je lichaam: heb je genoeg slaap, beweeg je regelmatig en neem je momenten om op te laden? Kleine, haalbare stappen kunnen al veel verschil maken. Deze pijler helpt je om vriendelijk naar jezelf te kijken en te onderzoeken wat jou energie geeft.",
  },
  {
    slug: "beweging",
    title: "Beweging",
    shortDescription: "Hoe vaak kom je in beweging, klein of groot?",
    description:
      "Beweging hoeft geen zware workout te zijn. Een wandeling, fietsen naar school of even rekken tussen het studeren door telt allemaal mee. Deze pijler nodigt je uit om beweging te zien als iets positiefs en haalbaars, in plaats van een verplichting.",
  },
  {
    slug: "voeding",
    title: "Voeding",
    shortDescription: "Hoe ondersteun je jezelf met wat je eet en drinkt?",
    description:
      "Voeding gaat niet over perfecte keuzes, maar over balans. Wat helpt jou om je geconcentreerd, rustig en energiek te voelen? Met deze pijler kijk je zonder oordeel naar je gewoontes en ontdek je wat voor jou werkt.",
  },
  {
    slug: "mentaal",
    title: "Mentale veerkracht",
    shortDescription: "Hoe ga je om met stress, druk en emoties?",
    description:
      "Mentale veerkracht betekent dat je mag voelen wat je voelt en toch manieren vindt om verder te gaan. Deze pijler focust op kleine tools om beter met stress, faalangst of onzekerheid om te gaan, op een vriendelijke manier naar jezelf.",
  },
  {
    slug: "sociaal",
    title: "Sociale verbinding",
    shortDescription: "Met wie kun jij écht jezelf zijn?",
    description:
      "Relaties met vrienden, klasgenoten, familie of docenten kunnen veel betekenen. Deze pijler gaat over steun vragen, grenzen aangeven en momenten van verbinding zoeken. Ook één goede connectie kan al veel uitmaken.",
  },
  {
    slug: "studie",
    title: "Studie & Structuur",
    shortDescription: "Hoe georganiseerd en in balans voelt je studie?",
    description:
      "Studie & Structuur draait om overzicht en haalbare stappen. Deze pijler helpt je stil te staan bij planning, concentratie en pauzes. Niet om alles perfect te doen, maar om manieren te vinden die voor jou werken.",
  },
  {
    slug: "ontspanning",
    title: "Ontspanning",
    shortDescription: "Neem je genoeg tijd om echt te ontspannen?",
    description:
      "Ontspanning is geen luxe maar een basis. Deze pijler gaat over momenten waarop je niets hoeft te presteren: muziek luisteren, gamen, sporten, creatief zijn of gewoon even niets. Wat helpt jou om je hoofd leeg te maken?",
  },
  {
    slug: "toekomst",
    title: "Toekomst & Groei",
    shortDescription: "Hoe kijk je naar je toekomst en ontwikkeling?",
    description:
      "Toekomst & Groei gaat over dromen, doelen en kleine stappen vooruit. Het is oké om nog niet alles te weten. In deze pijler onderzoek je wat jij belangrijk vindt en welke richting nu goed voelt, zonder druk dat alles meteen vast hoeft te staan.",
  },
];

export function getPillarBySlug(slug: string): Pillar | undefined {
  return PILLARS.find((pillar) => pillar.slug === slug);
}
