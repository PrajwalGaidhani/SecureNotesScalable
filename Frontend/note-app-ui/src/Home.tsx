// import { useState, useEffect } from "react";

// interface Note {
//   id: string;
//   content: string;
// }

// interface HomeProps {
//   token: string;
//   onLogout: () => void;
// }

// const API_BASE = "http://localhost:8082/api/notes";

// export default function Home({ token, onLogout }: HomeProps) {
//   const [notes, setNotes] = useState<Note[]>([]);
//   const [newContent, setNewContent] = useState("");
//   const [editId, setEditId] = useState<string | null>(null);
//   const [editContent, setEditContent] = useState("");

//   // Helper for headers - CRITICAL: cleans the token
//   const getHeaders = () => ({
//     "Content-Type": "application/json",
//     "Authorization": `Bearer ${token.trim().replace(/\s/g, "")}`
//   });

//   // 1. READ
//   const fetchNotes = async () => {
//     try {
//       const res = await fetch(API_BASE, { headers: getHeaders() });
//       if (res.status === 401) onLogout();
//       const data = await res.json();
//       setNotes(data);
//     } catch (err) {
//       console.error("Fetch error:", err);
//     }
//   };

//   useEffect(() => { fetchNotes(); }, []);

//   // 2. CREATE
//   const handleCreate = async () => {
//     try {
//       const res = await fetch(API_BASE, {
//         method: "POST",
//         headers: getHeaders(),
//         body: JSON.stringify({ content: newContent }) 
//       });
//       if (res.ok) {
//         const created = await res.json();
//         setNotes([created, ...notes]);
//         setNewContent("");
//       }
//     } catch (err) {
//       console.error("Create error:", err);
//     }
//   };

//   // 3. UPDATE
//   const handleUpdate = async (id: string) => {
//     try {
//       const res = await fetch(`${API_BASE}/${id}`, {
//         method: "PUT",
//         headers: getHeaders(),
//         body: JSON.stringify({ content: editContent })
//       });
//       if (res.ok) {
//         const updated = await res.json();
//         setNotes(notes.map(n => n.id === id ? updated : n));
//         setEditId(null);
//       }
//     } catch (err) {
//       console.error("Update error:", err);
//     }
//   };

//   // 4. DELETE
//   const handleDelete = async (id: string) => {
//     try {
//       const res = await fetch(`${API_BASE}/${id}`, {
//         method: "DELETE",
//         headers: getHeaders()
//       });
//       if (res.ok) setNotes(notes.filter(n => n.id !== id));
//     } catch (err) {
//       console.error("Delete error:", err);
//     }
//   };

//   return (
//     <div style={{ padding: "20px" }}>
//       <h1>Leafnotes Testing</h1>
//       <button onClick={onLogout}>Sign Out</button>
//       <hr />

//       {/* Create Section */}
//       <div>
//         <input 
//           value={newContent} 
//           onChange={(e) => setNewContent(e.target.value)} 
//           placeholder="New note content"
//         />
//         <button onClick={handleCreate}>Add Note</button>
//       </div>

//       <hr />

//       {/* List Section */}
//       <ul>
//         {notes.map((note) => (
//           <li key={note.id} style={{ marginBottom: "10px" }}>
//             {editId === note.id ? (
//               <>
//                 <input 
//                   value={editContent} 
//                   onChange={(e) => setEditContent(e.target.value)} 
//                 />
//                 <button onClick={() => handleUpdate(note.id)}>Save</button>
//                 <button onClick={() => setEditId(null)}>Cancel</button>
//               </>
//             ) : (
//               <>
//                 <span>{note.content}</span>
//                 <button onClick={() => { setEditId(note.id); setEditContent(note.content); }}>Edit</button>
//                 <button onClick={() => handleDelete(note.id)}>Delete</button>
//               </>
//             )}
//           </li>
//         ))}
//       </ul>
//     </div>
//   );
// }

import { useState, useEffect, useRef } from "react";

// ── Types ──────────────────────────────────────────────
interface Note {
  id: string;
  content: string;
  createdAt?: string;
  updatedAt?: string;
}

interface HomeProps {
  token: string;
  onLogout: () => void;
}

const API_BASE = "http://localhost:8082/api/notes";

function authHeaders(token: string) {
  return {
    "Content-Type": "application/json",
    Authorization: `Bearer ${token}`,
  };
}

