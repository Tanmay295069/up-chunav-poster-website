import { motion } from 'motion/react';
import { PARTIES } from '../data/siteData.js';

export default function Parties() {
  return (
    <section id="parties" className="parties-section">
      <div className="container">
        <motion.div
          className="section-header"
          initial={{ opacity: 0, y: 18 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.35 }}
          transition={{ duration: 0.45 }}
        >
          <h2>Choose Your Party</h2>
          <p>Uttar Pradesh political parties supported inside the app</p>
        </motion.div>

        <div className="parties-grid">
          {PARTIES.map((party, index) => (
            <motion.article
              key={party.code}
              className="party-card"
              style={{
                '--party-accent': party.accent,
                '--party-tint': party.tint,
              }}
              initial={{ opacity: 0, y: 16 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.2 }}
              transition={{ duration: 0.38, delay: index * 0.04 }}
              whileHover={{ y: -4 }}
            >
              <span className="party-badge">{party.code}</span>
              <h3>{party.name}</h3>
            </motion.article>
          ))}
        </div>

        <p className="parties-disclaimer">
          Party names are shown solely for poster template selection. UP Chunav Poster is independent and implies no political endorsement.
        </p>
      </div>
    </section>
  );
}
