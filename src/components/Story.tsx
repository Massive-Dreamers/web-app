import { motion } from 'framer-motion';
import { useI18n } from '../i18n';
import '../styles/Story.css';

export default function Story() {
  const { t } = useI18n();

  return (
    <section className="story-section" id="story">
      <div className="story-content">
        <motion.h2 
          className="story-title"
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-100px" }}
          transition={{ duration: 0.8, delay: 0.2 }}
        >
          {t.game.storyTitle}
        </motion.h2>
        
        <motion.p 
          className="story-paragraph"
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-100px" }}
          transition={{ duration: 0.8, delay: 0.4 }}
        >
          {t.game.storyBody[0]}
          <br/><br/>
          {t.game.storyBody[1]}
        </motion.p>
        
      </div>

      <motion.div 
        className="story-image-container"
        initial={{ opacity: 0, x: 50 }}
        whileInView={{ opacity: 1, x: 0 }}
        viewport={{ once: true, margin: "-100px" }}
        transition={{ duration: 1 }}
      >
        <div className="story-image"></div>
      </motion.div>
    </section>
  );
}
