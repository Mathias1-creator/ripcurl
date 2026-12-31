import React, { useState } from 'react';
import { X } from 'lucide-react';
import { motion, AnimatePresence } from 'framer-motion';

const IMAGES = [
  {
    src: '/images/592a3e5e0_creekside_planting_concept_overview.jpg',
    label: 'Planting Concept Overview',
  },
  {
    src: '/images/91e591430_creekside_site_hardscape_reference_plan.jpg',
    label: 'Site Hardscape Reference Plan',
  },
  {
    src: '/images/d68f9a6a4_creekside_site_softscape_reference_plan.jpg',
    label: 'Site Softscape Reference Plan',
  },
  {
    src: '/images/79d674f07_creekside_3d_perspective_renders.jpg',
    label: '3D Perspective Renders',
  },
  {
    src: '/images/34ab3ba17_creekside_conceptual_irrigation_zone_layout.jpg',
    label: 'Conceptual Irrigation Zone Layout',
  },
  {
    src: '/images/240e8dd48_creekside_irrigation_as_built_plan.jpg',
    label: 'Irrigation As-Built Plan',
  },
  {
    src: '/images/6ac3ece8f_creekside_tree_overview_plan.jpg',
    label: 'Tree Overview Plan',
  },
  {
    src: '/images/a9cf0fb6f_creekside_tree_planting_perspectives.jpg',
    label: 'Tree Planting Perspectives',
  },
  {
    src: '/images/fbde0eb3c_creekside_under_oak_planting_detail.jpg',
    label: 'Under-Oak Planting Detail',
  },
  {
    src: '/images/38e3ed097_creekside_pool_planting_detail.jpg',
    label: 'Pool Planting Detail',
  },
];

export default function CreeksideGallery() {
  const [lightbox, setLightbox] = useState(null);

  return (
    <>
      <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mt-12">
        {IMAGES.map((img, i) => (
          <div key={i} className="flex flex-col">
            {/* This set mixes portrait and landscape sheets, so on the
                two-column grid each tile gets a square frame and the drawing
                is contained inside it — rows stay even and nothing is
                cropped. A single column needs no frame, and the drawings are
                more legible at their own proportions. */}
            <div
              className="overflow-hidden rounded-sm shadow-xl cursor-pointer bg-white md:aspect-square"
              onClick={() => setLightbox(img)}
            >
              <img
                src={img.src}
                alt={img.label}
                className="w-full md:h-full object-contain transition-all duration-500 hover:scale-[1.02] hover:brightness-75"
              />
            </div>
            <p className="text-xs font-body uppercase tracking-[2px] text-charcoal/50 mt-2 text-center">
              {img.label}
            </p>
          </div>
        ))}
      </div>

      {/* Lightbox */}
      <AnimatePresence>
        {lightbox && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 z-50 flex items-center justify-center bg-charcoal/90 p-4 lg:p-10"
            onClick={() => setLightbox(null)}
          >
            <button
              className="absolute top-6 right-6 text-cream/70 hover:text-cream transition-colors"
              onClick={() => setLightbox(null)}
              aria-label="Close"
            >
              <X size={32} />
            </button>
            <motion.div
              initial={{ scale: 0.95, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              exit={{ scale: 0.95, opacity: 0 }}
              transition={{ duration: 0.25 }}
              className="max-w-5xl w-full"
              onClick={(e) => e.stopPropagation()}
            >
              <img
                src={lightbox.src}
                alt={lightbox.label}
                className="w-full object-contain max-h-[80vh] rounded-sm shadow-2xl"
              />
              <p className="text-center text-cream/60 text-xs font-body uppercase tracking-[2px] mt-4">
                {lightbox.label}
              </p>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}