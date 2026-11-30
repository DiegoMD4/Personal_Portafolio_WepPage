import { useEffect, useState } from "react";
import { FiMenu, FiChevronUp, FiChevronDown, FiEdit2, FiTrash2, FiPlus } from "react-icons/fi";
import {
  fetchExperience,
  saveExperience,
  deleteExperience,
  reorderExperience,
  seedDefaultExperience,
} from "../../lib/adminStore";
import type { ExperienceItem } from "../../data/experience";
import { inputClasses } from "./shared";

const EMPTY_EXPERIENCE = (): ExperienceItem => ({
  id: `experiencia-${Date.now()}`,
  date_es: "",
  date_en: "",
  title_es: "",
  title_en: "",
  company_es: "",
  company_en: "",
  desc_es: "",
  desc_en: "",
  link: "",
  current: false,
});

function ExperienceForm({
  item,
  busy,
  onSave,
  onCancel,
}: {
  item: ExperienceItem;
  busy: boolean;
  onSave: (i: ExperienceItem) => void;
  onCancel: () => void;
}) {
  const [draft, setDraft] = useState<ExperienceItem>({ ...item });
  const [tab, setTab] = useState<"es" | "en">("es");

  const set = <K extends keyof ExperienceItem>(key: K, value: ExperienceItem[K]) =>
    setDraft((d: ExperienceItem) => ({ ...d, [key]: value }));

  const toggleCurrent = () => set("current", !draft.current);

  const titleKey = tab === "es" ? "title_es" : "title_en";
  const companyKey = tab === "es" ? "company_es" : "company_en";
  const dateKey = tab === "es" ? "date_es" : "date_en";
  const descKey = tab === "es" ? "desc_es" : "desc_en";

  return (
    <div className="mt-9 bg-night-card border border-night-line rounded-[18px] p-8">
      <div className="flex flex-wrap items-center justify-between gap-3 mb-6">
        <h2 className="m-0 text-lg font-bold text-night-text">
          {draft.title_es ? `Editando: ${draft.title_es}` : "Nueva experiencia"}
        </h2>
        <div className="flex border border-night-line rounded-full overflow-hidden text-[12.5px] font-semibold">
          <button
            onClick={() => setTab("es")}
            className={tab === "es" ? "px-4 py-1.5 bg-accent text-white" : "px-4 py-1.5 text-night-mute"}
          >
            Español
          </button>
          <button
            onClick={() => setTab("en")}
            className={tab === "en" ? "px-4 py-1.5 bg-accent text-white" : "px-4 py-1.5 text-night-mute"}
          >
            English
          </button>
        </div>
      </div>

      <div className="flex flex-wrap gap-6">
        <div className="flex-[1_1_380px] min-w-0 flex flex-col gap-4">
          <label className="flex flex-col gap-1.5 text-[13px] font-semibold text-night-body">
            Fecha ({tab.toUpperCase()})
            <input
              type="text"
              value={draft[dateKey]}
              onChange={(e) => set(dateKey, e.target.value)}
              className={`${inputClasses} font-mono text-[13px]`}
            />
          </label>
          <label className="flex flex-col gap-1.5 text-[13px] font-semibold text-night-body">
            Título ({tab.toUpperCase()})
            <input
              type="text"
              value={draft[titleKey]}
              onChange={(e) => set(titleKey, e.target.value)}
              className={inputClasses}
            />
          </label>
          <label className="flex flex-col gap-1.5 text-[13px] font-semibold text-night-body">
            Empresa ({tab.toUpperCase()})
            <input
              type="text"
              value={draft[companyKey]}
              onChange={(e) => set(companyKey, e.target.value)}
              className={inputClasses}
            />
          </label>
          <label className="flex flex-col gap-1.5 text-[13px] font-semibold text-night-body">
            Descripción ({tab.toUpperCase()})
            <textarea
              rows={4}
              value={draft[descKey]}
              onChange={(e) => set(descKey, e.target.value)}
              className={`${inputClasses} resize-y leading-relaxed`}
            />
          </label>
          <div className="flex flex-col gap-2 text-[13px] font-semibold text-night-body">
            Link demo
            <input
              type="url"
              value={draft.link ?? ""}
              onChange={(e) => set("link", e.target.value)}
              className={`${inputClasses} font-mono text-[13px]`}
            />
          </div>
          <div className="flex items-center gap-2 text-[13px] font-semibold text-night-body">
            <label className="flex items-center gap-2 cursor-pointer">
              <input
                type="checkbox"
                checked={draft.current}
                onChange={toggleCurrent}
                className="rounded border-night-line bg-night focus:ring-accent text-accent"
              />
              <span>Actualmente trabajo aquí</span>
            </label>
          </div>
        </div>

        <div className="flex-[1_1_280px] min-w-0 flex flex-col gap-3.5">
          <span className="text-[13px] font-semibold text-night-body">Resumen (público)</span>
          <div className="bg-night rounded-xl border border-night-line p-3">
            <p className="m-0 mb-1 text-[12px] font-semibold text-night-mute uppercase tracking-wider">
              {tab === "es" ? "Español" : "English"}
            </p>
            <p className="m-0 mb-1 text-[13px] font-bold text-night-text">{draft[titleKey]}</p>
            <p className="m-0 mb-1 text-[12.5px] text-night-mute font-mono">
              {draft[companyKey]}
            </p>
            <p className="m-0 text-[12.5px] text-night-body leading-relaxed truncate">
              {draft[descKey].slice(0, 120)}{draft[descKey].length > 120 ? "…" : ""}
            </p>
          </div>
          <div className="flex gap-3 mt-auto justify-end">
            <button
              onClick={onCancel}
              className="border border-night-line text-night-body font-semibold text-sm px-5 py-2.5 rounded-[10px] hover:border-accent-bright hover:text-white"
            >
              Cancelar
            </button>
            <button
              onClick={() => onSave(draft)}
              disabled={busy || !draft.title_es.trim() || !draft.title_en.trim()}
              className="bg-accent text-white font-semibold text-sm px-6 py-2.5 rounded-[10px] transition-all hover:-translate-y-0.5 hover:shadow-[0_8px_22px_rgba(190,49,68,.4)] disabled:opacity-40 disabled:hover:translate-y-0 disabled:hover:shadow-none"
            >
              {busy ? "Guardando…" : "Guardar cambios"}
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}

export default function ExperienceManager() {
  const [experience, setExperience] = useState<ExperienceItem[]>([]);
  const [loading, setLoading] = useState(true);
  const [busy, setBusy] = useState(false);
  const [ordering, setOrdering] = useState(false);
  const [dragId, setDragId] = useState<string | null>(null);
  const [dragOverId, setDragOverId] = useState<string | null>(null);
  const [editing, setEditing] = useState<ExperienceItem | null>(null);

  const reload = async () => {
    try {
      setExperience(await fetchExperience());
    } catch {
      alert("No se pudo cargar la experiencia desde Firestore.");
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    reload();
  }, []);

  const save = async (i: ExperienceItem) => {
    setBusy(true);
    try {
      const index = experience.findIndex((x) => x.id === i.id);
      await saveExperience(i, index >= 0 ? index : experience.length);
      await reload();
      setEditing(null);
    } catch {
      alert("No se pudo guardar la experiencia. Revisa tu conexión y las reglas de Firestore.");
    } finally {
      setBusy(false);
    }
  };

  const remove = async (id: string) => {
    if (!confirm("¿Eliminar esta experiencia del portafolio?")) return;
    setBusy(true);
    try {
      await deleteExperience(id);
      await reload();
      if (editing?.id === id) setEditing(null);
    } catch {
      alert("No se pudo eliminar la experiencia.");
    } finally {
      setBusy(false);
    }
  };

  const seed = async () => {
    setBusy(true);
    try {
      await seedDefaultExperience();
      await reload();
    } catch (e: any) {
      alert("No se pudieron importar los ítems de experiencia por defecto.\n\n" + (e?.message ?? String(e)));
    } finally {
      setBusy(false);
    }
  };

  const persistOrder = async (next: ExperienceItem[]) => {
    setExperience(next);
    setOrdering(true);
    try {
      await reorderExperience(next.map((i) => i.id));
    } catch {
      alert("No se pudo guardar el nuevo orden. Se restaura el anterior.");
      await reload();
    } finally {
      setOrdering(false);
    }
  };

  const moveExperience = (id: string, direction: -1 | 1) => {
    const from = experience.findIndex((i) => i.id === id);
    const to = from + direction;
    if (from < 0 || to < 0 || to >= experience.length) return;
    const next = [...experience];
    [next[from], next[to]] = [next[to], next[from]];
    persistOrder(next);
  };

  const dropOn = (targetId: string) => {
    const from = dragId ? experience.findIndex((i) => i.id === dragId) : -1;
    const to = experience.findIndex((i) => i.id === targetId);
    setDragId(null);
    setDragOverId(null);
    if (from < 0 || to < 0 || from === to) return;
    const next = [...experience];
    const [moved] = next.splice(from, 1);
    next.splice(to, 0, moved);
    persistOrder(next);
  };

  return (
    <section>
      <div className="flex flex-wrap items-center justify-between gap-3.5 mb-2">
        <div>
          <h1 className="m-0 mb-2 font-display text-3xl font-bold">Experiencia</h1>
          <p className="m-0 text-[14.5px] text-night-mute">
            Añade, edita o elimina los ítems de experiencia laboral mostrados en el portafolio
            (contenido en ES y EN). Arrastra el asa para cambiar el orden.
          </p>
        </div>
        <div className="flex items-center gap-3">
          <button
            onClick={() => setEditing(EMPTY_EXPERIENCE())}
            className="inline-flex items-center gap-2 bg-accent text-white font-semibold text-[14.5px] px-5 py-3 rounded-[11px] transition-all hover:-translate-y-0.5 hover:shadow-[0_8px_22px_rgba(190,49,68,.4)]"
          >
            <FiPlus />
            Añadir experiencia
          </button>
        </div>
      </div>

      {loading ? (
        <p className="text-night-mute text-sm mt-5">Cargando experiencia…</p>
      ) : experience.length === 0 ? (
        <div className="mt-5 border-2 border-dashed border-night-line rounded-[14px] p-8 flex flex-col items-center gap-3 text-center">
          <p className="m-0 text-[14.5px] text-night-mute">
            Aún no hay experiencia en Firestore. El sitio público muestra la experiencia por defecto.
          </p>
          <button
            onClick={seed}
            disabled={busy}
            className="border border-night-line text-night-body font-semibold text-sm px-5 py-2.5 rounded-[10px] hover:border-accent-bright hover:text-white disabled:opacity-50"
          >
            {busy ? "Importando…" : "Importar experiencia por defecto"}
          </button>
        </div>
      ) : (
        <div className="flex flex-col gap-3 mt-5">
          {experience.map((i, index) => (
            <div
              key={i.id}
              onDragOver={(e) => {
                if (!dragId || dragId === i.id) return;
                e.preventDefault();
                if (dragOverId !== i.id) setDragOverId(i.id);
              }}
              onDragLeave={() => setDragOverId((cur) => (cur === i.id ? null : cur))}
              onDrop={(e) => {
                e.preventDefault();
                dropOn(i.id);
              }}
              className={`flex flex-wrap items-center gap-4 bg-night-card border rounded-[14px] px-4 py-3.5 transition-colors ${
                dragOverId === i.id && dragId !== i.id ? "border-accent bg-accent/5" : "border-night-line2 hover:border-[#4A3338]"
              } ${dragId === i.id ? "opacity-40" : ""}`}
            >
              <div className="flex items-center gap-2 shrink-0">
                <span
                  draggable={!ordering}
                  onDragStart={(e) => {
                    e.dataTransfer.effectAllowed = "move";
                    e.dataTransfer.setData("text/plain", i.id);
                    setDragId(i.id);
                  }}
                  onDragEnd={() => {
                    setDragId(null);
                    setDragOverId(null);
                  }}
                  title="Arrastra para reordenar"
                  aria-label={`Arrastrar ${i.title_es} para reordenar`}
                  className="w-[26px] h-[34px] flex items-center justify-center text-night-mute cursor-grab active:cursor-grabbing hover:text-accent-bright"
                >
                  <FiMenu />
                </span>
                <span className="w-4 text-right font-mono text-[11.5px] text-night-mute">
                  {index + 1}
                </span>
              </div>
              <div className="flex-1 min-w-[200px]">
                <p className="m-0 text-[15px] font-bold">{i.title_es}</p>
                <p className="m-0 mt-0.5 font-mono text-[12.5px] text-night-mute">
                  {i.date_es}
                </p>
              </div>
              <span className="inline-flex items-center text-xs font-semibold text-[#7FD6A0] border border-[#2E4A38] bg-[#142019] px-3 py-1.5 rounded-full">
                ES · EN
              </span>
              <span className="inline-flex items-center text-xs font-semibold text-night-mute bg-night rounded-full px-3 py-1.5">
                {i.current ? "Actual" : "Anterior"}
              </span>
              <div className="flex items-center gap-1">
                <button
                  onClick={() => moveExperience(i.id, -1)}
                  disabled={ordering || busy || index === 0}
                  aria-label={`Subir ${i.title_es}`}
                  title="Subir"
                  className="w-[30px] h-[34px] border border-night-line rounded-[9px] flex items-center justify-center text-night-body hover:border-accent-bright hover:text-white disabled:opacity-30 disabled:hover:border-night-line disabled:hover:text-night-body"
                >
                  <FiChevronUp />
                </button>
                <button
                  onClick={() => moveExperience(i.id, 1)}
                  disabled={ordering || busy || index === experience.length - 1}
                  aria-label={`Bajar ${i.title_es}`}
                  title="Bajar"
                  className="w-[30px] h-[34px] border border-night-line rounded-[9px] flex items-center justify-center text-night-body hover:border-accent-bright hover:text-white disabled:opacity-30 disabled:hover:border-night-line disabled:hover:text-night-body"
                >
                  <FiChevronDown />
                </button>
              </div>
              <div className="flex gap-2">
                <button
                  onClick={() => setEditing(i)}
                  className="inline-flex items-center gap-2 border border-night-line text-night-body font-semibold text-[13px] px-3.5 py-2 rounded-[9px] hover:border-accent-bright hover:text-white"
                >
                  <FiEdit2 />
                  Editar
                </button>
                <button
                  onClick={() => remove(i.id)}
                  disabled={busy}
                  aria-label={`Eliminar ${i.title_es}`}
                  className="w-[34px] h-[34px] border border-[#4A3338] bg-accent/10 rounded-[9px] flex items-center justify-center text-accent-bright hover:bg-accent/20 disabled:opacity-50"
                >
                  <FiTrash2 />
                </button>
              </div>
            </div>
          ))}
        </div>
      )}

      {editing && (
        <ExperienceForm
          key={editing.id}
          item={editing}
          busy={busy}
          onSave={save}
          onCancel={() => setEditing(null)}
        />
      )}
    </section>
  );
}
