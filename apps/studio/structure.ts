import { orderableDocumentListDeskItem } from "@sanity/orderable-document-list";
import type {
  ListItem,
  ListItemBuilder,
  SingletonListBuilder,
  StructureBuilder,
  StructureResolverContext,
} from "sanity/structure";
import { project } from "./schema-types/documents/project";

export function structure(
  S: StructureBuilder,
  context: StructureResolverContext,
): SingletonListBuilder {
  return S.defaults()
    .items(
      S.documentTypeListItems().map((item) =>
        item.getId() === project.name
          ? orderableProjectList(S, context, item)
          : item,
      ),
    )
    .singletons();
}

function orderableProjectList(
  S: StructureBuilder,
  context: StructureResolverContext,
  defaultItem: ListItemBuilder,
): ListItem {
  return orderableDocumentListDeskItem({
    type: project.name,
    id: defaultItem.getId(),
    title: defaultItem.getTitle(),
    icon: project.icon,
    S,
    context,
  });
}
