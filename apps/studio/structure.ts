import { orderableDocumentListDeskItem } from "@sanity/orderable-document-list";
import type {
  ListItem,
  ListItemBuilder,
  SingletonListBuilder,
  StructureBuilder,
  StructureResolverContext,
} from "sanity/structure";
import { POST_NEWEST_FIRST, post } from "./schema-types/documents/post";
import { project } from "./schema-types/documents/project";

export function structure(
  S: StructureBuilder,
  context: StructureResolverContext,
): SingletonListBuilder {
  return S.defaults()
    .items(
      S.documentTypeListItems().map((item) =>
        customizeListItem(S, context, item),
      ),
    )
    .singletons();
}

function customizeListItem(
  S: StructureBuilder,
  context: StructureResolverContext,
  item: ListItemBuilder,
): ListItemBuilder | ListItem {
  switch (item.getId()) {
    case project.name:
      return orderableProjectList(S, context, item);
    case post.name:
      return item.child(
        S.documentTypeList(post.name).defaultOrdering(POST_NEWEST_FIRST.by),
      );
    default:
      return item;
  }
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
