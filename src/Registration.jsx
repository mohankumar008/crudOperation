import { useState } from "react";
import { DEPARTMENTS, getInitials, makeEmployeeId } from "./utils";

const emptyForm = {
  fname: "",
  lname: "",
  email: "",
  phone: "",
  department: "",
  designation: "",
  joiningDate: "",
};

const Registration = ({ savedData, setSavedData }) => {
  const [formData, setFormData] = useState(emptyForm);
  const [errors, setErrors] = useState({});
  const [justSaved, setJustSaved] = useState(false);

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData({ ...formData, [name]: value });
    if (errors[name]) setErrors({ ...errors, [name]: null });
    if (justSaved) setJustSaved(false);
  };

  const validate = () => {
    const next = {};
    if (!formData.fname.trim()) next.fname = "First name is required";
    if (!formData.lname.trim()) next.lname = "Last name is required";
    if (!formData.email.trim()) {
      next.email = "Email is required";
    } else if (!/^\S+@\S+\.\S+$/.test(formData.email)) {
      next.email = "Enter a valid email address";
    }
    if (!formData.phone.trim()) next.phone = "Phone number is required";
    if (!formData.department) next.department = "Select a department";
    setErrors(next);
    return Object.keys(next).length === 0;
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!validate()) return;

    setSavedData([
      ...savedData,
      { ...formData, id: makeEmployeeId(savedData.length) },
    ]);
    setFormData(emptyForm);
    setJustSaved(true);
    setTimeout(() => setJustSaved(false), 2500);
  };

  const initials = getInitials(formData.fname, formData.lname);
  const fullName = `${formData.fname} ${formData.lname}`.trim();

  return (
    <div className="registration">
      <div className="registration-head">
        <span className="eyebrow">People Operations</span>
        <h1>Register an employee</h1>
        <p>
          Add a new person to the firm-wide directory. Fields marked required
          must be completed before the record can be saved.
        </p>
      </div>

      <div className="registration-grid">
        <form className="form-panel" onSubmit={handleSubmit} noValidate>
          <div className="field-row">
            <div className={`field${errors.fname ? " error" : ""}`}>
              <label htmlFor="fname">First name</label>
              <input
                id="fname"
                type="text"
                name="fname"
                onChange={handleChange}
                value={formData.fname}
                placeholder="Elena"
              />
              {errors.fname && (
                <span className="field-error">{errors.fname}</span>
              )}
            </div>
            <div className={`field${errors.lname ? " error" : ""}`}>
              <label htmlFor="lname">Last name</label>
              <input
                id="lname"
                type="text"
                name="lname"
                onChange={handleChange}
                value={formData.lname}
                placeholder="Marsh"
              />
              {errors.lname && (
                <span className="field-error">{errors.lname}</span>
              )}
            </div>
          </div>

          <div className="field-row">
            <div className={`field${errors.email ? " error" : ""}`}>
              <label htmlFor="email">Email</label>
              <input
                id="email"
                type="email"
                name="email"
                onChange={handleChange}
                value={formData.email}
                placeholder="elena.marsh@WolfCoretech.com"
              />
              {errors.email && (
                <span className="field-error">{errors.email}</span>
              )}
            </div>
            <div className={`field${errors.phone ? " error" : ""}`}>
              <label htmlFor="phone">Phone</label>
              <input
                id="phone"
                type="tel"
                name="phone"
                onChange={handleChange}
                value={formData.phone}
                placeholder="+1 (617) 555-0100"
              />
              {errors.phone && (
                <span className="field-error">{errors.phone}</span>
              )}
            </div>
          </div>

          <div className="field-row">
            <div className={`field${errors.department ? " error" : ""}`}>
              <label htmlFor="department">Department</label>
              <select
                id="department"
                name="department"
                onChange={handleChange}
                value={formData.department}
              >
                <option value="">Select department</option>
                {DEPARTMENTS.map((d) => (
                  <option key={d} value={d}>
                    {d}
                  </option>
                ))}
              </select>
              {errors.department && (
                <span className="field-error">{errors.department}</span>
              )}
            </div>
            <div className="field">
              <label htmlFor="designation">Job title</label>
              <input
                id="designation"
                type="text"
                name="designation"
                onChange={handleChange}
                value={formData.designation}
                placeholder="Senior Associate"
              />
            </div>
          </div>

          <div className="field-row">
            <div className="field">
              <label htmlFor="joiningDate">Joining date</label>
              <input
                id="joiningDate"
                type="date"
                name="joiningDate"
                onChange={handleChange}
                value={formData.joiningDate}
              />
            </div>
            <div />
          </div>

          <div className="form-footer">
            <button type="submit" className="btn-primary">
              Save employee
            </button>
            {justSaved && (
              <span className="form-status">
                ✓ Record saved to the directory
              </span>
            )}
          </div>
        </form>

        <div className="badge-wrap">
          <span className="eyebrow">Live preview</span>
          <div className="id-badge">
            <div className="id-badge-top">
              <div>
                <div className="id-badge-org">WolfCore.Tech</div>
                <div className="id-badge-org-sub">Employee Identification</div>
              </div>
              <div className="id-badge-id">
                {makeEmployeeId(savedData.length)}
              </div>
            </div>
            <div className="id-badge-body">
              <div className="id-badge-photo">{initials}</div>
              <div>
                <div className="id-badge-name">
                  {fullName || "New Employee"}
                </div>
                <div className="id-badge-role">
                  {formData.designation ||
                    formData.department ||
                    "Department pending"}
                </div>
              </div>
            </div>
            <div className="id-badge-meta">
              <div className="id-badge-meta-row">
                <span>Department</span>
                <span>{formData.department || "—"}</span>
              </div>
              <div className="id-badge-meta-row">
                <span>Email</span>
                <span>{formData.email || "—"}</span>
              </div>
              <div className="id-badge-meta-row">
                <span>Phone</span>
                <span>{formData.phone || "—"}</span>
              </div>
            </div>
            <div className="id-badge-barcode" />
          </div>
        </div>
      </div>
    </div>
  );
};

export default Registration;
