"use client";

import React from "react";
import styles from "./EventsNearCarousel.module.css";

interface Event {
  id: number;
  title: string;
  date: string;
  image: string;
}

const events: Event[] = [
  {
    id: 1,
    title: "Maratona de São Paulo",
    date: "12 Nov 2025",
    image:
      "https://f.i.uol.com.br/fotografia/2024/05/03/17147740456635601d16d27_1714774045_3x2_lg.jpg", // São Paulo - avenida larga
  },
  {
    id: 2,
    title: "Corrida do Rio",
    date: "20 Nov 2025",
    image:
      "https://images.unsplash.com/photo-1483721310020-03333e577078?auto=format&fit=crop&w=1200&q=80", // Rio de Janeiro - mar e estrada
  },
  {
    id: 3,
    title: "Meia de Brasília",
    date: "01 Dez 2025",
    image:
      "https://imagens.ebc.com.br/TN9OrNPZJrU4FuD_pk4fCjPic6w=/770x0/https://agenciabrasil.ebc.com.br/sites/default/files/thumbnails/image/vac_abr2104232412.jpg?itok=6TFybZZo", // Brasília - horizonte e pôr do sol
  },
  {
    id: 4,
    title: "Desafio Serra do Mar",
    date: "08 Dez 2025",
    image:
      "https://esportividade.com.br/wp-content/uploads/2023/09/caminhosdomar_estradavelha.jpg", // Serra do Mar - montanha e trilha
  },
];

const EventsNearCarousel: React.FC = () => {
  return (
    <section className={styles.section}>
      <h2 className={styles.title}>Corridas perto de você</h2>
      <div className={styles.carousel}>
        {events.map((event) => (
          <div key={event.id} className={styles.card}>
            <img
              src={event.image}
              alt={event.title}
              className={styles.image}
              loading="lazy"
            />
            <h3>{event.title}</h3>
            <p>{event.date}</p>
          </div>
        ))}
      </div>
    </section>
  );
};

export default EventsNearCarousel;
