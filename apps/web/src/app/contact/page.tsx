import { ContactDetails } from "@/features/contact/details/contact-details";
import { assertPublished } from "@/sanity/assert-published";
import { sanityFetch } from "@/sanity/live";
import { contactQuery } from "@/sanity/queries/contact";
import { Container } from "@/shared/components/layout/container";

export default async function ContactPage() {
  const { data: contact } = await sanityFetch({
    query: contactQuery,
    perspective: "published",
    stega: false,
  });
  assertPublished(contact, "profile");
  return (
    <Container className="py-16">
      <h1 className="text-3xl font-semibold tracking-tight">Contact</h1>
      <ContactDetails {...contact} />
    </Container>
  );
}
