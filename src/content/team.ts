/*
 * Team directory from the current klaveness.com/team page (parsed from its
 * content). Edit here to add, move or remove people.
 */

export type TeamPerson = {
  name: string;
  role: string;
  office: string | null;
  email: string | null;
};

export type TeamGroup = {
  /** Sub-team heading inside a department, e.g. "Port Operations". */
  title: string | null;
  emails: string[];
  people: TeamPerson[];
};

export type TeamDepartment = {
  title: string;
  /** Shown under the heading when the department lists a contact address instead of people. */
  office?: string;
  groups: TeamGroup[];
};

export type TeamSection = {
  id: string;
  title: string;
  departments: TeamDepartment[];
  /** Head office, for link-only sections: shown beside the title and matched by the office filter. */
  office?: string;
  /** A company that keeps its own team page: the section links there instead of listing people. */
  externalLink?: { label: string; href: string };
};

export const teamSections: TeamSection[] = [
  {
    id: "corporate-functions",
    title: "Corporate Contacts",
    departments: [
      {
        title: "HR, Administration, and IT",
        office: "Oslo",
        groups: [
          {
            title: null,
            emails: ["administration@klaveness.com"],
            people: [],
          },
        ],
      },
      {
        title: "Legal",
        office: "Oslo",
        groups: [
          {
            title: null,
            emails: ["legal@klaveness.com"],
            people: [],
          },
        ],
      },
      {
        title: "Communications",
        office: "Oslo",
        groups: [
          {
            title: null,
            emails: ["communications@klaveness.com"],
            people: [],
          },
        ],
      },
    ],
  },
  {
    id: "klaveness-dry-bulk",
    title: "Klaveness Dry Bulk",
    departments: [
      {
        title: "Management",
        groups: [
          {
            title: null,
            emails: [],
            people: [
              {
                name: "Michael Jørgensen",
                office: "Singapore",
                role: "Executive Vice President, Head of Dry Bulk",
                email: null,
              },
              {
                name: "Jiten Mehra",
                office: "Singapore",
                role: "Vice President, Head of Dry Bulk Operations",
                email: null,
              },
              {
                name: "Peter Bekkestad",
                office: "Dubai",
                role: "Vice President, Head of Financial Trading and Bunker",
                email: null,
              },
              {
                name: "Petter Markussen",
                office: "Oslo",
                role: "Vice President, Head of Performance, Risk and Finance",
                email: null,
              },
            ],
          },
        ],
      },
      {
        title: "Baumarine Pool",
        groups: [
          {
            title: null,
            emails: ["pool@klaveness.com"],
            people: [
              {
                name: "Francisco Gomez",
                office: "Tokyo",
                role: "Head of Baumarine",
                email: null,
              },
              {
                name: "Carl-Martin Graf",
                office: "Oslo",
                role: "Vice President, Head of Atlantic C&T",
                email: null,
              },
              {
                name: "Ignacio Pizarro",
                office: "Dubai",
                role: "Vice President, Global Head of Partner Relations",
                email: null,
              },
            ],
          },
        ],
      },
      {
        title: "Chartering and Trading",
        groups: [
          {
            title: null,
            emails: ["pmax@klaveness.com"],
            people: [
              {
                name: "Eivind Lyford",
                office: "Oslo",
                role: "Vice President, Head of Global Tonnage Team and Head of Klaveness Chartering Atlantic",
                email: null,
              },
              {
                name: "Georg M. Steen Aarheim",
                office: "Oslo",
                role: "Senior Chartering Manager",
                email: null,
              },
              {
                name: "Hyrjeta Miraka",
                office: "Dubai",
                role: "Chartering Manager",
                email: null,
              },
              {
                name: "Andreas H. Kristensen",
                office: "Dubai",
                role: "Chartering Manager",
                email: null,
              },
              {
                name: "Sofiana Sofian",
                office: "Singapore",
                role: "Senior Chartering Manager, Head of Pacific Desk",
                email: null,
              },
              {
                name: "Lio Yu Feng",
                office: "Singapore",
                role: "Senior Chartering Manager, Head of Pacific Trading",
                email: null,
              },
              {
                name: "Leon Lim",
                office: "Singapore",
                role: "Senior Chartering Manager, Head of Backhaul Book",
                email: null,
              },
              {
                name: "Soren S. Andersen",
                office: "Singapore",
                role: "Commercial Manager",
                email: null,
              },
              {
                name: "Shunya Hoki",
                office: "Singapore",
                role: "Chartering Manager",
                email: null,
              },
              {
                name: "Junji Aratani",
                office: "Tokyo",
                role: "Chartering Manager",
                email: null,
              },
              {
                name: "Haruki Chua",
                office: "Tokyo",
                role: "General Manager, Klaveness Japan KK",
                email: null,
              },
              {
                name: "Alexey Piskun",
                office: "Oslo",
                role: "Data Scientist",
                email: null,
              },
            ],
          },
        ],
      },
      {
        title: "Ship Operations",
        groups: [
          {
            title: null,
            emails: ["operations@klaveness.com"],
            people: [
              {
                name: "Aylin Coskun",
                office: "Singapore",
                role: "Senior Operations Manager, Head of Partner Success, Pool Operations",
                email: null,
              },
              {
                name: "Ankur Mitra",
                office: "Singapore",
                role: "Senior Operations Manager",
                email: null,
              },
              {
                name: "Arif Nazar",
                office: "Dubai",
                role: "General Manager / Regional Operations Manager - Indian Ocean & Atlantic",
                email: null,
              },
              {
                name: "Prakrathi Shetty",
                office: "Dubai",
                role: "Operations Manager",
                email: null,
              },
              {
                name: "Ravi Kumar Arora",
                office: "Dubai",
                role: "Operations Manager",
                email: null,
              },
              {
                name: "Mazyar Ahmad",
                office: "Oslo",
                role: "Senior Operations Manager",
                email: null,
              },
              {
                name: "Sycha Krister F. Tuñacao",
                office: "Manila",
                role: "Operations Manager",
                email: null,
              },
              {
                name: "Ma. Cherry May A. Amaro",
                office: "Manila",
                role: "Operations Manager",
                email: null,
              },
            ],
          },
        ],
      },
      {
        title: "Operations Support",
        groups: [
          {
            title: "Port Operations",
            emails: [],
            people: [
              {
                name: "Sandy Guan",
                office: "Singapore",
                role: "Port Captain, Chief Representative - China",
                email: null,
              },
            ],
          },
          {
            title: "Freight and Laytime",
            emails: ["cargoops@klaveness.com"],
            people: [
              {
                name: "Stella Kong",
                office: "Singapore",
                role: "Freight & Laytime Manager",
                email: null,
              },
              {
                name: "Selene Chua",
                office: "Singapore",
                role: "Freight & Laytime Manager",
                email: null,
              },
            ],
          },
        ],
      },
      {
        title: "Financial Trading and Bunker",
        groups: [
          {
            title: null,
            emails: ["mb.bunkers@klaveness.com"],
            people: [
              {
                name: "Jakob Fabricius",
                office: "Oslo",
                role: "Senior Manager, Head of Hedging and Bunker Europe and Americas",
                email: null,
              },
              {
                name: "Anders Klingsholm",
                office: "Oslo",
                role: "FFA Analyst / Trade Executer",
                email: null,
              },
              {
                name: "Kristian S. Hauff",
                office: "Oslo",
                role: "Market Analyst",
                email: null,
              },
              {
                name: "Peter Bekkestad",
                office: "Dubai",
                role: "Vice President, Head of Financial Trading and Bunker",
                email: null,
              },
              {
                name: "Rasmus Holm Jensen",
                office: "Singapore",
                role: "Senior Bunker Manager",
                email: null,
              },
              {
                name: "Jakob Heber Norum",
                office: "Oslo",
                role: "Market Analyst",
                email: null,
              },
            ],
          },
        ],
      },
      {
        title: "Performance, Risk and Finance",
        groups: [
          {
            title: null,
            emails: [],
            people: [
              {
                name: "Petter Markussen",
                office: "Oslo",
                role: "Vice President, Head of Performance, Risk and Finance",
                email: "midoffice@klaveness.com",
              },
              {
                name: "Torodd Eeg-Olsen",
                office: "Oslo",
                role: "Vice President, Dry Bulk Treasury and Risk",
                email: "finance@klaveness.com",
              },
            ],
          },
        ],
      },
    ],
  },
  {
    id: "klaveness-shore-services",
    title: "Klaveness Shore Services, Inc. (KSSI)",
    departments: [
      {
        title: "Management",
        groups: [
          {
            title: null,
            emails: ["admin-mnl@klaveness.com"],
            people: [
              {
                name: "Chona L. Villanos",
                office: "Manila",
                role: "President",
                email: null,
              },
              {
                name: "Sergio R. Lomenario",
                office: "Manila",
                role: "Finance Head",
                email: null,
              },
              {
                name: "Randy Magnaye",
                office: "Manila",
                role: "HSEQ and Compliance Manager/Data Protection Officer",
                email: null,
              },
              {
                name: "Jacquelou K. Madueño",
                office: "Manila",
                role: "Human Resources and Administration Manager",
                email: null,
              },
              {
                name: "Geovanni Tacla",
                office: "Manila",
                role: "Freight, Laytime and Marine Accounting Manager",
                email: "marine.accounting@klaveness.com",
              },
            ],
          },
        ],
      },
    ],
  },
  {
    id: "klaveness-combination-carriers",
    title: "Klaveness Combination Carriers",
    office: "Oslo",
    departments: [],
    externalLink: {
      label: "Meet the KCC team",
      href: "https://www.combinationcarriers.com/contact/team",
    },
  },
  {
    id: "klaveness-digital",
    title: "Klaveness Digital",
    office: "Oslo",
    departments: [],
    externalLink: {
      label: "Contact Klaveness Digital",
      href: "https://www.klavenessdigital.com/contact",
    },
  },
];
