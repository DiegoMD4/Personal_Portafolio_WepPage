import { useEffect, useState } from "react";
import { DEFAULT_EXPERIENCE, type ExperienceItem } from "../data/experience";

export function useExperience(): ExperienceItem[] {
  const [experience, setExperience] = useState<ExperienceItem[]>(DEFAULT_EXPERIENCE);

  useEffect(() => {
    let alive = true;
    // import() dinámico: el SDK de Firebase no entra en el bundle inicial
    import("../lib/adminStore")
      .then(({ fetchExperience }) => fetchExperience())
      .then((list) => {
        if (alive && list.length > 0) setExperience(list);
      })
      .catch(() => {
        /* sin conexión o sin datos: se quedan los ítems por defecto */
      });
    return () => {
      alive = false;
    };
  }, []);

  return experience;
}
