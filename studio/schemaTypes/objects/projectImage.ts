import { defineField, defineType } from 'sanity';

export const projectImage = defineType({
  name: 'projectImage',
  title: 'Project image',
  type: 'image',
  fields: [
    defineField({
      name: 'alt',
      title: 'Alternative text',
      type: 'localizedString',
      description: 'Describes the image for people who cannot see it.',
      validation: (Rule) => Rule.required(),
    }),
  ],
  validation: (Rule) => Rule.assetRequired(),
});
