import { useState, useMemo } from "react";
import { DEPARTMENTS, colorFromString, formatDate, getInitials } from "./utils";

const Database = ({ savedData, setSavedData }) => {
  const [query, setQuery] = useState("");
  const [editingIndex, setEditingIndex] = useState(null);
  const [editForm, setEditForm] = useState(null);
  const [confirmingIndex, setConfirmingIndex] = useState(null);
  const [leavingIndex, setLeavingIndex] = useState(null);

  const filtered = useMemo(() => {
    const q = query.trim().toLowerCase();
    return savedData
      .map((data, index) => ({ data, index }))
      .filter(({ data }) => {
        if (!q) return true;
        return [
          data.fname,
          data.lname,
          data.email,
          data.department,
          data.designation,
        ]
          .filter(Boolean)
          .some((field) => field.toLowerCase().includes(q));
      });
  }, [savedData, query]);

  const startEdit = (index) => {
    setEditingIndex(index);
    setEditForm({ ...savedData[index] });
    setConfirmingIndex(null);
  };

  const cancelEdit = () => {
    setEditingIndex(null);
    setEditForm(null);
  };

  const handleEditChange = (e) => {
    const { name, value } = e.target;
    setEditForm({ ...editForm, [name]: value });
  };

  const saveEdit = (index) => {
    const next = savedData.map((data, i) => (i === index ? editForm : data));
    setSavedData(next);
    setEditingIndex(null);
    setEditForm(null);
  };

  const requestDelete = (index) => {
    setConfirmingIndex(index);
  };

  const cancelDelete = () => setConfirmingIndex(null);

  const confirmDelete = (index) => {
    setLeavingIndex(index);
    setTimeout(() => {
      const next = [...savedData];
      next.splice(index, 1);
      setSavedData(next);
      setLeavingIndex(null);
      setConfirmingIndex(null);
    }, 300);
  };

  return (
    <div className="database">
      <div className="database-head">
        <div>
          <span className="eyebrow">Firm-wide roster</span>
          <h1>Employee database</h1>
          <p>Search, update, or remove a record. Changes save immediately.</p>
        </div>
        <div className="database-count">
          <b>{savedData.length}</b> record{savedData.length === 1 ? "" : "s"} on
          file
        </div>
      </div>

      <div className="search-bar">
        <span className="search-icon">⌕</span>
        <input
          type="text"
          placeholder="Search by name, email, or department…"
          value={query}
          onChange={(e) => setQuery(e.target.value)}
        />
      </div>

      {savedData.length === 0 ? (
        <div className="empty-state">
          <h3>No employees yet</h3>
          <p>Records registered on the Registration page will appear here.</p>
        </div>
      ) : filtered.length === 0 ? (
        <div className="empty-state">
          <h3>No matches</h3>
          <p>Nothing in the directory matches "{query}".</p>
        </div>
      ) : (
        <div className="employee-grid">
          {filtered.map(({ data, index }, i) => {
            const isEditing = editingIndex === index;
            const isConfirming = confirmingIndex === index;
            const isLeaving = leavingIndex === index;
            const initials = getInitials(data.fname, data.lname);
            const avatarColor = colorFromString(data.fname + data.lname);

            return (
              <div
                key={data.id || index}
                className={`employee-card${isLeaving ? " leaving" : ""}`}
                style={{ "--i": i }}
              >
                {isEditing ? (
                  <div className="employee-edit-form">
                    <input
                      name="fname"
                      value={editForm.fname}
                      onChange={handleEditChange}
                      placeholder="First name"
                    />
                    <input
                      name="lname"
                      value={editForm.lname}
                      onChange={handleEditChange}
                      placeholder="Last name"
                    />
                    <input
                      name="email"
                      value={editForm.email}
                      onChange={handleEditChange}
                      placeholder="Email"
                    />
                    <input
                      name="phone"
                      value={editForm.phone}
                      onChange={handleEditChange}
                      placeholder="Phone"
                    />
                    <select
                      name="department"
                      value={editForm.department}
                      onChange={handleEditChange}
                    >
                      <option value="">Select department</option>
                      {DEPARTMENTS.map((d) => (
                        <option key={d} value={d}>
                          {d}
                        </option>
                      ))}
                    </select>
                    <input
                      name="designation"
                      value={editForm.designation || ""}
                      onChange={handleEditChange}
                      placeholder="Job title"
                    />
                    <input
                      type="date"
                      name="joiningDate"
                      value={editForm.joiningDate || ""}
                      onChange={handleEditChange}
                    />
                    <div className="employee-card-actions">
                      <button
                        className="btn-small edit"
                        onClick={() => saveEdit(index)}
                      >
                        Save
                      </button>
                      <button className="btn-small" onClick={cancelEdit}>
                        Cancel
                      </button>
                    </div>
                  </div>
                ) : (
                  <>
                    <div className="employee-card-top">
                      <div
                        className="employee-avatar"
                        style={{ background: avatarColor }}
                      >
                        {initials}
                      </div>
                      <div>
                        <div className="employee-name">
                          {data.fname} {data.lname}
                        </div>
                        <div className="employee-role">
                          {data.designation || data.department || "Unassigned"}
                        </div>
                      </div>
                    </div>
                    <div className="employee-card-details">
                      <div className="employee-detail-row">
                        <span>Email</span>
                        <span>{data.email}</span>
                      </div>
                      <div className="employee-detail-row">
                        <span>Phone</span>
                        <span>{data.phone}</span>
                      </div>
                      <div className="employee-detail-row">
                        <span>Dept.</span>
                        <span>{data.department || "—"}</span>
                      </div>
                      <div className="employee-detail-row">
                        <span>Joined</span>
                        <span>{formatDate(data.joiningDate)}</span>
                      </div>
                    </div>
                    <div className="employee-card-actions">
                      {isConfirming ? (
                        <>
                          <button
                            className="btn-small confirm"
                            onClick={() => confirmDelete(index)}
                          >
                            Confirm delete
                          </button>
                          <button className="btn-small" onClick={cancelDelete}>
                            Cancel
                          </button>
                        </>
                      ) : (
                        <>
                          <button
                            className="btn-small edit"
                            onClick={() => startEdit(index)}
                          >
                            Edit
                          </button>
                          <button
                            className="btn-small delete"
                            onClick={() => requestDelete(index)}
                          >
                            Delete
                          </button>
                        </>
                      )}
                    </div>
                  </>
                )}
              </div>
            );
          })}
        </div>
      )}
    </div>
  );
};

export default Database;
