import { ColorWheelIcon } from '@sanity/icons'
import { defineField, defineType } from 'sanity'

export default defineType({
    name: 'theme',
    title: 'Theme',
    type: 'document',
    icon: ColorWheelIcon,
    fields: [
        defineField({
            name: 'title',
            title: 'Title',
            type: 'string',
            hidden: true
        }),
        defineField({
            name: 'backgroundColor',
            type: 'object',
            hidden: true,
            fields: [{ name: 'label', type: 'string' }, { name: 'value', type: 'string' }]
        }),
        defineField({
            name: 'backgroundColorPicker',
            title: 'Background color',
            description: 'Leave empty to retain the previously saved background color.',
            type: 'color',
            options: {
                disableAlpha: true,
                colorList: ['#ffffff', '#1E1E1E', '#FFF1E5']
            }
        }),
        defineField({
            name: 'fontColor',
            type: 'object',
            hidden: true,
            fields: [{ name: 'label', type: 'string' }, { name: 'value', type: 'string' }]
        }),
        defineField({
            name: 'fontColorPicker',
            title: 'Font color',
            description: 'Leave empty to retain the previously saved font color.',
            type: 'color',
            options: {
                disableAlpha: true,
                colorList: ['#ffffff', '#222222']
            }
        }),
        defineField({
            name: 'typefaceSerif',
            title: 'Typeface serif',
            type: 'string',
            description: 'Select a serif typeface',
            options: {
                list: [
                    { title: 'Simula', value: 'simula' },
                    { title: 'Mondwest', value: 'mondwest' },
                    { title: 'Adobe Garamond Pro', value: 'garamond' }
                ],
                layout: 'dropdown'
            },
            initialValue: 'simula',
            validation: (rule) => rule.warning().required().error('Sans serif must be set for the website text')
        }),
        defineField({
            name: 'typefaceSansSerif',
            title: 'Typeface sans serif',
            type: 'string',
            description: 'Select a sans serif typeface',
            options: {
                list: [
                    { title: 'Neue Montreal', value: 'neueMontreal' },
                    { title: 'Neuebit', value: 'neuebit' },
                    { title: 'ROM', value: 'rom' }
                ],
                layout: 'dropdown'
            },
            initialValue: 'neueMontreal',
            validation: (rule) => rule.warning().required().error('Serif must be set for the website text')
        })
    ],
    preview: {
        select: {
            title: 'title'
        }
    }
})
