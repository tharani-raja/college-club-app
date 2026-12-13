import { useState } from "react";

const emptyForm = { coordinator: "", contact: "", email: "" ,category:""};

function ClubForm({ initial, onSave, onCancel }) {
    const [form, setForm] = useState(
    initial
        ? { coordinator: initial.coordinator, contact: initial.contact,email: initial.email, category: initial.category }
        : emptyForm
    );
 
    const handleChange = (e) =>
    setForm({ ...form, [e.target.name]: e.target.value });

    const handleSubmit = async (e) => {
    e.preventDefault();
    const ok = await onSave(form);
    if (ok && !initial) setForm(emptyForm); // clear after adding
    };

    return (
    <form className="card club-form" onSubmit={handleSubmit}>
        <h3>{initial ? `Edit club #${initial.id}` : "Add club"}</h3>
        <input name="coordinator" placeholder="Coordinator" value={form.coordinator} onChange={handleChange} required />
        <input name="contact" placeholder="Contact" value={form.contact} onChange={handleChange} required />
        <input name="email" type="email" placeholder="Email" value={form.email} onChange={handleChange} required />
        <input name="category" placeholder="Category" value={form.category} onChange={handleChange} required />
        <div className="row">
        <button type="submit">{initial ? "Update" : "Add"}</button>
        {initial && (
            <button type="button" className="secondary" onClick={onCancel}>Cancel</button>
        )}
        </div>
    </form>
    );
}

export default ClubForm