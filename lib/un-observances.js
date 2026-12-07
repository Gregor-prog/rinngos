import { activismCampaign } from './activism-campaign.js';

export const unObservancesPath = '/news/un-observances';
export const unCalendarUrl = 'https://www.un.org/en/observances/list-days-weeks';

const campaignLink = { href: activismCampaign.href, label: 'Explore the RINNGOS 2026 campaign' };

// Fixed-date observances selected for civil society in Rivers State.
const observances = [
  {
    monthDay: '01-04', title: 'World Braille Day', source: 'https://docs.un.org/A/RES/73/161',
    note: 'Ask people with visual disabilities which formats they use, and budget for accessible versions of meeting materials and public notices.',
  },
  {
    monthDay: '01-24', title: 'International Day of Education', source: 'https://docs.un.org/A/RES/73/25',
    note: 'Work with learners, caregivers and schools to identify barriers to attending school and staying in education.',
  },
  {
    monthDay: '02-02', title: 'World Wetlands Day', source: 'https://docs.un.org/A/RES/75/317',
    note: 'Bring fishing communities and local organisations into decisions about conserving and restoring Niger Delta wetlands.',
  },
  {
    monthDay: '02-06', title: 'International Day of Zero Tolerance to Female Genital Mutilation', source: 'https://docs.un.org/A/RES/67/146',
    note: 'Work with families and community leaders to prevent female genital mutilation and support survivors with dignity.',
  },
  {
    monthDay: '02-20', title: 'World Day of Social Justice', source: 'https://www.un.org/observances/social-justice-day',
    note: 'Use community consultations to identify whose needs are missed in decisions about livelihoods and public services.',
  },
  {
    monthDay: '03-08', title: 'International Women’s Day', source: 'https://www.un.org/en/observances/womens-day',
    note: 'Review who sets priorities and controls resources in your organisation, and give women and girls a meaningful say in decisions that affect them.',
  },
  {
    monthDay: '03-22', title: 'World Water Day', source: 'https://docs.un.org/A/RES/47/193',
    note: 'Ask riverine communities where reliable water access is limited and bring their priorities into local planning discussions.',
  },
  {
    monthDay: '03-30', title: 'International Day of Zero Waste', source: 'https://docs.un.org/A/RES/77/161',
    note: 'Work with residents and waste workers to identify practical ways to reduce dumping and improve waste collection.',
  },
  {
    monthDay: '04-07', title: 'World Health Day', source: 'https://www.who.int/campaigns/world-health-day',
    note: 'Ask people in underserved communities which practical barriers make it difficult to reach health services.',
  },
  {
    monthDay: '04-22', title: 'International Mother Earth Day', source: 'https://docs.un.org/A/RES/63/278',
    note: 'Use community planning meetings to identify local priorities for protecting wetlands, forests and waterways.',
  },
  {
    monthDay: '05-03', title: 'World Press Freedom Day', source: 'https://www.unesco.org/en/days/press-freedom',
    note: 'Make public-interest information easy to verify and give local journalists clear ways to request records and corrections.',
  },
  {
    monthDay: '05-22', title: 'International Day for Biological Diversity', source: 'https://docs.un.org/A/RES/55/201',
    note: 'Invite community members who depend on local ecosystems to help identify priorities for habitat conservation.',
  },
  {
    monthDay: '06-05', title: 'World Environment Day', source: 'https://docs.un.org/A/RES/2994(XXVII)',
    note: 'Agree with residents on an environmental issue they want addressed and how your organisation will measure progress.',
  },
  {
    monthDay: '06-08', title: 'World Oceans Day', source: 'https://docs.un.org/A/RES/63/111',
    note: 'Involve coastal communities in identifying threats to waterways, fisheries and livelihoods.',
  },
  {
    monthDay: '06-12', title: 'World Day Against Child Labour', source: 'https://www.ilo.org/ChildLabourWorldDay',
    note: 'Work with schools and child protection organisations to identify barriers that keep children from learning safely.',
  },
  {
    monthDay: '07-15', title: 'World Youth Skills Day', source: 'https://docs.un.org/A/RES/69/145',
    note: 'Ask young people and local employers which training and mentoring could open realistic routes into work.',
  },
  {
    monthDay: '07-26', title: 'International Day for the Conservation of the Mangrove Ecosystem', source: 'https://www.unesco.org/en/days/mangrove-ecosystem-conservation',
    note: 'Include local fishers and residents in setting priorities for mangrove protection and tracking the results of restoration.',
  },
  {
    monthDay: '08-12', title: 'International Youth Day', source: 'https://docs.un.org/A/RES/54/120',
    note: 'Give young people a defined role in setting, reviewing and reporting on community development priorities.',
  },
  {
    monthDay: '08-19', title: 'World Humanitarian Day', source: 'https://docs.un.org/A/RES/63/139',
    note: 'Review how community responders coordinate during emergencies and whose needs could be missed in local response plans.',
  },
  {
    monthDay: '09-15', title: 'International Day of Democracy', source: 'https://docs.un.org/A/RES/62/7',
    note: 'Explain how residents can contribute to public decisions and how they can follow what happens to their input.',
  },
  {
    monthDay: '09-21', title: 'International Day of Peace', source: 'https://docs.un.org/A/RES/55/282',
    note: 'Bring community groups into local dialogue and agree on ways to address grievances early and peacefully.',
  },
  {
    monthDay: '10-11', title: 'International Day of the Girl Child', source: 'https://docs.un.org/A/RES/66/170',
    note: 'Include girls in decisions about education, safety and opportunities, with ways to participate safely and privately.',
  },
  {
    monthDay: '10-13', title: 'International Day for Disaster Risk Reduction', source: 'https://docs.un.org/A/RES/64/200',
    note: 'Invite people in flood-prone communities to review early warnings, evacuation routes and support for people who need assistance.',
  },
  {
    monthDay: '10-15', title: 'International Day of Rural Women', source: 'https://docs.un.org/A/RES/62/136',
    note: 'Consult rural women directly about land, public services and livelihoods, and include their priorities in development plans.',
  },
  {
    monthDay: '10-17', title: 'International Day for the Eradication of Poverty', source: 'https://docs.un.org/A/RES/47/196',
    note: 'Ask people experiencing poverty what keeps them from using local services and use their feedback to guide advocacy.',
  },
  {
    monthDay: '11-20', title: 'World Children’s Day', source: 'https://www.unicef.org/world-childrens-day',
    note: 'Review how your organisation hears children’s views and puts safeguarding into everyday practice.',
  },
  {
    monthDay: '11-25', title: 'International Day for the Elimination of Violence against Women', source: 'https://www.un.org/en/observances/ending-violence-against-women-day/',
    note: 'Choose one concrete way to prevent violence or make survivor support safer and easier to reach.',
    related: campaignLink,
  },
  {
    monthDay: '12-03', title: 'International Day of Persons with Disabilities', source: 'https://www.un.org/en/events/disabilitiesday/',
    note: 'Work with organisations of persons with disabilities to improve access to consultations, information and reporting channels.',
  },
  {
    monthDay: '12-05', title: 'International Volunteer Day', source: 'https://www.un.org/en/observances/volunteer-day',
    note: 'Recognise what volunteers contribute and ask what training, resources and support would help them take part.',
    related: { href: '/volunteers', label: 'Volunteer with RINNGOS' },
  },
  {
    monthDay: '12-09', title: 'International Anti-Corruption Day', source: 'https://docs.un.org/A/RES/58/4',
    note: 'Make your organisation’s spending, procurement and conflict-of-interest rules easy to find, and give people a clear way to raise concerns.',
  },
  {
    monthDay: '12-10', title: 'Human Rights Day', source: 'https://www.un.org/observances/human-rights-day',
    note: 'Choose one measurable action to help women and girls live free from violence, and set a date to review progress.',
    related: campaignLink,
  },
  {
    monthDay: '12-12', title: 'International Universal Health Coverage Day', source: 'https://www.un.org/en/observances/universal-health-coverage-day',
    note: 'Listen to residents about which costs, distances and access barriers prevent them from reaching essential health services.',
  },
  {
    monthDay: '12-18', title: 'International Migrants Day', source: 'https://docs.un.org/A/RES/55/93',
    note: 'Include migrants in community consultations and make information about local services easy to find and understand.',
  },
  {
    monthDay: '12-20', title: 'International Human Solidarity Day', source: 'https://docs.un.org/A/RES/60/209',
    note: 'Identify one local need that community groups can address together, and agree who will take each part of the work.',
  },
];

