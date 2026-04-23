import { motion } from 'framer-motion';
import { sectionVariants } from '../animations/variants';

/**
 * Section
 * A reusable animated wrapper for every page section.
 *
 * Props:
 *   title      {string}    - Optional section heading
 *   subtitle   {string}    - Optional muted sub-heading
 *   centered   {boolean}   - Center-align content
 *   className  {string}    - Additional class names
 *   children   {ReactNode} - Section body
 */
function Section({ title, subtitle, centered = false, className = '', children }) {
  return (
    <motion.section
      className={`section ${centered ? 'section--centered' : ''} ${className}`}
      initial="hidden"
      whileInView="visible"
      viewport={{ once: true, amount: 0.12 }}
      variants={sectionVariants}
    >
      {(title || subtitle) && (
        <div className="section__header">
          {title && <h2 className="section__title">{title}</h2>}
          {subtitle && <p className="section__subtitle">{subtitle}</p>}
        </div>
      )}
      <div className="section__body">{children}</div>
    </motion.section>
  );
}

export default Section;
