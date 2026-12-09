import {
  isPublishedVersion,
  useDocumentVersions,
  useFormValue,
  type SlugInputProps,
} from "sanity";

export function ProjectSlugInput(props: Readonly<SlugInputProps>) {
  const documentId = useFormValue(["_id"]);

  if (props.readOnly || typeof documentId !== "string") {
    return props.renderDefault({ ...props, readOnly: true });
  }

  return <SlugInputWithPublicationState {...props} documentId={documentId} />;
}

function SlugInputWithPublicationState({
  documentId,
  ...props
}: Readonly<SlugInputProps & { documentId: string }>) {
  const { loading, error, versions } = useDocumentVersions({ documentId });
  const hasPublishedVersion = versions.some((version) =>
    isPublishedVersion(version),
  );

  return props.renderDefault({
    ...props,
    readOnly: loading || Boolean(error) || hasPublishedVersion,
  });
}
