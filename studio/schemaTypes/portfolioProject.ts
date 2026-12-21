import {defineField, defineType} from 'sanity'

export const portfolioProject = defineType({
  name: 'portfolioProject',
  title: 'Portfolio Project',
  type: 'document',
  fields: [
    defineField({
      name: 'title',
      title: 'Project Title',
      type: 'string',
      validation: (Rule) => Rule.required(),
    }),
    defineField({
      name: 'sector',
      title: 'Sector / Category',
      type: 'reference',
      to: [{type: 'portfolioCategory'}],
      description: 'Determines which category filter page displays this project.',
    }),
    defineField({
      name: 'badgeLabel',
      title: 'Card Tag Label',
      type: 'string',
      description: 'Small teal label above the project title (e.g. Product development, Injection tooling, Automotive).',
    }),
    defineField({
      name: 'description',
      title: 'Project Notes',
      type: 'text',
      rows: 3,
      description: 'Shown when hovering over the project card.',
    }),
    defineField({
      name: 'image',
      title: 'Project Photo',
      type: 'image',
      options: {hotspot: true},
      validation: (Rule) => Rule.required(),
    }),
    defineField({
      name: 'alt',
      title: 'Image Alt Text',
      type: 'string',
    }),
    defineField({
      name: 'showInCatalogue',
      title: 'Show in Main Portfolio Grid',
      type: 'boolean',
      initialValue: true,
    }),
    defineField({
      name: 'order',
      title: 'Display Order',
      type: 'number',
      initialValue: 100,
    }),
  ],
  orderings: [
    {
      title: 'Display Order',
      name: 'orderAsc',
      by: [{field: 'order', direction: 'asc'}, {field: 'title', direction: 'asc'}],
    },
  ],
  preview: {
    select: {
      title: 'title',
      subtitle: 'badgeLabel',
      media: 'image',
    },
  },
})
