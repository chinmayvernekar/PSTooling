import {defineField, defineType} from 'sanity'

export const mediaImage = defineType({
  name: 'mediaImage',
  title: 'Image with Caption',
  type: 'object',
  fields: [
    defineField({
      name: 'image',
      title: 'Image',
      type: 'image',
      options: {hotspot: true},
      validation: (Rule) => Rule.required(),
    }),
    defineField({
      name: 'alt',
      title: 'Alt Text (Accessibility & SEO)',
      type: 'string',
      description: 'Short description of what is shown in the image.',
    }),
    defineField({
      name: 'caption',
      title: 'Caption',
      type: 'string',
    }),
  ],
  preview: {
    select: {
      title: 'caption',
      subtitle: 'alt',
      media: 'image',
    },
    prepare({title, subtitle, media}) {
      return {
        title: title || subtitle || 'Image',
        subtitle: title ? subtitle : undefined,
        media,
      }
    },
  },
})
