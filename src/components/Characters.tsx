import { motion } from 'framer-motion';
import { useI18n } from '../i18n';
import '../styles/Characters.css';

// Role and description for each character live in the dictionaries (game.cast),
// in this order.
const cast = [
  { id: '01', name: 'Sara Walker', image: '/Sprites/Characters/Laura_Walker.png' },
  { id: '02', name: 'Mark Brown', image: '/Sprites/Characters/Mark_Brown.png' },
  { id: '03', name: 'Bob the Cheetah', image: '/Sprites/Characters/Bob_the_Cheetah.png' },
];

export default function Characters() {
  const { t } = useI18n();
  const characters = cast.map((char, i) => ({ ...char, ...t.game.cast[i] }));

  return (
    <section className="characters-section" id="characters">
      
      <div className="characters-header">
        <h2>{t.game.castTitle}</h2>
      </div>

      <div className="characters-grid">
        {characters.map((char, index) => (
          <motion.div 
            className="character-card"
            key={char.id}
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-50px" }}
            transition={{ delay: index * 0.2 }}
          >
            <div className="character-card-img-wrapper">
              <div className="character-card-badge">{char.role}</div>
              <img src={char.image} alt={char.name} className="character-card-img" onError={(e) => (e.currentTarget.src = '/Sprites/Lobby/1 Buildings.PNG')} />
            </div>
            <div className="character-card-content">
              <h3 className="character-card-name">{char.name}</h3>
              <p className="character-card-desc">{char.desc}</p>
            </div>
          </motion.div>
        ))}
      </div>
      
    </section>
  );
}
