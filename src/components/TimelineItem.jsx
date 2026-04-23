import { motion } from 'framer-motion';
import { indexedFadeRight } from '../animations/variants';

/**
 * TimelineItem
 * Renders a single milestone in the timeline.
 *
 * Props (from timelineData.js shape):
 *   year           {number}  - The year of the milestone
 *   title          {string}  - Event title
 *   description    {string}  - Short descriptive text
 *   highlightAlbum {string}  - Optional album slug for accent styling
 *   index          {number}  - Position index used for stagger delay
 */
function TimelineItem({ year, title, description, highlightAlbum, index = 0 }) {
  return (
    <motion.div
      className={`timeline-item ${highlightAlbum ? 'timeline-item--highlighted' : ''}`}
      custom={index}
      initial="hidden"
      whileInView="visible"
      viewport={{ once: true, amount: 0.25 }}
      variants={indexedFadeRight}
    >
      <div className="timeline-item__spine">
        <span className="timeline-item__dot" />
        <span className="timeline-item__line" />
      </div>

      <div className="timeline-item__content">
        <span className="timeline-item__year">{year}</span>
        <h3 className="timeline-item__title">{title}</h3>
        <p className="timeline-item__desc">{description}</p>
        {highlightAlbum && (
          <span className="timeline-item__tag">{highlightAlbum}</span>
        )}
      </div>
    </motion.div>
  );
}

export default TimelineItem;
