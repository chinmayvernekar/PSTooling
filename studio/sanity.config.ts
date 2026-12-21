import {defineConfig} from 'sanity'
import {structureTool} from 'sanity/structure'
import {schemaTypes} from './schemaTypes'
import {structure, singletonTypes} from './structure'

const projectId = process.env.SANITY_STUDIO_PROJECT_ID || 'buarbtc0'
const dataset = process.env.SANITY_STUDIO_DATASET || 'production'

export default defineConfig({
  name: 'procadcam-studio',
  title: 'PRO CADCAM Services CMS',

  projectId,
  dataset,

  plugins: [
    structureTool({
      structure,
    }),
  ],

  schema: {
    types: schemaTypes,
    // Prevent singletons from appearing in the "Create new" menu
    templates: (templates) =>
      templates.filter(({schemaType}) => !singletonTypes.has(schemaType)),
  },

  document: {
    // Restrict singletons to editing and publishing only (no duplicate/delete)
    actions: (input, context) =>
      singletonTypes.has(context.schemaType)
        ? input.filter(({action}) =>
            action && ['publish', 'discardChanges', 'restore'].includes(action),
          )
        : input,
  },
})
