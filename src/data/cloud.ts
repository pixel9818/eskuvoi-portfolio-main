export interface WikiItem {
  id: string;
  tags: string[];
  path: string;
  size: string;
  year: string;
  hu: { 
    title: string; 
    description: string;
    category: string; // Magyar kategória név
  };
  en: { 
    title: string; 
    description: string;
    category: string; // Angol kategória név
  };
}

export const cloudRegistry: WikiItem[] = [
  {
    id: "01",
    tags: ["PDF", "INDD", "FREE"],
    path: "",
    size: "0.0 MB",
    year: "2026",
    hu: { 
      title: "HAMAROSAN", 
      description: "Koncepció fájlok.",
      category: "KONCEPCIÓ" 
    },
    en: { 
      title: "COMING SOON", 
      description: "Concept files.",
      category: "CONCEPT" 
    }
  }
];