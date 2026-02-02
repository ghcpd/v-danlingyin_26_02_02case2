const state = {
  categories: [
    { id: "cat-writing", name: "Writing" },
    { id: "cat-research", name: "Research" },
    { id: "cat-life", name: "Life Ops" },
  ],
  tags: [
    { id: "tag-ideas", name: "Ideas" },
    { id: "tag-todo", name: "To-Do" },
    { id: "tag-refs", name: "References" },
    { id: "tag-design", name: "Design" },
    { id: "tag-code", name: "Code" },
  ],
  notes: [
    {
      id: "note-1",
      title: "Personal KB Architecture",
      content:
        "# Structure\n- Notes by category\n- Tag filters stack\n- Search uses text match on title + body.",
      categoryId: "cat-research",
      tagIds: ["tag-ideas", "tag-code"],
      createdAt: new Date().toISOString(),
      updatedAt: new Date().toISOString(),
    },
    {
      id: "note-2",
      title: "Daily Writing Routine",
      content:
        "Morning sprint (25m)\nOutline before drafting\nTag with TODO when unfinished.",
      categoryId: "cat-writing",
      tagIds: ["tag-todo"],
      createdAt: new Date().toISOString(),
      updatedAt: new Date().toISOString(),
    },
  ],
  ui: {
    selectedNoteId: "note-1",
    selectedCategoryId: null,
    selectedTagIds: new Set(),
    searchTerm: "",
  },
};

const $ = (id) => document.getElementById(id);

const categoryList = $("categoryList");
const tagList = $("tagList");
const notesList = $("notesList");
const tagCheckboxes = $("tagCheckboxes");
const noteForm = $("noteForm");
const titleInput = $("titleInput");
const categorySelect = $("categorySelect");
const contentInput = $("contentInput");
const timestampInfo = $("timestampInfo");
const deleteBtn = $("deleteBtn");
const searchInput = $("searchInput");
const newNoteBtn = $("newNoteBtn");

function formatDate(iso) {
  return new Date(iso).toLocaleString();
}

function renderCategories() {
  categoryList.innerHTML = "";
  const allPill = document.createElement("div");
  allPill.className = `pill ${state.ui.selectedCategoryId === null ? "active" : ""}`;
  allPill.textContent = "All";
  allPill.onclick = () => {
    state.ui.selectedCategoryId = null;
    renderNotes();
    renderCategories();
  };
  categoryList.appendChild(allPill);

  state.categories.forEach((cat) => {
    const pill = document.createElement("div");
    pill.className = `pill ${state.ui.selectedCategoryId === cat.id ? "active" : ""}`;
    pill.textContent = cat.name;
    pill.onclick = () => {
      state.ui.selectedCategoryId = cat.id;
      renderNotes();
      renderCategories();
    };
    categoryList.appendChild(pill);
  });
}

function renderTags() {
  tagList.innerHTML = "";
  state.tags.forEach((tag) => {
    const pill = document.createElement("div");
    const isActive = state.ui.selectedTagIds.has(tag.id);
    pill.className = `pill ${isActive ? "active" : ""}`;
    pill.textContent = tag.name;
    pill.onclick = () => {
      if (isActive) {
        state.ui.selectedTagIds.delete(tag.id);
      } else {
        state.ui.selectedTagIds.add(tag.id);
      }
      renderNotes();
      renderTags();
    };
    tagList.appendChild(pill);
  });
}

function renderNotes() {
  notesList.innerHTML = "";
  const filtered = getFilteredNotes();
  filtered.forEach((note) => {
    const card = document.createElement("div");
    card.className = `note-card ${state.ui.selectedNoteId === note.id ? "active" : ""}`;
    card.onclick = () => {
      state.ui.selectedNoteId = note.id;
      renderNotes();
      renderEditor();
    };
    const title = document.createElement("div");
    title.className = "note-title";
    title.textContent = note.title || "Untitled";

    const meta = document.createElement("div");
    meta.className = "note-meta";
    meta.textContent = `${formatDate(note.updatedAt)}`;

    const tagsRow = document.createElement("div");
    tagsRow.className = "pill-group";
    note.tagIds.forEach((tagId) => {
      const tag = state.tags.find((t) => t.id === tagId);
      if (tag) {
        const chip = document.createElement("span");
        chip.className = "tag-chip";
        chip.textContent = tag.name;
        tagsRow.appendChild(chip);
      }
    });

    card.appendChild(title);
    card.appendChild(meta);
    card.appendChild(tagsRow);
    notesList.appendChild(card);
  });
}

