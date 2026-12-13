/**
 * [INPUT]: 首页介绍、公开生日年鉴与站点内容配置。
 * [OUTPUT]: 在原介绍下展示小郭生日特辑的紧凑入口。
 * [POS]: 首页只加载内联图标，点开独立页面后再请求多媒体。
 * [PROTOCOL]: 变更时更新此头部，然后检查 CLAUDE.md
 */
import React from 'react'

import { BlogPosts } from '~/app/(main)/blog/BlogPosts'
import { Headline } from '~/app/(main)/Headline'
import { Newsletter } from '~/app/(main)/Newsletter'
import { Photos } from '~/app/(main)/Photos'
import { Resume } from '~/app/(main)/Resume'
import { PencilSwooshIcon } from '~/assets'
import { Container } from '~/components/ui/Container'
import { getSettings } from '~/sanity/queries'

export default async function BlogHomePage() {
  const settings = await getSettings()

  return (
    <>
      <Container className="mt-10">
        <Headline />
        <a
          href="/birthday/index.html"
          className="group mt-6 inline-flex max-w-full items-center gap-3 rounded-2xl bg-zinc-900 py-2.5 pl-3 pr-4 text-sm font-medium text-amber-100 shadow-sm ring-1 ring-inset ring-amber-300/25 transition hover:bg-zinc-800 focus-visible:outline-offset-4 dark:bg-zinc-800/90 dark:hover:bg-zinc-700"
        >
          <svg
            aria-hidden="true"
            viewBox="0 0 36 36"
            className="h-9 w-9 flex-none text-amber-200"
            fill="none"
            stroke="currentColor"
            strokeWidth="1.4"
            strokeLinecap="round"
            strokeLinejoin="round"
          >
            <path d="M6 27h24M8 26v-9q0-3 3-3h14q3 0 3 3v9M8 19q3 5 6 0 4 5 8 0 3 5 6 0M12 14v-3m6 3V9m6 5v-3" />
            <path
              d="M12 7l.7 2h-1.4zM18 4l1 3h-2zM24 7l.7 2h-1.4z"
              fill="currentColor"
            />
            <path d="M4 9v4m-2-2h4m25-4v5m-2.5-2.5h5" opacity=".65" />
          </svg>
          <span>2026年小郭生日总结</span>
          <span
            aria-hidden="true"
            className="ml-2 border-l border-amber-100/25 pl-3 text-base text-amber-200 transition-transform group-hover:translate-x-0.5"
          >
            ↗
          </span>
        </a>
      </Container>

      {settings.heroPhotos && <Photos photos={settings.heroPhotos} />}

      <Container className="mt-24 md:mt-28">
        <div className="mx-auto grid max-w-xl grid-cols-1 gap-y-20 lg:max-w-none lg:grid-cols-2">
          <div className="flex flex-col gap-6 pt-6">
            <h2 className="flex items-center text-sm font-semibold text-zinc-900 dark:text-zinc-100">
              <PencilSwooshIcon className="h-5 w-5 flex-none" />
              <span className="ml-2">近期文章</span>
            </h2>
            <BlogPosts />
          </div>
          <aside className="space-y-10 lg:sticky lg:top-8 lg:h-fit lg:pl-16 xl:pl-20">
            <Newsletter />
            {settings.resume && <Resume resume={settings.resume} />}
          </aside>
        </div>
      </Container>
    </>
  )
}

export const revalidate = 60
