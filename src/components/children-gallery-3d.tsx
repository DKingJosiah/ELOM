import { motion, useMotionValue, useTransform } from 'motion/react'
import { Img } from '../components/img'
import { fadeIn, springGentle } from '../lib/animations'

const children = [
  {
    name: 'Hope',
    image: 'https://images.unsplash.com/photo-1607453998779-0d4f0c9f2b5e?q=80&w=600&auto=format&fit=crop',
  },
  {
    name: 'Faith',
    image: 'https://images.unsplash.com/photo-1596462502278-27bfdc403348?q=80&w=600&auto=format&fit=crop',
  },
  {
    name: 'Joy',
    image: 'https://images.unsplash.com/photo-1542810634-71277ad95dde?q=80&w=600&auto=format&fit=crop',
  },
  {
    name: 'Grace',
    image: 'https://images.unsplash.com/photo-1551024601-bec78aea704b?q=80&w=600&auto=format&fit=crop',
  },
  {
    name: 'Peace',
    image: 'https://images.unsplash.com/photo-1595950653106-6c9ebd614d3a?q=80&w=600&auto=format&fit=crop',
  },
  {
    name: 'Love',
    image: 'https://images.unsplash.com/photo-1580489944761-15a19c6547da?q=80&w=600&auto=format&fit=crop',
  },
]

function TiltCard({
  child,
  index,
}: {
  child: { name: string; image: string }
  index: number
}) {
  const x = useMotionValue(0)
  const y = useMotionValue(0)

  const rotateX = useTransform(y, [-0.5, 0.5], [12, -12])
  const rotateY = useTransform(x, [-0.5, 0.5], [-12, 12])

  const handleMouse = (e: React.MouseEvent<HTMLDivElement>) => {
    const rect = e.currentTarget.getBoundingClientRect()
    x.set((e.clientX - rect.left) / rect.width - 0.5)
    y.set((e.clientY - rect.top) / rect.height - 0.5)
  }

  return (
    <motion.div
      initial={{ opacity: 0, y: 40, scale: 0.9, rotate: index % 2 === 0 ? -2 : 2 }}
      whileInView={{ opacity: 1, y: 0, scale: 1, rotate: 0 }}
      viewport={{ once: true, amount: 0.2 }}
      transition={{
        ...springGentle,
        delay: index * 0.08,
      }}
      onMouseMove={handleMouse}
      onMouseLeave={() => {
        x.set(0)
        y.set(0)
      }}
      style={{
        rotateX,
        rotateY,
        perspective: 1200,
        transformStyle: 'preserve-3d',
      }}
      className="group relative cursor-pointer"
    >
      <div className="relative overflow-hidden rounded-2xl">
        <div className="aspect-[3/4] overflow-hidden bg-surface-tertiary">
          <Img
            src={child.image}
            alt={child.name}
            width={600}
            height={800}
            className="h-full w-full transition-all duration-700 group-hover:scale-110"
          />
        </div>
        <div
          className="absolute inset-0 bg-gradient-to-t from-black/50 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500"
          style={{ transform: 'translateZ(30px)' }}
        />
        <div
          className="absolute bottom-0 left-0 right-0 p-4 translate-y-2 group-hover:translate-y-0 opacity-0 group-hover:opacity-100 transition-all duration-500"
          style={{ transform: 'translateZ(40px)' }}
        >
          <span className="text-white text-sm font-medium">
            {child.name}
          </span>
        </div>
      </div>
    </motion.div>
  )
}

export function ChildrenGallery3D() {
  return (
    <section className="py-24 md:py-32 bg-surface-secondary overflow-hidden">
      <div className="container-main">
        <motion.div
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, amount: 0.3 }}
          variants={fadeIn}
          transition={springGentle}
          className="max-w-2xl mb-16"
        >
          <h2 className="display text-4xl md:text-5xl text-text">
            Every child deserves a future
          </h2>
          <p className="text-base md:text-lg text-text-secondary mt-4 leading-relaxed max-w-lg">
            Through mentoring, scholarships, and community programs, we&apos;re
            investing in the next generation — one life at a time.
          </p>
        </motion.div>

        <motion.div
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, amount: 0.1 }}
          className="grid grid-cols-2 md:grid-cols-3 gap-4 md:gap-6"
        >
          {children.map((child, i) => (
            <TiltCard key={child.name} child={child} index={i} />
          ))}
        </motion.div>
      </div>
    </section>
  )
}
