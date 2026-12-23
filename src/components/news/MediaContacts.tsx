import Image from "next/image";

import danielMiddleton from "@/assets/images/news/media-contact-daniel-middleton.jpg";
import haleyKerek from "@/assets/images/news/media-contact-haley-kerek.jpg";

// Both contacts share the corporate communications mailbox.
const email = "communications@klaveness.com";

const contacts = [
  {
    name: "Haley Kerek",
    role: "Head of Corporate Communication",
    image: haleyKerek,
    alt: "Portrait of Haley Kerek, smiling, in a dark jacket and striped top",
  },
  {
    name: "Daniel Middleton",
    role: "Marketing and Communication Manager",
    image: danielMiddleton,
    alt: "Portrait of Daniel Middleton, smiling, in a navy shirt",
  },
] as const;

/** Media contacts at the foot of the Newsroom: a light row under a rule, like the Contact row on Klaveness Finans. */
export function MediaContacts() {
  return (
    <section
      aria-labelledby="media-contacts-title"
      className="pb-[clamp(3.5rem,6vw,7rem)] md:pb-[clamp(5rem,8vw,9rem)]"
    >
      <div className="container-site">
        <div className="reveal grid gap-[clamp(1.5rem,3vw,3.5rem)] border-t border-copy pt-[clamp(1.75rem,3vw,3.5rem)] md:grid-cols-[max-content_minmax(0,1fr)] md:gap-[clamp(2.5rem,6vw,7rem)]">
          <h2
            id="media-contacts-title"
            className="heading-display text-section text-balance text-copy"
          >
            Media contacts
          </h2>

          <ul className="grid gap-[clamp(2rem,3vw,3.5rem)] sm:grid-cols-2">
            {contacts.map((person) => (
              <li key={person.name} className="flex flex-col gap-[clamp(1rem,1.5vw,1.75rem)]">
                <div className="relative aspect-[4/5] w-[clamp(9rem,13vw,15rem)] shrink-0 overflow-hidden rounded-[clamp(0.75rem,1vw,1.25rem)] bg-mist">
                  <Image
                    src={person.image}
                    alt={person.alt}
                    fill
                    placeholder="blur"
                    sizes="(min-width: 768px) 13vw, 144px"
                    className="object-cover object-[50%_20%]"
                  />
                </div>
                <div className="min-w-0">
                  <p className="heading-display text-[clamp(1.25rem,1.8vw,2rem)] text-copy">
                    {person.name}
                  </p>
                  <p className="mt-1 text-body-sm font-light text-pretty text-copy">
                    {person.role}
                  </p>
                  <a
                    href={`mailto:${email}?subject=Media%20enquiry`}
                    className="mt-[clamp(0.75rem,1.2vw,1.25rem)] inline-block text-body-sm font-medium text-orange-ink underline decoration-orange/40 underline-offset-4 transition-colors hover:decoration-orange"
                  >
                    {email}
                  </a>
                </div>
              </li>
            ))}
          </ul>
        </div>
      </div>
    </section>
  );
}
