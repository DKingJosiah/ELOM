import { motion, useMotionValue, useTransform } from 'motion/react'
import { Img } from '../components/img'
import { fadeIn, springGentle } from '../lib/animations'

const children = [
  {
    name: 'Hope',
    image:
      'https://images.unsplash.com/photo-1519457431-44ccd64a579b?q=80&w=600&auto=format&fit=crop&crop=faces',
  },
  {
    name: 'Faith',
    image:
      'https://images.unsplash.com/photo-1472162072942-cd5147eb3902?q=80&w=600&auto=format&fit=crop&crop=faces',
  },
  {
    name: 'Joy',
    image:
      'https://images.unsplash.com/photo-1503454537195-1dcabb73ffb9?q=80&w=600&auto=format&fit=crop&crop=faces',
  },
  {
    name: 'Grace',
    image:
      'https://images.unsplash.com/photo-1497486751825-1233686d5d80?q=80&w=600&auto=format&fit=crop&crop=faces',
  },
  {
    name: 'Peace',
    image:
      'https://images.unsplash.com/photo-1503919545889-aef636e10ad4?q=80&w=600&auto=format&fit=crop',
  },
  {
    name: 'Love',
    image:
      'https://images.unsplash.com/photo-1518831959646-742c3a14ebf7?q=80&w=600&auto=format&fit=crop',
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
