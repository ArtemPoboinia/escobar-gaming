import {defineType, defineField} from 'sanity'

export const galleryPhoto = defineType({
  name: 'galleryPhoto',
  title: 'Фото галереи',
  type: 'document',
  fields: [
    defineField({
      name: 'title',
      title: 'Название фотографии',
      type: 'string',
      validation: (rule) => rule.required().max(70),
    }),
    defineField({
      name: 'category',
      title: 'Категория',
      type: 'string',
      validation: (rule) => rule.required().max(70),
    }),
    defineField({
      name: 'image',
      title: 'Фотография',
      type: 'image',
      options: {hotspot: true},
      validation: (rule) => rule.required(),
    }),
    defineField({
      name: 'order',
      title: 'Порядок на сайте',
      type: 'number',
      description: 'Меньшее число будет показано раньше.',
      initialValue: 1,
      validation: (rule) => rule.required().integer().min(1),
    }),
  ],
  orderings: [
    {
      title: 'По порядку',
      name: 'orderAsc',
      by: [{field: 'order', direction: 'asc'}],
    },
  ],
  preview: {
    select: {title: 'title', subtitle: 'category', media: 'image'},
  },
})
