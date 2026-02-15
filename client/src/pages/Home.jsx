import { motion } from "framer-motion";
import { useNavigate } from "react-router-dom";
import "./Home.css";

const fadeUp = {
  hidden: { opacity: 0, y: 40 },
  show: { opacity: 1, y: 0 }
};

function Home() {

  const navigate = useNavigate();

  return (
    <div className="home">

      {/* HERO */}
      <section className="hero">

        <div className="hero-bg-glow" />

        <motion.div
          className="hero-content"
          initial="hidden"
          animate="show"
          variants={{
            show: { transition: { staggerChildren: 0.2 } }
          }}
        >
          <motion.h1 variants={fadeUp}>
            AutoVault
          </motion.h1>

          <motion.h2 variants={fadeUp}>
            Automotive Intelligence Platform
          </motion.h2>

          <motion.p variants={fadeUp}>
            A premium automotive data platform engineered for enthusiasts,
            developers and performance-driven minds. Explore structured car
            specifications including horsepower, engine configuration,
            drivetrain layout, fuel type, top speed and pricing insights in INR.
          </motion.p>

          <motion.button
            variants={fadeUp}
            whileHover={{ scale: 1.05 }}
            onClick={() => navigate("/explore")}
          >
            Explore Cars
          </motion.button>
        </motion.div>

      </section>


      {/* VALUE SECTION */}
      <section className="value">

        <div className="value-grid">

          <motion.div
            initial="hidden"
            whileInView="show"
            viewport={{ once: true }}
            variants={fadeUp}
          >
            <h2>Built For Automotive Precision</h2>
            <p>
              AutoVault is designed with an engineering mindset. Clean data,
              structured specifications, minimal distractions and performance-first
              design inspired by modern automotive dashboards.
            </p>
          </motion.div>

          <motion.img
            src="https://images.unsplash.com/photo-1503376780353-7e6692767b70"
            alt="Performance Car"
            initial={{ opacity: 0, scale: 0.95 }}
            whileInView={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.8 }}
          />

        </div>

      </section>


      {/* FEATURES */}
      <section className="features">

        {[
          {
            title: "Performance Metrics",
            desc: "View horsepower, engine layout, top speed and drivetrain details in a structured format.",
            img: "https://images.unsplash.com/photo-1511910849309-0c0d8e6a7b87"
          },
          {
            title: "Indian & Global Coverage",
            desc: "Explore domestic vehicles alongside global performance icons.",
            img: "https://images.unsplash.com/photo-1493238792000-8113da705763"
          },
          {
            title: "Smart Search Engine",
            desc: "Search by brand, model, engine, fuel type or year instantly.",
            img: "https://images.unsplash.com/photo-1549924231-f129b911e442"
          },
          {
            title: "Clean Engineering UI",
            desc: "Minimal dark theme inspired by performance dashboards.",
            img: "https://images.unsplash.com/photo-1485291571150-772bcfc10da5"
          }
        ].map((item, index) => (
          <motion.div
            key={index}
            className="feature-card"
            initial="hidden"
            whileInView="show"
            viewport={{ once: true }}
            variants={fadeUp}
            whileHover={{ y: -5 }}
          >
            <img src={item.img} alt="" />
            <h3>{item.title}</h3>
            <p>{item.desc}</p>
          </motion.div>
        ))}

      </section>


      {/* STATS */}
      <section className="stats">

        {[
          { value: "200+", label: "Cars Indexed" },
          { value: "Multiple Brands", label: "Indian & International" },
          { value: "Structured Data", label: "Performance Oriented" }
        ].map((stat, index) => (
          <motion.div
            key={index}
            className="stat-box"
            initial="hidden"
            whileInView="show"
            viewport={{ once: true }}
            variants={fadeUp}
          >
            <h3>{stat.value}</h3>
            <p>{stat.label}</p>
          </motion.div>
        ))}

      </section>


      {/* CTA */}
      <section className="cta">

        <motion.h2
          initial="hidden"
          whileInView="show"
          viewport={{ once: true }}
          variants={fadeUp}
        >
          Ready To Explore Automotive Data?
        </motion.h2>

        <motion.button
          whileHover={{ scale: 1.05 }}
          onClick={() => navigate("/explore")}
        >
          Start Exploring
        </motion.button>

      </section>


      {/* FOOTER */}
      <footer className="footer">
        <p>© 2026 AutoVault — Engineered With Precision</p>
      </footer>

    </div>
  );
}

export default Home;
