import { useState } from "react";
import styles from "./PcConfigurations.module.css";

type Equipment = {
  label: string;
  value: string;
};

type ConfigurationGroup = {
  name: string;
  equipment: Equipment[];
};

type ConfigurationLocation = {
  address: string;
  groups: ConfigurationGroup[];
  additionalComponents: {
    title: string;
    items: Equipment[];
  };
};

const locations: ConfigurationLocation[] = [
  {
    address: "Пушкин, Кузьминское шоссе, 66Д",
    groups: [
      {
        name: "Общий зал",
        equipment: [
          { label: "Монитор", value: "Acer Nitro XV2520P, 165 Гц" },
          { label: "Кресло", value: "Knight Outrider" },
          { label: "Клавиатура", value: "Logitech G413 TKL SE" },
          { label: "Мышь", value: "Logitech G102 Lightsync" },
          { label: "Наушники", value: "Logitech G Pro" },
          { label: "Видеокарта", value: "GeForce RTX 3060" },
        ],
      },
      {
        name: "VIP-зал",
        equipment: [
          { label: "Монитор", value: "AOC Gaming, 240 Гц" },
          { label: "Кресло", value: "Knight Titan" },
          { label: "Клавиатура", value: "Logitech G Pro" },
          { label: "Мышь", value: "Logitech G102 Lightsync" },
          { label: "Наушники", value: "Logitech G Pro" },
          { label: "Видеокарта", value: "GeForce RTX 4060 Ti" },
        ],
      },
    ],
    additionalComponents: {
      title: "Общие комплектующие",
      items: [
        { label: "Материнская плата", value: "MSI B450-A PRO MAX" },
        { label: "Процессор", value: "AMD Ryzen 5 3600, 6 ядер" },
        { label: "Накопитель", value: "SSD M.2 ADATA XPG GAMMIX, 256 ГБ" },
        { label: "Оперативная память", value: "16 ГБ DDR4, 3200 МГц" },
        { label: "Блок питания", value: "Chieftec GPM-650S" },
        { label: "Корпус", value: "Zalman i3" },
      ],
    },
  },
  {
    address: "Славянка, Муромская улица, 2",
    groups: [
      {
        name: "Общий зал",
        equipment: [
          { label: "Материнская плата", value: "ASRock B650M Pro RS" },
          { label: "Видеокарта", value: "Palit Infinity 3 GeForce RTX 5060" },
          { label: "Процессор", value: "AMD Ryzen 5 7600X OEM" },
          {
            label: "Оперативная память",
            value: "Kingston Fury Beast Black, 16 ГБ",
          },
          { label: "Монитор", value: "TCL 25G64, IPS, 300 Гц" },
        ],
      },
      {
        name: "VIP-зал",
        equipment: [
          { label: "Материнская плата", value: "ASRock B650M Pro RS" },
          { label: "Видеокарта", value: "Palit Infinity 3 GeForce RTX 5070" },
          { label: "Процессор", value: "AMD Ryzen 5 7600X OEM" },
          { label: "Оперативная память", value: "T-Force Vulcan, 32 ГБ" },
          { label: "Монитор", value: "AOC CS25G, IPS, 310 Гц" },
        ],
      },
    ],
    additionalComponents: {
      title: "Периферия",
      items: [
        { label: "Кресло", value: "Knight Outrider" },
        { label: "Клавиатура", value: "Logitech G413 TKL SE" },
        { label: "Мышь", value: "Logitech G102 Lightsync" },
        { label: "Наушники", value: "HyperX Cloud II" },
      ],
    },
  },
  {
    address: "Санкт-Петербург, Санкт-Петербургский проспект, 8/9АБ",
    groups: [
      {
        name: "Общий зал",
        equipment: [
          { label: "Материнская плата", value: "MSI MPG B550 Gaming Plus" },
          { label: "Видеокарта", value: "GeForce RTX 5060" },
          { label: "Процессор", value: "AMD Ryzen 7 5700X OEM" },
          { label: "Оперативная память", value: "DDR4, 16 ГБ" },
          { label: "Монитор", value: "MSI MAG 274F" },
          { label: "Клавиатура", value: "Logitech G413 TKL SE" },
          { label: "Наушники", value: "Ardor Gaming Edge" },
        ],
      },
      {
        name: "VIP-зал",
        equipment: [
          { label: "Материнская плата", value: "ASRock B850M Pro RS" },
          { label: "Видеокарта", value: "GeForce RTX 5070" },
          { label: "Процессор", value: "AMD Ryzen 7 7800X3D OEM" },
          { label: "Оперативная память", value: "DDR5, 32 ГБ" },
          { label: "Монитор", value: "TCL 25G64" },
          { label: "Клавиатура", value: "Dark Project Zeno" },
          { label: "Наушники", value: "Logitech G Pro X, чёрные" },
        ],
      },
    ],
    additionalComponents: {
      title: "Периферия и комплектующие",
      items: [
        { label: "Кресло", value: "Knight Outrider" },
        { label: "Мышь", value: "Logitech G102" },
        { label: "Блок питания", value: "DeepCool PK750D" },
      ],
    },
  },
];

function ConfigurationLocationCard({
  location,
  index,
}: {
  location: ConfigurationLocation;
  index: number;
}) {
  const [isOpen, setIsOpen] = useState(false);
  const contentId = `pc-configuration-${index}`;

  return (
    <article className={styles.location}>
      <button
        className={styles.locationHeader}
        type="button"
        aria-expanded={isOpen}
        aria-controls={contentId}
        onClick={() => setIsOpen((open) => !open)}
      >
        <p>Клуб Escobar Gaming</p>
        <h3>{location.address}</h3>
      </button>

      <div
        className={styles.locationContent}
        id={contentId}
        aria-hidden={!isOpen}
        inert={!isOpen}
      >
        <div className={styles.locationContentInner}>
          <div className={styles.configurationGrid}>
            {location.groups.map((configuration) => (
              <section
                className={styles.configurationCard}
                key={configuration.name}
              >
                <h4>{configuration.name}</h4>
                <dl className={styles.equipmentList}>
                  {configuration.equipment.map((item) => (
                    <div className={styles.equipmentItem} key={item.label}>
                      <dt>{item.label}</dt>
                      <dd>{item.value}</dd>
                    </div>
                  ))}
                </dl>
              </section>
            ))}
          </div>

          <section className={styles.sharedCard}>
            <h4>{location.additionalComponents.title}</h4>
            <dl className={styles.sharedList}>
              {location.additionalComponents.items.map((item) => (
                <div className={styles.equipmentItem} key={item.label}>
                  <dt>{item.label}</dt>
                  <dd>{item.value}</dd>
                </div>
              ))}
            </dl>
          </section>
        </div>
      </div>
    </article>
  );
}

function PcConfigurations() {
  return (
    <section
      className={styles.section}
      id="pc-configurations"
      aria-labelledby="pc-configurations-title"
    >
      <header className={styles.heading}>
        <p className={styles.eyebrow}>МОЩНОСТЬ ДЛЯ ТВОЕЙ ИГРЫ</p>
        <h2 className={styles.title} id="pc-configurations-title">
          Конфигурации ПК
        </h2>
      </header>
      <div className={styles.locations}>
        {locations.map((location, index) => (
          <ConfigurationLocationCard
            location={location}
            index={index}
            key={location.address}
          />
        ))}
      </div>
    </section>
  );
}

export default PcConfigurations;
