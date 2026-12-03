import { u as useStore, O as notesStore, r as reactExports, j as jsxRuntimeExports, aH as NotebookPen, aI as notesActions, aJ as CircleCheck, a7 as confirmAction, n as notify } from "./newtab.js";
import { W as WidgetFrame, a as WidgetEmptyState } from "./WidgetFrame.js";
import { P as Plus } from "./plus.js";
import { T as Trash2 } from "./trash2.js";
import "./Menu.js";
import "./check.js";
const selectNotes = (state) => state;
function noteLabel(note) {
  const title = note.title.trim();
  if (title.length > 0) return title;
  const firstLine = note.body.trim().split("\n")[0] ?? "";
  return firstLine.length > 0 ? firstLine.slice(0, 40) : "Untitled note";
}
function NotesWidget({ widgetChrome }) {
  const notes = useStore(notesStore, selectNotes);
  const saveState = useStore(notesStore.saveState, (state) => state);
  const [activeId, setActiveId] = reactExports.useState(null);
  const active = notes.find((note) => note.id === activeId) ?? notes[0] ?? null;
  reactExports.useEffect(() => {
    if (activeId !== null && !notes.some((note) => note.id === activeId)) {
      setActiveId(notes[0]?.id ?? null);
    }
  }, [notes, activeId]);
  const createNote = () => {
    const id = notesActions.create();
    setActiveId(id);
  };
  const deleteActive = async () => {
    if (!active) return;
    const label = noteLabel(active);
    const confirmed = await confirmAction({
      title: "Delete this note?",
      message: `“${label}” will be permanently deleted. This cannot be undone.`,
      confirmLabel: "Delete note",
      tone: "danger"
    });
    if (!confirmed) return;
    notesActions.remove(active.id);
    notify.success("Note deleted.");
  };
  return /* @__PURE__ */ jsxRuntimeExports.jsx(
    WidgetFrame,
    {
      id: "notes",
      title: "Notes",
      icon: NotebookPen,
      widgetChrome,
      actions: /* @__PURE__ */ jsxRuntimeExports.jsxs(jsxRuntimeExports.Fragment, { children: [
        active ? /* @__PURE__ */ jsxRuntimeExports.jsx(
          "button",
          {
            type: "button",
            className: "gf-icon-btn",
            "aria-label": `Delete note: ${noteLabel(active)}`,
            title: "Delete note",
            onClick: () => void deleteActive(),
            children: /* @__PURE__ */ jsxRuntimeExports.jsx(Trash2, { size: 16, "aria-hidden": true })
          }
        ) : null,
        /* @__PURE__ */ jsxRuntimeExports.jsx(
          "button",
          {
            type: "button",
            className: "gf-icon-btn",
            "aria-label": "New note",
            title: "New note",
            onClick: createNote,
            children: /* @__PURE__ */ jsxRuntimeExports.jsx(Plus, { size: 16, "aria-hidden": true })
          }
        )
      ] }),
      children: notes.length === 0 || !active ? /* @__PURE__ */ jsxRuntimeExports.jsx(
        WidgetEmptyState,
        {
          icon: NotebookPen,
          message: "No notes yet",
          hint: "Keep a thought, a draft or a checklist. Notes stay on this device.",
          action: /* @__PURE__ */ jsxRuntimeExports.jsxs("button", { type: "button", className: "gf-btn gf-btn--primary", onClick: createNote, children: [
            /* @__PURE__ */ jsxRuntimeExports.jsx(Plus, { size: 15, "aria-hidden": true }),
            "New note"
          ] })
        }
      ) : /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex min-h-0 flex-1 flex-col", children: [
        /* @__PURE__ */ jsxRuntimeExports.jsx(
          "div",
          {
            className: "gf-notes-tabs gf-scroll -mx-1 flex gap-1.5 overflow-x-auto px-1 pb-1.5",
            role: "group",
            "aria-label": "Your notes",
            children: notes.map((note) => /* @__PURE__ */ jsxRuntimeExports.jsx(
              "button",
              {
                type: "button",
                "aria-pressed": note.id === active.id,
                className: "gf-chip max-w-[170px] shrink-0",
                onClick: () => setActiveId(note.id),
                children: /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "gf-truncate", children: noteLabel(note) })
              },
              note.id
            ))
          }
        ),
        /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "mt-2 flex min-h-0 flex-1 flex-col gap-2", children: [
          /* @__PURE__ */ jsxRuntimeExports.jsx("label", { className: "gf-visually-hidden", htmlFor: `note-title-${active.id}`, children: "Note title" }),
          /* @__PURE__ */ jsxRuntimeExports.jsx(
            "input",
            {
              id: `note-title-${active.id}`,
              className: "gf-input gf-notes-title !min-h-9 font-medium",
              value: active.title,
              maxLength: 120,
              placeholder: "Note title",
              autoComplete: "off",
              onChange: (event) => notesActions.update(active.id, { title: event.target.value })
            },
            `title-${active.id}`
          ),
          /* @__PURE__ */ jsxRuntimeExports.jsx("label", { className: "gf-visually-hidden", htmlFor: `note-body-${active.id}`, children: "Note text" }),
          /* @__PURE__ */ jsxRuntimeExports.jsx(
            "textarea",
            {
              id: `note-body-${active.id}`,
              className: "gf-input gf-scroll gf-notes-body min-h-[150px] flex-1 resize-y leading-relaxed",
              value: active.body,
              rows: 6,
              placeholder: "Start typing…",
              spellCheck: true,
              onChange: (event) => notesActions.update(active.id, { body: event.target.value })
            },
            `body-${active.id}`
          ),
          /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex items-center justify-between gap-2", children: [
            /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-[12px] text-muted", role: "status", "aria-live": "polite", children: saveState === "pending" || saveState === "saving" ? "Saving…" : saveState === "error" ? /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "text-danger", children: "Could not save. Changes stay in this tab." }) : /* @__PURE__ */ jsxRuntimeExports.jsxs("span", { className: "inline-flex items-center gap-1.5", children: [
              /* @__PURE__ */ jsxRuntimeExports.jsx(CircleCheck, { size: 13, "aria-hidden": true, className: "text-success" }),
              "Saved on this device"
            ] }) }),
            /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "shrink-0 text-[12px] text-muted tabular-nums", children: active.body.trim().length === 0 ? "Empty" : `${active.body.trim().split(/\s+/).length} words` })
          ] })
        ] })
      ] })
    }
  );
}
export {
  NotesWidget
};
