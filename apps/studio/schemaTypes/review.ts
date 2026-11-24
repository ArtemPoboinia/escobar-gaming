import {defineType, defineField} from 'sanity'

export const review = defineType({
  name: 'review',
  title: 'Отзывы',
  type: 'document',
  fields: [
    defineField({
      name: 'name',
      title: 'Имя гостя',
      type: 'string',
      validation: (rule) => rule.required().max(70),
    }),
    defineField({
      name: 'date',
      title: 'Дата отзыва',
      type: 'date',
      initialValue: () => new Date().toISOString().slice(0, 10),
      validation: (rule) => rule.required(),
    }),
    defineField({
      name: 'rating',
      title: 'Оценка',
      type: 'number',
      initialValue: 5,
      options: {
        list: [
          {title: '1 звезда', value: 1},
          {title: '2 звезды', value: 2},
          {title: '3 звезды', value: 3},
          {title: '4 звезды', value: 4},
          {title: '5 звёзд', value: 5},
        ],
        layout: 'radio',
      },
      validation: (rule) => rule.required().integer().min(1).max(5),
    }),
    defineField({
      name: 'text',
      title: 'Текст отзыва',
      type: 'text',
      rows: 5,
      validation: (rule) => rule.required().max(1000),
    }),
    defineField({
      name: 'source',
      title: 'Источник',
      type: 'string',
      initialValue: 'Яндекс Карты',
      validation: (rule) => rule.required().max(70),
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
    select: {title: 'name', subtitle: 'text'},
  },
})
