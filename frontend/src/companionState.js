import { useState } from "react";

export const pets = ["Cat", "Dog", "Rabbit", "Robot", "Frog", "Panda"];

export function useCompanion() {
  const [companion, setCompanion] = useState(() => {
    try {
      const saved = JSON.parse(localStorage.getItem("pdfbuddy-companion"));
      if (pets.includes(saved?.pet) && typeof saved.roaming === "boolean") return saved;
    } catch { /* Session only */ }
    return { pet: "Cat", roaming: false };
  });
  function changeCompanion(next) {
    setCompanion(next);
    try { localStorage.setItem("pdfbuddy-companion", JSON.stringify(next)); } catch { /* Session only */ }
  }
  return [companion, changeCompanion];
}
