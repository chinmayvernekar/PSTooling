import type {StructureResolver} from 'sanity/structure'
import {
  CogIcon,
  HomeIcon,
  InfoOutlineIcon,
  WrenchIcon,
  DesktopIcon,
  StackCompactIcon,
  ImagesIcon,
  EnvelopeIcon,
  FolderIcon,
} from '@sanity/icons'

export const singletonTypes = new Set([
  'siteSettings',
  'homePage',
  'aboutPage',
  'servicesPage',
  'infrastructurePage',
  'materialsPage',
  'portfolioPage',
  'contactPage',
])

const singletonItem = (
  S: Parameters<StructureResolver>[0],
  typeName: string,
  title: string,
  icon: any,
) =>
  S.listItem()
    .title(title)
    .id(typeName)
    .icon(icon)
    .child(S.document().schemaType(typeName).documentId(typeName))

export const structure: StructureResolver = (S) =>
  S.list()
    .title('Website Content')
    .items([
      singletonItem(S, 'siteSettings', 'Global Brand & Contact Settings', CogIcon),
      S.divider(),
      S.listItem()
        .title('Pages')
        .icon(FolderIcon)
        .child(
          S.list()
            .title('Website Pages')
            .items([
              singletonItem(S, 'homePage', 'Home Page', HomeIcon),
              singletonItem(S, 'aboutPage', 'About Page', InfoOutlineIcon),
              singletonItem(S, 'servicesPage', 'Services & Carousels', WrenchIcon),
              singletonItem(S, 'infrastructurePage', 'Infrastructure & Machines', DesktopIcon),
              singletonItem(S, 'materialsPage', 'Materials Guide', StackCompactIcon),
              singletonItem(S, 'portfolioPage', 'Portfolio Page Header & CTA', ImagesIcon),
              singletonItem(S, 'contactPage', 'Contact & Enquiry Page', EnvelopeIcon),
            ]),
        ),
      S.divider(),
      S.documentTypeListItem('portfolioCategory').title('Portfolio Sectors (Categories)'),
      S.documentTypeListItem('portfolioProject').title('Portfolio Projects & Photos'),
    ])
