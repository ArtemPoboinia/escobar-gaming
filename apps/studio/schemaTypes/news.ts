import {defineType, defineField} from 'sanity'

export const news = defineType({
  name: 'news',
  title: 'Новость',
  type: 'document',
  fields: [
    defineField({
      name: 'category',
      title: 'Категория (бейдж на карточке)',
      type: 'string',
      options: {
        list: ['События', 'Обновления', 'Акции'],
        layout: 'radio',
      },
      initialValue: 'События',
      validation: (r) => r.required(),
    }),
    defineField({
      name: 'title',
      title: 'Заголовок',
      type: 'string',
      validation: (r) => r.required().max(70),
    }),
    defineField({
      name: 'date',
      title: 'Дата',
      type: 'date',
      initialValue: () => new Date().toISOString().slice(0, 10),
      validation: (r) => r.required(),
    }),
    defineField({
      name: 'description',
      title: 'Краткое описание',
      type: 'text',
      rows: 3,
      validation: (r) => r.required().max(100),
    }),
    defineField({
      name: 'details',
      title: 'Подробный текст',
      type: 'text',
      rows: 8,
      description: 'Полный текст новости, отображается после открытия.',
    }),
    defineField({
      name: 'image',
      title: 'Фото (необязательно)',
      type: 'image',
      options: {hotspot: true},
    }),
  ],
  orderings: [
    {title: 'Сначала новые', name: 'dateDesc', by: [{field: 'date', direction: 'desc'}]},
  ],
  preview: {
    select: {title: 'title', subtitle: 'date', media: 'image'},
  },
})