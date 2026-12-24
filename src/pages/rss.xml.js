import { getCollection } from 'astro:content'
import rss from '@astrojs/rss'
import { SITE_DESCRIPTION, SITE_TITLE } from '../consts'

/** @param {import("astro").APIContext} context */
export async function GET(context) {
  if (!context.site) {
    throw new Error('Set the site URL in astro.config.ts to generate RSS.')
  }

  const posts = (await getCollection('blog')).sort(
    (a, b) => b.data.pubDate.valueOf() - a.data.pubDate.valueOf(),
  )

  return rss({
    title: SITE_TITLE,
    description: SITE_DESCRIPTION,
    site: context.site,
    customData: `<language>en-GB</language><copyright>All rights reserved ${new Date().getFullYear()}, Madhurjya Roy</copyright>`,
    items: posts.map((post) => ({
      title: post.data.title,
      description: post.data.description,
      pubDate: post.data.pubDate,
      link: `/writing/${post.id}/`,
    })),
  })
}
