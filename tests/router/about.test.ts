import { describe, it, expect, beforeEach } from 'vitest'
import { mount } from '@vue/test-utils'
import { createRouter, createWebHistory } from 'vue-router'
import { RouterView } from 'vue-router'
import AboutView from '../../src/views/AboutView.vue'

describe('about route', () => {
  let router: ReturnType<typeof createRouter>

  beforeEach(async () => {
    router = createRouter({
      history: createWebHistory(),
      routes: [
        {
          path: '/about',
          name: 'about',
          component: AboutView,
        },
      ],
    })
    await router.push('/about')
    await router.isReady()
  })

  it('resolves /about with name "about"', () => {
    const resolved = router.resolve('/about')
    expect(resolved.name).toBe('about')
    expect(resolved.path).toBe('/about')
  })

  it('renders AboutView when navigating to /about', async () => {
    const wrapper = mount(RouterView, {
      global: {
        plugins: [router],
      },
    })
    expect(wrapper.find('h1').text()).toBe('This is an about page')
  })

  it('renders about page content inside .about', () => {
    const wrapper = mount(AboutView)
    const about = wrapper.find('.about')
    expect(about.exists()).toBe(true)
    expect(about.find('h1').exists()).toBe(true)
    expect(about.text()).toContain('This is an about page')
  })
})
