import { motion } from 'framer-motion';
import dialogImg from '../assets/dialog_card.png';
import roomsImg from '../assets/rooms.png';
import bookImg from '../assets/rich_world_book.jpg';
import { useI18n } from '../i18n';
import '../styles/World.css';

// Text for each card lives in the dictionaries (game.worldCards), in this order.
const cardImages = [dialogImg, roomsImg, bookImg];

export default function World() {
  const { t } = useI18n();
  const cards = t.game.worldCards.map((card, i) => ({
    ...card,
    id: `0${i + 1}`,
    image: cardImages[i],
  }));

  return (
    <section className="world-section-container" id="world">
      <div className="world-content">
        <div className="world-header">
          <motion.h2 
            className="world-title"
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-100px" }}
            transition={{ delay: 0.1 }}
          >
            {t.game.worldTitle}
          </motion.h2>
          
          <motion.p 
            className="world-paragraph"
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-100px" }}
            transition={{ delay: 0.2 }}
          >
            {t.game.worldBody[0]}<br/>
            {t.game.worldBody[1]}
          </motion.p>
        </div>

        <div className="world-cards-grid">
          {cards.map((card, index) => (
            <motion.div 
              className="world-card" 
              key={card.id}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-50px" }}
              transition={{ delay: index * 0.2 }}
            >
              <div className="world-card-img-wrapper">
                <div className="world-card-badge">{card.category}</div>
                {card.image ? (
                  <img 
                    src={card.image} 
                    alt={card.title} 
                    className="world-card-img" 
                  />
                ) : (
                  <div className="world-card-placeholder"></div>
                )}
              </div>
              <div className="world-card-content">
                <h3 className="world-card-title">{card.title}</h3>
                <p className="world-card-desc">{card.desc}</p>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