function renderCategorySelect() {
  categorySelect.innerHTML = "";
  state.categories.forEach((cat) => {
    const opt = document.createElement("option");
    opt.value = cat.id;
    opt.textContent = cat.name;
    categorySelect.appendChild(opt);
  });
}

function renderTagCheckboxes() {
  tagCheckboxes.innerHTML = "";
  state.tags.forEach((tag) => {
    const wrapper = document.createElement("label");
    wrapper.className = "checkbox-item";
    const box = document.createElement("input");
    box.type = "checkbox";
    box.value = tag.id;
    wrapper.appendChild(box);
    const text = document.createTextNode(tag.name);
    wrapper.appendChild(text);
    tagCheckboxes.appendChild(wrapper);
  });
}

function renderEditor() {
  const note = state.notes.find((n) => n.id === state.ui.selectedNoteId);
  if (!note) {
    noteForm.reset();
    timestampInfo.textContent = "";
    deleteBtn.disabled = true;
    return;
  }
  titleInput.value = note.title;
  contentInput.value = note.content;
  categorySelect.value = note.categoryId;
  Array.from(tagCheckboxes.querySelectorAll("input[type='checkbox']")).forEach((box) => {
    box.checked = note.tagIds.includes(box.value);
  });
  timestampInfo.textContent = `Created ${formatDate(note.createdAt)} · Updated ${formatDate(note.updatedAt)}`;
  deleteBtn.disabled = false;
}

function getFilteredNotes() {
  const term = state.ui.searchTerm.toLowerCase();
  const selectedTags = state.ui.selectedTagIds;
  return state.notes.filter((note) => {
    if (state.ui.selectedCategoryId && note.categoryId !== state.ui.selectedCategoryId) {
      return false;
    }
    if (selectedTags.size && !Array.from(selectedTags).every((tagId) => note.tagIds.includes(tagId))) {
      return false;
    }
    if (term) {
      const text = `${note.title} ${note.content}`.toLowerCase();
      if (!text.includes(term)) return false;
    }
    return true;
  });
}

function saveNote(event) {
  event.preventDefault();
  const formData = new FormData(noteForm);
  const title = formData.get("title").trim();
  const content = formData.get("content").trim();
  const categoryId = formData.get("category");
  const tagIds = Array.from(tagCheckboxes.querySelectorAll("input[type='checkbox']:checked")).map((el) => el.value);

  if (!state.ui.selectedNoteId) {
    const newNote = {
      id: crypto.randomUUID(),
      title: title || "Untitled",
      content,
      categoryId,
      tagIds,
      createdAt: new Date().toISOString(),
      updatedAt: new Date().toISOString(),
    };
    state.notes.unshift(newNote);
    state.ui.selectedNoteId = newNote.id;
  } else {
    const idx = state.notes.findIndex((n) => n.id === state.ui.selectedNoteId);
    if (idx >= 0) {
      const existing = state.notes[idx];
      state.notes[idx] = {
        ...existing,
        title: title || "Untitled",
        content,
        categoryId,
        tagIds,
        updatedAt: new Date().toISOString(),
      };
    }
  }
  renderNotes();
  renderEditor();
}

function deleteNote() {
  if (!state.ui.selectedNoteId) return;
  state.notes = state.notes.filter((n) => n.id !== state.ui.selectedNoteId);
  state.ui.selectedNoteId = state.notes[0]?.id || null;
  renderNotes();
  renderEditor();
}

function startNewNote() {
  state.ui.selectedNoteId = null;
  noteForm.reset();
  timestampInfo.textContent = "";
  deleteBtn.disabled = true;
}

function wireEvents() {
  noteForm.addEventListener("submit", saveNote);
  deleteBtn.addEventListener("click", deleteNote);
  newNoteBtn.addEventListener("click", startNewNote);
  searchInput.addEventListener("input", (e) => {
    state.ui.searchTerm = e.target.value;
    renderNotes();
  });
}

function init() {
  renderCategories();
  renderTags();
  renderCategorySelect();
  renderTagCheckboxes();
  renderNotes();
  renderEditor();
  wireEvents();
}

init();
