import { describe, it, expect } from 'vitest'
import { mount } from '@vue/test-utils'
import TextField from '../../../src/components/Fields/TextField.vue'

describe('TextField', () => {
  it('renders label when label prop is set', () => {
    const wrapper = mount(TextField, {
      props: {
        modelValue: '',
        placeholder: 'username',
        label: 'Username',
        help: 'Enter username',
      },
    })

    expect(wrapper.find('label.label').exists()).toBe(true)
    expect(wrapper.find('label.label').text()).toBe('Username')
  })

  it('renders placeholder on input when placeholder prop is set', () => {
    const wrapper = mount(TextField, {
      props: {
        modelValue: '',
        placeholder: 'Type here',
      },
    })

    const input = wrapper.find('input.input')
    expect(input.exists()).toBe(true)
    expect(input.attributes('placeholder')).toBe('Type here')
  })

  it('renders help text when help prop is set', () => {
    const wrapper = mount(TextField, {
      props: {
        modelValue: '',
        help: 'Enter your username',
      },
    })

    expect(wrapper.find('p.help').exists()).toBe(true)
    expect(wrapper.find('p.help').text()).toBe('Enter your username')
  })
})