// ── Styles ─────────────────────────────────────────────
const styles = `
  @import url('https://fonts.googleapis.com/css2?family=Playfair+Display:ital,wght@0,400;0,600;1,400&family=Lato:wght@300;400;700&display=swap');

  *, *::before, *::after { box-sizing: border-box; margin: 0; padding: 0; }

  .home-root {
    min-height: 100vh;
    background: #f5ede0;
    font-family: 'Lato', sans-serif;
    color: #3b2f24;
  }

  /* ── Navbar ── */
  .navbar {
    background: #3b2f24;
    padding: 0 32px;
    height: 60px;
    display: flex;
    align-items: center;
    justify-content: space-between;
    position: sticky;
    top: 0;
    z-index: 100;
    box-shadow: 0 2px 12px rgba(59,47,36,0.3);
  }

  .navbar-brand {
    display: flex;
    align-items: center;
    gap: 10px;
  }

  .navbar-icon {
    width: 32px;
    height: 32px;
    background: linear-gradient(135deg, #c58e5a, #e8b07a);
    border-radius: 8px;
    display: flex;
    align-items: center;
    justify-content: center;
  }

  .navbar-icon svg { width: 18px; height: 18px; fill: #3b2f24; }

  .navbar-title {
    font-family: 'Playfair Display', serif;
    font-size: 20px;
    color: #f5ede0;
    font-weight: 600;
  }

  .navbar-right {
    display: flex;
    align-items: center;
    gap: 16px;
  }

  .note-count {
    font-size: 13px;
    color: rgba(245,237,224,0.5);
    font-weight: 300;
  }

  .btn-logout {
    padding: 7px 16px;
    background: transparent;
    border: 1.5px solid rgba(197,142,90,0.5);
    color: #c58e5a;
    border-radius: 8px;
    font-family: 'Lato', sans-serif;
    font-size: 13px;
    font-weight: 700;
    cursor: pointer;
    transition: all 0.2s;
    letter-spacing: 0.4px;
  }

  .btn-logout:hover {
    background: rgba(197,142,90,0.1);
    border-color: #c58e5a;
  }

  /* ── Main layout ── */
  .home-body {
    display: flex;
    gap: 0;
    max-width: 1200px;
    margin: 0 auto;
    padding: 32px 24px;
    gap: 28px;
  }

  /* ── Compose panel ── */
  .compose-panel {
    width: 340px;
    flex-shrink: 0;
  }

  .compose-card {
    background: #fff9f2;
    border: 1.5px solid #ddd0bc;
    border-radius: 16px;
    padding: 24px;
    position: sticky;
    top: 88px;
  }

  .compose-card h3 {
    font-family: 'Playfair Display', serif;
    font-size: 18px;
    color: #3b2f24;
    font-weight: 600;
    margin-bottom: 4px;
  }

  .compose-card p {
    font-size: 13px;
    color: #9e7d60;
    margin-bottom: 16px;
    font-weight: 300;
  }

  .compose-textarea {
    width: 100%;
    min-height: 160px;
    padding: 14px;
    background: #f5ede0;
    border: 1.5px solid #ddd0bc;
    border-radius: 10px;
    font-family: 'Lato', sans-serif;
    font-size: 14px;
    color: #3b2f24;
    resize: vertical;
    outline: none;
    line-height: 1.6;
    transition: border-color 0.2s, box-shadow 0.2s;
  }

  .compose-textarea::placeholder { color: #c4ac95; }

  .compose-textarea:focus {
    border-color: #c58e5a;
    box-shadow: 0 0 0 3px rgba(197,142,90,0.12);
    background: #fffaf5;
  }

  .compose-footer {
    display: flex;
    justify-content: space-between;
    align-items: center;
    margin-top: 12px;
  }

  .char-count {
    font-size: 12px;
    color: #c4ac95;
  }

  .btn-add {
    padding: 10px 22px;
    background: linear-gradient(135deg, #3b2f24, #5c4033);
    color: #f5ede0;
    border: none;
    border-radius: 9px;
    font-family: 'Lato', sans-serif;
    font-size: 14px;
    font-weight: 700;
    cursor: pointer;
    transition: transform 0.15s, box-shadow 0.15s;
    box-shadow: 0 3px 12px rgba(59,47,36,0.25);
    display: flex;
    align-items: center;
    gap: 6px;
  }

  .btn-add:hover:not(:disabled) {
    transform: translateY(-1px);
    box-shadow: 0 5px 16px rgba(59,47,36,0.35);
  }

  .btn-add:disabled { opacity: 0.6; cursor: not-allowed; }

  /* ── Notes grid ── */
  .notes-panel {
    flex: 1;
    min-width: 0;
  }

  .notes-header {
    display: flex;
    align-items: center;
    justify-content: space-between;
    margin-bottom: 20px;
  }

  .notes-header h2 {
    font-family: 'Playfair Display', serif;
    font-size: 24px;
    color: #3b2f24;
    font-weight: 400;
  }

  .notes-header h2 em {
    color: #c58e5a;
    font-style: italic;
  }

  .btn-refresh {
    padding: 7px 14px;
    background: #ede0ce;
    border: none;
    border-radius: 8px;
    font-family: 'Lato', sans-serif;
    font-size: 13px;
    color: #7a5f48;
    font-weight: 700;
    cursor: pointer;
    transition: background 0.2s;
    display: flex;
    align-items: center;
    gap: 6px;
  }

  .btn-refresh:hover { background: #ddd0bc; }

  /* Loading / Error / Empty */
  .state-box {
    background: #fff9f2;
    border: 1.5px dashed #ddd0bc;
    border-radius: 16px;
    padding: 48px 24px;
    text-align: center;
    color: #9e7d60;
  }

  .state-box p { font-size: 15px; margin-top: 8px; font-weight: 300; }
  .state-box .state-icon { font-size: 36px; }

  .error-banner {
    background: #fff0ed;
    border: 1.5px solid #f0b8aa;
    border-radius: 10px;
    padding: 12px 16px;
    font-size: 13px;
    color: #c0614a;
    margin-bottom: 16px;
    display: flex;
    align-items: center;
    justify-content: space-between;
  }

  .error-banner button {
    background: none;
    border: none;
    color: #c0614a;
    cursor: pointer;
    font-size: 16px;
    line-height: 1;
  }

  /* Notes grid */
  .notes-grid {
    display: grid;
    grid-template-columns: repeat(auto-fill, minmax(260px, 1fr));
    gap: 16px;
  }

  /* Note card */
  .note-card {
    background: #fff9f2;
    border: 1.5px solid #ddd0bc;
    border-radius: 14px;
    padding: 20px;
    display: flex;
    flex-direction: column;
    gap: 14px;
    transition: box-shadow 0.2s, transform 0.2s, border-color 0.2s;
    animation: cardIn 0.3s ease forwards;
    position: relative;
    overflow: hidden;
  }

  .note-card::before {
    content: '';
    position: absolute;
    top: 0; left: 0; right: 0;
    height: 3px;
    background: linear-gradient(90deg, #c58e5a, #e8b07a);
    opacity: 0;
    transition: opacity 0.2s;
  }

  .note-card:hover {
    box-shadow: 0 6px 24px rgba(59,47,36,0.12);
    transform: translateY(-2px);
    border-color: #c58e5a;
  }

  .note-card:hover::before { opacity: 1; }

  @keyframes cardIn {
    from { opacity: 0; transform: translateY(10px); }
    to   { opacity: 1; transform: translateY(0); }
  }

  /* View mode */
  .note-content {
    font-size: 14px;
    line-height: 1.65;
    color: #4a3a2d;
    white-space: pre-wrap;
    word-break: break-word;
    flex: 1;
  }

  /* Edit mode */
  .note-edit-textarea {
    width: 100%;
    min-height: 100px;
    padding: 10px;
    background: #f5ede0;
    border: 1.5px solid #c58e5a;
    border-radius: 8px;
    font-family: 'Lato', sans-serif;
    font-size: 14px;
    color: #3b2f24;
    resize: vertical;
    outline: none;
    line-height: 1.6;
  }

  .note-meta {
    font-size: 11px;
    color: #c4ac95;
    font-weight: 400;
  }

  .note-actions {
    display: flex;
    gap: 8px;
    justify-content: flex-end;
  }

  .btn-icon {
    padding: 6px 12px;
    border: 1.5px solid #ddd0bc;
    border-radius: 7px;
    background: transparent;
    font-family: 'Lato', sans-serif;
    font-size: 12px;
    font-weight: 700;
    cursor: pointer;
    transition: all 0.15s;
    color: #7a5f48;
    display: flex;
    align-items: center;
    gap: 4px;
  }

  .btn-icon:hover { background: #ede0ce; border-color: #c58e5a; color: #3b2f24; }
  .btn-icon:disabled { opacity: 0.5; cursor: not-allowed; }

  .btn-icon.danger:hover { background: #fff0ed; border-color: #c0614a; color: #c0614a; }

  .btn-icon.save { border-color: #c58e5a; color: #c58e5a; }
  .btn-icon.save:hover { background: rgba(197,142,90,0.1); }

  @media (max-width: 768px) {
    .home-body { flex-direction: column; padding: 20px 16px; }
    .compose-panel { width: 100%; }
    .compose-card { position: static; }
  }
`;

