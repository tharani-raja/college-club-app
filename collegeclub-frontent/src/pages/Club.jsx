import { useEffect, useState } from "react";
import api from "../api/axios";
import { useAuth } from "../context/AuthContext";
import ClubForm from "../components/ClubForm";

function Clubs() {
    const { isAdmin } = useAuth();
    const [clubs, setClubs] = useState([]);
    const [editing, setEditing] = useState(null);
    const [error, setError] = useState("");
    const [loading, setLoading] = useState(true);

    const loadClubs = async () => {
    try {
        const { data } = await api.get("/clubs");
        setClubs(data);
        setError("");
    } catch {
        setError("Could not load clubs");
    } finally {
        setLoading(false);
    }
    };

    useEffect(() => {
    loadClubs();
    }, []);

    const handleSave = async (club) => {
    try {
        if (editing) {
        await api.put(`/clubs/${editing.id}`, club);
        } else {
        await api.post("/clubs", club);
        }

        setEditing(null);
        await loadClubs();
        return true;
    } catch (err) {
        setError(
        err.response?.status === 403
            ? "Only admins can do this"
            : "Save failed"
        );
        return false;
    }
    };

    const handleDelete = async (id) => {
    if (!window.confirm("Delete this club?")) return;

    try {
        await api.delete(`/clubs/${id}`);
        await loadClubs();
    } catch (err) {
        setError(
        err.response?.status === 403
            ? "Only admins can do this"
            : "Delete failed"
        );
    }
    };

    return (
    <div>
        <h2>Clubs</h2>

        {error && <p className="error">{error}</p>}

        {isAdmin && (
        <ClubForm
            key={editing?.id ?? "new"}
            initial={editing}
            onSave={handleSave}
            onCancel={() => setEditing(null)}
        />
        )}

        {loading ? (
        <p>Loading...</p>
        ) : clubs.length === 0 ? (
        <p>No clubs yet.</p>
        ) : (
        <table>
            <thead>
            <tr>
                <th>ID</th>
                <th>Coordinator</th>
                <th>Contact</th>
                <th>Email</th>
                <th>Category</th>
                {isAdmin && <th>Actions</th>}
            </tr>
            </thead>

            <tbody>
            {clubs.map((club) => (
                <tr key={club.id}>
                <td>{club.id}</td>
                <td>{club.coordinator}</td>
                <td>{club.contact}</td>
                <td>{club.email}</td>
                <td>{club.category}</td>

                {isAdmin && (
                    <td className="row">
                    <button className="secondary" onClick={() => setEditing(club)}>Edit</button>

                    <button className="danger" onClick={() => handleDelete(club.id)}>Delete</button></td>
                )}
                </tr>
            ))}
            </tbody>
        </table>
        )}
    </div>
    );
}

export default Clubs;