const lagosClock = new Intl.DateTimeFormat('en-GB', {
  timeZone: 'Africa/Lagos', year: 'numeric', month: 'numeric', day: 'numeric', hour: 'numeric', hourCycle: 'h23',
});
const tuesday = 2;
const publicationHour = 8;
const dayInMilliseconds = 86_400_000;

export function getUnObservancesEdition(now = new Date()) {
  const local = Object.fromEntries(lagosClock.formatToParts(now).map(({ type, value }) => [type, Number(value)]));
  const localDay = new Date(Date.UTC(local.year, local.month - 1, local.day));
  const daysSinceTuesday = (localDay.getUTCDay() - tuesday + 7) % 7;
  const daysSincePublication = daysSinceTuesday === 0 && local.hour < publicationHour ? 7 : daysSinceTuesday;
  const start = new Date(localDay.getTime() - daysSincePublication * dayInMilliseconds);
  const end = new Date(start.getTime() + 6 * dayInMilliseconds);

  const startYear = start.getUTCFullYear();
  const entries = [startYear, startYear + 1].flatMap((year) =>
    observances.map((observance) => ({ ...observance, date: `${year}-${observance.monthDay}` })),
  );
  const firstDate = start.toISOString().slice(0, 10);
  const lastDate = end.toISOString().slice(0, 10);

  return {
    start,
    end,
    thisWeek: entries.filter(({ date }) => date >= firstDate && date <= lastDate),
    upcoming: entries.filter(({ date }) => date > lastDate).slice(0, 3),
  };
}