// ── Helpers ────────────────────────────────────────────
function timeAgo(dateStr?: string) {
  if (!dateStr) return "";
  const diff = Date.now() - new Date(dateStr).getTime();
  const mins = Math.floor(diff / 60000);
  if (mins < 1) return "just now";
  if (mins < 60) return `${mins}m ago`;
  const hrs = Math.floor(mins / 60);
  if (hrs < 24) return `${hrs}h ago`;
  return `${Math.floor(hrs / 24)}d ago`;
}

// ── Home Component ─────────────────────────────────────
export default function Home({ token, onLogout }: HomeProps) {
  const [notes, setNotes] = useState<Note[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  // compose
  const [newContent, setNewContent] = useState("");
  const [adding, setAdding] = useState(false);

  // per-note edit state
  const [editId, setEditId] = useState<string | null>(null);
  const [editContent, setEditContent] = useState("");
  const [savingId, setSavingId] = useState<string | null>(null);
  const [deletingId, setDeletingId] = useState<string | null>(null);

  const textareaRef = useRef<HTMLTextAreaElement>(null);

  // ── Fetch all notes ──
  const fetchNotes = async () => {
    setLoading(true);
    setError("");
    try {
      const res = await fetch(API_BASE, {
        headers: authHeaders(token),
      });
      if (res.status === 401) { onLogout(); return; }
      if (!res.ok) throw new Error(`Failed to fetch notes (${res.status})`);
      const data: Note[] = await res.json();
      setNotes(data);
    } catch (err: any) {
      setError(err.message || "Could not load notes.");
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => { fetchNotes(); }, []);

  // ── Create ──
  const handleCreate = async () => {
    if (!newContent.trim()) return;
    setAdding(true);
    setError("");
    try {
      const res = await fetch(API_BASE, {
        method: "POST",
        headers: authHeaders(token),
        body: newContent,
      });
      if (res.status === 401) { onLogout(); return; }
      if (!res.ok) throw new Error(`Failed to create note (${res.status})`);
      const created: Note = await res.json();
      setNotes((prev) => [created, ...prev]);
      setNewContent("");
    } catch (err: any) {
      setError(err.message || "Could not create note.");
    } finally {
      setAdding(false);
    }
  };

  // ── Update ──
  const handleUpdate = async (id: string) => {
    if (!editContent.trim()) return;
    setSavingId(id);
    setError("");
    try {
      const res = await fetch(`${API_BASE}/${id}`, {
        method: "PUT",
        headers: authHeaders(token),
        body: editContent,
      });
      if (res.status === 401) { onLogout(); return; }
      if (!res.ok) throw new Error(`Failed to update note (${res.status})`);
      const updated: Note = await res.json();
      setNotes((prev) => prev.map((n) => (n.id === id ? updated : n)));
      setEditId(null);
      setEditContent("");
    } catch (err: any) {
      setError(err.message || "Could not update note.");
    } finally {
      setSavingId(null);
    }
  };

  // ── Delete ──
  const handleDelete = async (id: string) => {
    if (!window.confirm("Delete this note?")) return;
    setDeletingId(id);
    setError("");
    try {
      const res = await fetch(`${API_BASE}/${id}`, {
        method: "DELETE",
        headers: authHeaders(token),
      });
      if (res.status === 401) { onLogout(); return; }
      if (!res.ok) throw new Error(`Failed to delete note (${res.status})`);
      setNotes((prev) => prev.filter((n) => n.id !== id));
    } catch (err: any) {
      setError(err.message || "Could not delete note.");
    } finally {
      setDeletingId(null);
    }
  };

  const startEdit = (note: Note) => {
    setEditId(note.id);
    setEditContent(note.content);
  };

  const cancelEdit = () => {
    setEditId(null);
    setEditContent("");
  };

  return (
    <>
      <style>{styles}</style>
      <div className="home-root">

        {/* Navbar */}
        <nav className="navbar">
          <div className="navbar-brand">
            <div className="navbar-icon">
              <svg viewBox="0 0 24 24"><path d="M19 3H5C3.9 3 3 3.9 3 5v14c0 1.1.9 2 2 2h10l6-6V5c0-1.1-.9-2-2-2zm-8 12H7v-2h4v2zm6-4H7V9h10v2z"/></svg>
            </div>
            <span className="navbar-title">Leafnotes</span>
          </div>
          <div className="navbar-right">
            <span className="note-count">{notes.length} note{notes.length !== 1 ? "s" : ""}</span>
            <button className="btn-logout" onClick={onLogout}>Sign out</button>
          </div>
        </nav>

        {/* Body */}
        <div className="home-body">

          {/* Compose panel */}
          <div className="compose-panel">
            <div className="compose-card">
              <h3>New Note</h3>
              <p>Capture your thoughts</p>
              <textarea
                ref={textareaRef}
                className="compose-textarea"
                placeholder="Start writing…"
                value={newContent}
                onChange={(e) => setNewContent(e.target.value)}
                onKeyDown={(e) => {
                  if (e.key === "Enter" && (e.ctrlKey || e.metaKey)) handleCreate();
                }}
              />
              <div className="compose-footer">
                <span className="char-count">{newContent.length} chars · Ctrl+Enter to save</span>
                <button
                  className="btn-add"
                  onClick={handleCreate}
                  disabled={adding || !newContent.trim()}
                >
                  {adding ? "Saving…" : "+ Add Note"}
                </button>
              </div>
            </div>
          </div>

          {/* Notes panel */}
          <div className="notes-panel">
            <div className="notes-header">
              <h2>My <em>Notes</em></h2>
              <button className="btn-refresh" onClick={fetchNotes}>↻ Refresh</button>
            </div>

            {error && (
              <div className="error-banner">
                <span>{error}</span>
                <button onClick={() => setError("")}>✕</button>
              </div>
            )}

            {loading ? (
              <div className="state-box">
                <div className="state-icon">⏳</div>
                <p>Loading your notes…</p>
              </div>
            ) : notes.length === 0 ? (
              <div className="state-box">
                <div className="state-icon">📝</div>
                <p>No notes yet. Write your first one!</p>
              </div>
            ) : (
              <div className="notes-grid">
                {notes.map((note) => (
                  <div className="note-card" key={note.id}>
                    {editId === note.id ? (
                      <textarea
                        className="note-edit-textarea"
                        value={editContent}
                        onChange={(e) => setEditContent(e.target.value)}
                        autoFocus
                      />
                    ) : (
                      <div className="note-content">{note.content}</div>
                    )}

                    {(note.createdAt || note.updatedAt) && (
                      <div className="note-meta">
                        {note.updatedAt
                          ? `Edited ${timeAgo(note.updatedAt)}`
                          : `Created ${timeAgo(note.createdAt)}`}
                      </div>
                    )}

                    <div className="note-actions">
                      {editId === note.id ? (
                        <>
                          <button
                            className="btn-icon save"
                            onClick={() => handleUpdate(note.id)}
                            disabled={savingId === note.id}
                          >
                            {savingId === note.id ? "Saving…" : "✓ Save"}
                          </button>
                          <button className="btn-icon" onClick={cancelEdit}>Cancel</button>
                        </>
                      ) : (
                        <>
                          <button className="btn-icon" onClick={() => startEdit(note)}>✎ Edit</button>
                          <button
                            className="btn-icon danger"
                            onClick={() => handleDelete(note.id)}
                            disabled={deletingId === note.id}
                          >
                            {deletingId === note.id ? "…" : "✕ Delete"}
                          </button>
                        </>
                      )}
                    </div>
                  </div>
                ))}
              </div>
            )}
          </div>

        </div>
      </div>
    </>
  );
}