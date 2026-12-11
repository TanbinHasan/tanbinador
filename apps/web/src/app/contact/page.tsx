import { ContactDetails } from "@/features/contact/details/contact-details";
import { BotProtection } from "@/features/contact/form/bot-protection";
import { ContactForm } from "@/features/contact/form/contact-form";
import { assertPublished } from "@/sanity/assert-published";
import { previewOptions, sanityFetch } from "@/sanity/live";
import { contactQuery } from "@/sanity/queries/contact";
import { Container } from "@/shared/components/layout/container";
import { Section } from "@/shared/components/layout/section";
import { buildMetadata } from "@/shared/lib/metadata";
import { routes } from "@/shared/lib/routes";

export const metadata = buildMetadata({
  title: "Contact",
  path: routes.contact,
});

export default async function ContactPage() {
  const { data: contact } = await sanityFetch({
    query: contactQuery,
    ...(await previewOptions()),
  });
  assertPublished(contact, "profile");
  return (
    <Container className="py-16">
      <h1 className="text-3xl font-semibold tracking-tight">Contact</h1>
      <ContactDetails {...contact} />
      <Section id="message" title="Send a message">
        <BotProtection />
        <ContactForm email={contact.email} />
      </Section>
    </Container>
  );
}
