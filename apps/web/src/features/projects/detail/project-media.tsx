import type { ProjectQueryResult } from "@/sanity/types";
import { ExternalLink } from "@/shared/components/content/external-link";
import { ImageBlock } from "@/shared/components/content/image-block";

type MediaItem = NonNullable<NonNullable<ProjectQueryResult>["media"]>[number];
type VideoItem = Extract<MediaItem, { _type: "video" }>;

const VIDEO_FILE_PATH = /\.(?:mp4|webm)$/i;

function MediaVideo({
  url,
  title,
  transcript,
}: Readonly<Pick<VideoItem, "url" | "title" | "transcript">>) {
  const { hostname, pathname } = new URL(url);
  return (
    <figure className="space-y-3">
      <figcaption className="font-medium">{title}</figcaption>
      {VIDEO_FILE_PATH.test(pathname) ? (
        <video
          src={url}
          controls
          preload="metadata"
          aria-label={title}
          className="aspect-video w-full rounded-lg border"
        />
      ) : (
        <p>
          <ExternalLink href={url}>
            {`Watch on ${hostname.replace(/^www\./, "")}`}
          </ExternalLink>
        </p>
      )}
      <details>
        <summary className="w-fit cursor-pointer rounded-sm text-sm text-muted-foreground focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-ring">
          Transcript
        </summary>
        <p className="mt-2 text-sm whitespace-pre-line">{transcript}</p>
      </details>
    </figure>
  );
}

export function ProjectMedia({
  entries,
}: Readonly<{ entries: readonly MediaItem[] }>) {
  return (
    <ul className="max-w-prose space-y-8">
      {entries.map((item) => (
        <li key={item._key}>
          {item._type === "imageWithAlt" ? (
            <ImageBlock image={item} />
          ) : (
            <MediaVideo
              url={item.url}
              title={item.title}
              transcript={item.transcript}
            />
          )}
        </li>
      ))}
    </ul>
  );
}
