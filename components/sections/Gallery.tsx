'use client'
import Image from 'next/image'
import { motion } from 'framer-motion'
import type { Tenant } from '@/lib/tenant'
import { getMarketContent } from '@/lib/site-content'

export default function Gallery({ tenant }: { tenant: Tenant }) {
  const content = getMarketContent(tenant.market)

  return (
    <section className="bg-bone2 py-24 md:py-40 overflow-hidden">
      <div className="container-x">
        <div className="grid grid-cols-12 gap-6 mb-12 md:mb-20 items-end">
          <span className="label col-span-12 md:col-span-3">(03) Ambiente</span>
          <h2 className="col-span-12 md:col-span-6 display text-[clamp(36px,6vw,104px)]">
            Sobrio, calido,<br />
            <em>con hambre</em><span className="text-rust">.</span>
          </h2>
          <p className="hidden md:block col-span-3 text-sm leading-relaxed text-ink/65">
            {content.galleryCopy}
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-12 gap-5 md:gap-8">
          {content.galleryImages.map((im, i) => (
            <motion.figure
              key={im.cap}
              initial={{ opacity: 0, y: 60, clipPath: 'inset(50% 0 50% 0)' }}
              whileInView={{ opacity: 1, y: 0, clipPath: 'inset(0 0 0 0)' }}
              viewport={{ once: true, margin: '-15% 0px' }}
              transition={{ duration: 1.1, ease: [0.19, 1, 0.22, 1], delay: i * 0.07 }}
              className={`relative img-hover min-h-[300px] ${im.span}`}
              data-cursor="LOOK"
            >
              <Image src={im.src} alt={`${tenant.name}: ${im.cap}`} fill className="object-cover" sizes="(max-width: 768px) 100vw, 60vw" />
              <figcaption className="absolute bottom-4 left-4 label-light bg-ink/45 backdrop-blur-sm px-2 py-1">
                {im.cap}
              </figcaption>
            </motion.figure>
          ))}
        </div>
      </div>
    </section>
  )
}
