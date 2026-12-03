import { r as reactExports, aq as parseUrlInput, j as jsxRuntimeExports, ar as displayHostname, h as bookmarksActions, n as notify, u as useStore, Q as bookmarksStore, i as prefsStore, as as useSensors, at as useSensor, au as Link2, av as DndContext, aw as closestCenter, ax as SortableContext, ay as rectSortingStrategy, az as Pencil, aA as sortableKeyboardCoordinates, aB as KeyboardSensor, aC as PointerSensor, aD as useSortable, X, aE as CSS, v as isRemoteImageUrl, aF as localFaviconUrl, aG as initialFor } from "./newtab.js";
import { W as WidgetFrame, a as WidgetEmptyState } from "./WidgetFrame.js";
import { M as Modal } from "./Modal.js";
import { P as Plus } from "./plus.js";
import "./Menu.js";
import "./check.js";
function restrictToBoundingRect(transform, rect, boundingRect) {
  const value = {
    ...transform
  };
  if (rect.top + transform.y <= boundingRect.top) {
    value.y = boundingRect.top - rect.top;
  } else if (rect.bottom + transform.y >= boundingRect.top + boundingRect.height) {
    value.y = boundingRect.top + boundingRect.height - rect.bottom;
  }
  if (rect.left + transform.x <= boundingRect.left) {
    value.x = boundingRect.left - rect.left;
  } else if (rect.right + transform.x >= boundingRect.left + boundingRect.width) {
    value.x = boundingRect.left + boundingRect.width - rect.right;
  }
  return value;
}
const restrictToParentElement = (_ref) => {
  let {
    containerNodeRect,
    draggingNodeRect,
    transform
  } = _ref;
  if (!draggingNodeRect || !containerNodeRect) {
    return transform;
  }
  return restrictToBoundingRect(transform, draggingNodeRect, containerNodeRect);
};
function ShortcutDialog({ open, bookmark, onClose }) {
  const [title, setTitle] = reactExports.useState("");
  const [url, setUrl] = reactExports.useState("");
  const [icon, setIcon] = reactExports.useState("");
  const [error, setError] = reactExports.useState(null);
  const urlRef = reactExports.useRef(null);
  const formId = reactExports.useId();
  const errorId = reactExports.useId();
  const hintId = reactExports.useId();
  reactExports.useEffect(() => {
    if (!open) return;
    setTitle(bookmark?.title ?? "");
    setUrl(bookmark?.url ?? "");
    setIcon(bookmark?.icon ?? "");
    setError(null);
  }, [open, bookmark]);
  const parsed = url.trim().length > 0 ? parseUrlInput(url) : null;
  const submit = (event) => {
    event.preventDefault();
    const result = parseUrlInput(url);
    if (!result.ok) {
      setError(result.error);
      urlRef.current?.focus();
      return;
    }
    const finalTitle = title.trim().length > 0 ? title.trim() : displayHostname(result.url);
    const payload = {
      title: finalTitle || result.hostname,
      url: result.url,
      icon: icon.trim()
    };
    if (bookmark) {
      bookmarksActions.update(bookmark.id, payload);
      notify.success(`Updated ${payload.title}.`);
    } else {
      bookmarksActions.add(payload);
      notify.success(`Added ${payload.title}.`);
    }
    onClose();
  };
  return /* @__PURE__ */ jsxRuntimeExports.jsx(
    Modal,
    {
      open,
      onClose,
      variant: "narrow",
      title: bookmark ? "Edit shortcut" : "Add shortcut",
      description: "Shortcuts stay on this device and are never imported from your browser.",
      footer: /* @__PURE__ */ jsxRuntimeExports.jsxs(jsxRuntimeExports.Fragment, { children: [
        /* @__PURE__ */ jsxRuntimeExports.jsx("button", { type: "button", className: "gf-btn", onClick: onClose, children: "Cancel" }),
        /* @__PURE__ */ jsxRuntimeExports.jsx("button", { type: "submit", form: formId, className: "gf-btn gf-btn--primary", children: bookmark ? "Save changes" : "Add shortcut" })
      ] }),
      children: /* @__PURE__ */ jsxRuntimeExports.jsxs("form", { id: formId, className: "flex flex-col gap-4 px-5 py-5", onSubmit: submit, noValidate: true, children: [
        /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex flex-col gap-1.5", children: [
          /* @__PURE__ */ jsxRuntimeExports.jsx("label", { htmlFor: "gf-shortcut-title", className: "text-[12.5px] font-semibold", children: "Name" }),
          /* @__PURE__ */ jsxRuntimeExports.jsx(
            "input",
            {
              id: "gf-shortcut-title",
              className: "gf-input",
              value: title,
              maxLength: 120,
              placeholder: "Optional — defaults to the website name",
              onChange: (event) => setTitle(event.target.value)
            }
          )
        ] }),
        /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex flex-col gap-1.5", children: [
          /* @__PURE__ */ jsxRuntimeExports.jsx("label", { htmlFor: "gf-shortcut-url", className: "text-[12.5px] font-semibold", children: "Address" }),
          /* @__PURE__ */ jsxRuntimeExports.jsx(
            "input",
            {
              id: "gf-shortcut-url",
              ref: urlRef,
              className: "gf-input",
              value: url,
              maxLength: 2048,
              placeholder: "example.com",
              required: true,
              "aria-invalid": error !== null,
              "aria-describedby": error ? errorId : hintId,
              autoComplete: "off",
              spellCheck: false,
              onChange: (event) => {
                setUrl(event.target.value);
                if (error) setError(null);
              }
            }
          ),
          error ? /* @__PURE__ */ jsxRuntimeExports.jsx("p", { id: errorId, role: "alert", className: "text-[12.5px] text-danger", children: error }) : /* @__PURE__ */ jsxRuntimeExports.jsx("p", { id: hintId, className: "text-[12.5px] text-muted", children: parsed?.ok ? `Will open ${parsed.url}` : "Enter a domain or a full https:// address." })
        ] }),
        /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex flex-col gap-1.5", children: [
          /* @__PURE__ */ jsxRuntimeExports.jsxs("label", { htmlFor: "gf-shortcut-icon", className: "text-[12.5px] font-semibold", children: [
            "Custom icon ",
            /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "font-normal text-muted", children: "(optional)" })
          ] }),
          /* @__PURE__ */ jsxRuntimeExports.jsx(
            "input",
            {
              id: "gf-shortcut-icon",
              className: "gf-input",
              value: icon,
              maxLength: 2048,
              placeholder: "An emoji, or an https:// image address",
              onChange: (event) => setIcon(event.target.value)
            }
          ),
          /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-[12.5px] text-muted", children: "Leave empty to use the site favicon from Chrome’s local cache." })
        ] })
      ] })
    }
  );
}
const selectBookmarks = (state) => state;
function ShortcutIcon({
  bookmark,
  showFavicons
}) {
  const [candidateIdx, setCandidateIdx] = reactExports.useState(0);
  reactExports.useEffect(() => {
    setCandidateIdx(0);
  }, [bookmark.url, bookmark.icon, showFavicons]);
  const custom = bookmark.icon.trim();
  if (custom.length > 0 && !isRemoteImageUrl(custom)) {
    return /* @__PURE__ */ jsxRuntimeExports.jsx("span", { "aria-hidden": true, className: "text-[16px] leading-none select-none", children: Array.from(custom).slice(0, 2).join("") });
  }
  const domain = displayHostname(bookmark.url);
  const local = localFaviconUrl(bookmark.url, 64);
  const candidates = [];
  if (custom.length > 0 && isRemoteImageUrl(custom)) candidates.push(custom);
  if (showFavicons) {
    if (domain) {
      candidates.push(`https://www.google.com/s2/favicons?domain=${encodeURIComponent(domain)}&sz=64`);
      candidates.push(`https://icons.duckduckgo.com/ip3/${domain}.ico`);
      candidates.push(`https://icon.horse/icon/${domain}`);
    }
    if (local) candidates.push(local);
  }
  const src = candidates[candidateIdx] ?? null;
  if (src) {
    return /* @__PURE__ */ jsxRuntimeExports.jsx(
      "img",
      {
        src,
        alt: "",
        width: 20,
        height: 20,
        loading: "lazy",
        decoding: "async",
        referrerPolicy: "no-referrer",
        className: "h-5 w-5 rounded-sm object-contain",
        onError: () => setCandidateIdx((p) => p + 1)
      }
    );
  }
  return /* @__PURE__ */ jsxRuntimeExports.jsx(
    "span",
    {
      "aria-hidden": true,
      className: "flex h-5 w-5 items-center justify-center rounded-sm bg-[rgb(var(--gf-accent-rgb)/0.28)] text-[9px] font-bold text-white select-none",
      children: initialFor(bookmark.title, bookmark.url)
    }
  );
}
function ShortcutTile({
  bookmark,
  index,
  showFavicons,
  openInNewTab,
  editMode,
  onEdit,
  onRemove
}) {
  const { setNodeRef, transform, transition, isDragging } = useSortable({
    id: bookmark.id,
    disabled: !editMode
  });
  const label = bookmark.title.trim().length > 0 ? bookmark.title : displayHostname(bookmark.url);
  return /* @__PURE__ */ jsxRuntimeExports.jsxs(
    "div",
    {
      ref: setNodeRef,
      style: { transform: CSS.Transform.toString(transform), transition },
      className: `gf-shortcut-tile relative flex flex-col items-center gap-0.5${isDragging ? " z-10 opacity-50" : ""}`,
      children: [
        editMode && /* @__PURE__ */ jsxRuntimeExports.jsx(
          "button",
          {
            type: "button",
            "aria-label": `Remove ${label}`,
            className: "absolute -top-1.5 -left-1.5 z-20 flex h-[18px] w-[18px] items-center justify-center rounded-full bg-red-500 text-white shadow-lg border-2 border-[#0e111a] transition-transform hover:scale-110 active:scale-95",
            onClick: (e) => {
              e.preventDefault();
              e.stopPropagation();
              onRemove(bookmark, index);
            },
            children: /* @__PURE__ */ jsxRuntimeExports.jsx(X, { size: 9, strokeWidth: 3.5, "aria-hidden": true })
          }
        ),
        editMode ? /* @__PURE__ */ jsxRuntimeExports.jsx(
          "button",
          {
            type: "button",
            title: `Edit ${label}`,
            "aria-label": `Edit ${label}`,
            className: `flex h-10 w-10 items-center justify-center rounded-[14px] bg-white/[0.08] shadow-sm transition-all ${editMode ? "animate-[shortcut-wiggle_0.8s_ease-in-out_infinite] cursor-pointer hover:bg-white/[0.18]" : ""}`,
            onClick: onEdit,
            children: /* @__PURE__ */ jsxRuntimeExports.jsx(ShortcutIcon, { bookmark, showFavicons })
          }
        ) : /* @__PURE__ */ jsxRuntimeExports.jsx(
          "a",
          {
            href: bookmark.url,
            target: openInNewTab ? "_blank" : void 0,
            rel: openInNewTab ? "noopener noreferrer" : void 0,
            title: label,
            className: "flex h-10 w-10 items-center justify-center rounded-[14px] bg-white/[0.08] shadow-sm transition-transform hover:scale-105 hover:bg-white/[0.18] active:scale-95",
            children: /* @__PURE__ */ jsxRuntimeExports.jsx(ShortcutIcon, { bookmark, showFavicons })
          }
        ),
        /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "gf-truncate w-[56px] text-center text-[10px] font-medium text-white/75 leading-tight select-none", children: label })
      ]
    }
  );
}
function BookmarksWidget({ widgetChrome }) {
  const bookmarks = useStore(bookmarksStore, selectBookmarks);
  const showFavicons = useStore(prefsStore, (state) => state.showFavicons);
  const openInNewTab = useStore(prefsStore, (state) => state.openLinksInNewTab);
  const [editMode, setEditMode] = reactExports.useState(false);
  const [dialog, setDialog] = reactExports.useState({
    open: false,
    bookmark: null
  });
  const prevDialogOpen = reactExports.useRef(false);
  reactExports.useEffect(() => {
    if (prevDialogOpen.current && !dialog.open) ;
    prevDialogOpen.current = dialog.open;
  }, [dialog.open]);
  const sensors = useSensors(
    useSensor(PointerSensor, { activationConstraint: { distance: 8 } }),
    useSensor(KeyboardSensor, { coordinateGetter: sortableKeyboardCoordinates })
  );
  const handleDragEnd = (event) => {
    const { active, over } = event;
    if (!over || active.id === over.id) return;
    const from = bookmarks.findIndex((item) => item.id === active.id);
    const to = bookmarks.findIndex((item) => item.id === over.id);
    if (from < 0 || to < 0) return;
    bookmarksActions.move(from, to);
  };
  const removeWithUndo = (bookmark, index) => {
    const label = bookmark.title.trim().length > 0 ? bookmark.title : displayHostname(bookmark.url);
    bookmarksActions.remove(bookmark.id);
    notify.info(`Removed ${label}.`, {
      actionLabel: "Undo",
      duration: 7e3,
      action: () => {
        bookmarksStore.setState((previous) => {
          if (previous.some((item) => item.id === bookmark.id)) return previous;
          const next = previous.slice();
          next.splice(Math.min(index, next.length), 0, bookmark);
          return next;
        });
      }
    });
  };
  return /* @__PURE__ */ jsxRuntimeExports.jsxs(
    WidgetFrame,
    {
      id: "bookmarks",
      title: "Shortcuts",
      icon: Link2,
      widgetChrome,
      actions: /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex items-center gap-0.5", children: [
        /* @__PURE__ */ jsxRuntimeExports.jsx(
          "button",
          {
            type: "button",
            className: `gf-icon-btn !h-7 !w-7 transition-colors ${editMode ? "bg-[rgb(var(--gf-accent-rgb)/0.2)] text-accent border border-[rgb(var(--gf-accent-rgb)/0.4)]" : ""}`,
            "aria-label": editMode ? "Done editing" : "Edit shortcuts",
            title: editMode ? "Done" : "Edit",
            onClick: () => setEditMode((v) => !v),
            children: editMode ? /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "text-[10px] font-semibold leading-none", children: "Done" }) : /* @__PURE__ */ jsxRuntimeExports.jsx(Pencil, { size: 12, "aria-hidden": true })
          }
        ),
        /* @__PURE__ */ jsxRuntimeExports.jsx(
          "button",
          {
            type: "button",
            className: "gf-icon-btn !h-7 !w-7",
            "aria-label": "Add shortcut",
            title: "Add shortcut",
            onClick: () => setDialog({ open: true, bookmark: null }),
            children: /* @__PURE__ */ jsxRuntimeExports.jsx(Plus, { size: 13, "aria-hidden": true })
          }
        )
      ] }),
      children: [
        bookmarks.length === 0 ? /* @__PURE__ */ jsxRuntimeExports.jsx(
          WidgetEmptyState,
          {
            icon: Link2,
            message: "No shortcuts yet",
            hint: "Tap + to add sites you visit often.",
            action: /* @__PURE__ */ jsxRuntimeExports.jsxs(
              "button",
              {
                type: "button",
                className: "gf-btn gf-btn--primary",
                onClick: () => setDialog({ open: true, bookmark: null }),
                children: [
                  /* @__PURE__ */ jsxRuntimeExports.jsx(Plus, { size: 13, "aria-hidden": true }),
                  "Add shortcut"
                ]
              }
            )
          }
        ) : /* @__PURE__ */ jsxRuntimeExports.jsx(
          DndContext,
          {
            sensors,
            collisionDetection: closestCenter,
            modifiers: [restrictToParentElement],
            onDragEnd: handleDragEnd,
            accessibility: {
              announcements: {
                onDragStart: ({ active }) => `Picked up ${bookmarks.find((b) => b.id === active.id)?.title ?? "shortcut"}.`,
                onDragOver: ({ over }) => over ? `Position ${bookmarks.findIndex((b) => b.id === over.id) + 1}.` : "",
                onDragEnd: ({ over }) => over ? "Moved." : "Cancelled.",
                onDragCancel: () => "Cancelled."
              }
            },
            children: /* @__PURE__ */ jsxRuntimeExports.jsx(SortableContext, { items: bookmarks.map((b) => b.id), strategy: rectSortingStrategy, children: /* @__PURE__ */ jsxRuntimeExports.jsx("ul", { className: "gf-shortcuts-grid", children: bookmarks.map((bookmark, index) => /* @__PURE__ */ jsxRuntimeExports.jsx("li", { className: "gf-shortcut-li", children: /* @__PURE__ */ jsxRuntimeExports.jsx(
              ShortcutTile,
              {
                bookmark,
                index,
                showFavicons,
                openInNewTab,
                editMode,
                onEdit: () => setDialog({ open: true, bookmark }),
                onRemove: removeWithUndo
              }
            ) }, bookmark.id)) }) })
          }
        ),
        /* @__PURE__ */ jsxRuntimeExports.jsx(
          ShortcutDialog,
          {
            open: dialog.open,
            bookmark: dialog.bookmark,
            onClose: () => setDialog({ open: false, bookmark: null })
          }
        )
      ]
    }
  );
}
export {
  BookmarksWidget
};
