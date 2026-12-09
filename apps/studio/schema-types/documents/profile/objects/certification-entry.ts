import { CheckmarkCircleIcon } from "@sanity/icons/CheckmarkCircle";
import { defineField, defineType } from "sanity";
import { HTTPS_ONLY } from "../../../shared/https-url";
import { joinSubtitle } from "../../../shared/subtitle";

interface CertificationEntryPreview {
  title?: string;
  issuer?: string;
  date?: string;
}

export const certificationEntry = defineType({
  name: "certificationEntry",
  title: "Certification entry",
  type: "object",
  icon: CheckmarkCircleIcon,
  fields: [
    defineField({
      name: "title",
      type: "string",
      validation: (rule) => rule.required(),
    }),
    defineField({
      name: "issuer",
      type: "string",
      validation: (rule) => rule.required(),
    }),
    defineField({
      name: "date",
      type: "date",
      validation: (rule) => rule.required(),
    }),
    defineField({
      name: "credentialUrl",
      title: "Credential URL",
      type: "url",
      validation: (rule) => rule.uri(HTTPS_ONLY),
    }),
  ],
  preview: {
    select: { title: "title", issuer: "issuer", date: "date" },
    prepare({ title, issuer, date }: CertificationEntryPreview) {
      return { title, subtitle: joinSubtitle([issuer, date]) };
    },
  },
});
