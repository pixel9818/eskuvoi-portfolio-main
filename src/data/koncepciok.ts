export type Koncepcio = {
  slug: string;
  image: string;

  title: {
    hu: string;
    en: string;
  };

  excerpt: {
    hu: string;
    en: string;
  };

  seo: {
    title: {
      hu: string;
      en: string;
    };
    description: {
      hu: string;
      en: string;
    };
  };
};

export const koncepciok: Koncepcio[] = [
  {
  slug: "furtos",
  image: "/koncepcio/furtos.png",

  title: {
    hu: "Fürtös & Idő",
    en: "Fürtös & Time",
  },

  excerpt: {
    hu: "Az Újfehértói Fürtös Meggy esszenciájára épülő esküvői koncepció, ahol a gyümölcs útja - földtől kristályig - kortárs rítussá válik.",
    en: "A wedding concept rooted in the essence of Újfehértó sour cherry, where the fruit’s journey from soil to crystal becomes a contemporary ritual.",
  },

  seo: {
    title: {
      hu: "Fürtös Meggy Rítus - kortárs esküvői koncepció az Újfehértói meggy ihletésében",
      en: "Sour Cherry Ritual - Contemporary Wedding Concept Inspired by Újfehértó Cherry",
    },
    description: {
      hu: "A Fürtös Meggy Rítus egy időtlen esküvői világ, amely az érés, az átalakulás és a fegyelem fogalmán keresztül mesél. Természetes anyagok, mély tónusok és visszafogott gesztusok formálják az ünnepet.",
      en: "Sour Cherry Ritual is a timeless wedding concept built around ripening, transformation, and discipline, using natural materials, deep tones, and restrained ceremonial gestures.",
    },
  },
},

  {
  slug: "silent_arch",
  image: "/koncepcio/silent_arch.png",

  title: {
    hu: "Néma Boltív",
    en: "Silent Arch",
  },

  excerpt: {
    hu: "Kortárs, építészeti ihletésű esküvői koncepció, ahol a csend, az anyag és a fény együtt formálja az ünnepet.",
    en: "A contemporary, architecture-inspired wedding concept where silence, materiality, and light shape the celebration.",
  },

  seo: {
    title: {
      hu: "Néma Boltív - kortárs, építészeti esküvői koncepció",
      en: "Silent Arch - Contemporary Architectural Wedding Concept",
    },
    description: {
      hu: "A Néma Boltív egy letisztult, időtálló esküvői stílus, amely az építészet nyelvén mesél: természetes anyagokkal, nyugodt térhasználattal és visszafogott ünnepiséggel.",
      en: "Silent Arch is a refined, timeless wedding style that speaks through architectural language, using natural materials, calm spatial composition, and understated celebration.",
    },
  },
},
  {
    slug: "olivia_terra",
    image: "/koncepcio/olivia_terra.png",

    title: {
      hu: "Olívia & Terra",
      en: "Olive & Terra",
    },

    excerpt: {
      hu: "Ez a koncepció a föld melegségét és az olajfaligetek időtlen nyugalmát hozza el a fine art esküvők világába.",
      en: "A fine art wedding concept inspired by the warmth of the earth and the timeless calm of olive groves.",
    },

    seo: {
      title: {
        hu: "Olívia & Terra – Fine Art Esküvői Koncepció",
        en: "Olive & Terra – Fine Art Wedding Concept",
      },
      description: {
        hu: "Időtlen fine art esküvői koncepció, amelyet a földszínek, az organikus elegancia és a természetes textúrák inspirálnak.",
        en: "A timeless fine art wedding concept inspired by earth tones, organic elegance, and natural textures.",
      },
    },
  },

];
