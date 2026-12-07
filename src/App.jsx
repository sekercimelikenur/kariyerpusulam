import { useState, useEffect } from "react";
import "./App.css";

function App() {
  const [activePage, setActivePage] = useState("dashboard");

  const [applications, setApplications] = useState(() => {
  const savedApplications = localStorage.getItem("applications");

  if (savedApplications) {
    return JSON.parse(savedApplications);
  }

  return [
    {
      id: 1,
      company: "ABC Teknoloji",
      position: "Yazılım Geliştirme Stajyeri",
      status: "Değerlendiriliyor",
      date: "06.12.2026",
    },
    {
      id: 2,
      company: "XYZ Yazılım",
      position: "Yapay Zeka Stajyeri",
      status: "Mülakat",
      date: "05.12.2026",
    },
    {
      id: 3,
      company: "DEF Teknoloji",
      position: "Frontend Developer Stajyeri",
      status: "Olumlu",
      date: "04.12.2026",
    },
  ];
});
useEffect(() => {
  localStorage.setItem("applications", JSON.stringify(applications));
}, [applications]);

  const [company, setCompany] = useState("");
  const [position, setPosition] = useState("");
  const [status, setStatus] = useState("Başvuruldu");
  const [editingId, setEditingId] = useState(null);
  const [isEditing, setIsEditing] = useState(false);
  const [searchTerm, setSearchTerm] = useState("");
  const [filterStatus, setFilterStatus] = useState("Tümü");
  const [workMode, setWorkMode] = useState("Uzaktan");
  const [notes, setNotes] = useState("");
  const [reminderDate, setReminderDate] = useState("");

  function addApplication(event) {
  event.preventDefault();

  if (isEditing) {
    const updatedApplications = applications.map((app) => {
      if (app.id === editingId) {
        return {
          ...app,
          company: company,
          position: position,
          status: status,
          workMode: workMode,
          notes: notes,
        };
      }

      return app;
    });

    setApplications(updatedApplications);
    cancelEditing();
  } else {
    const newApplication = {
      id: Date.now(),
      company: company,
      position: position,
      status: status,
      date: new Date().toLocaleDateString("tr-TR"),
      workMode: workMode,
      notes: notes,
    };

    setApplications([...applications, newApplication]);

    setCompany("");
    setPosition("");
    setStatus("Başvuruldu");
    setWorkMode("Uzaktan");
    setNotes("");
  }
}

  function deleteApplication(id) {
    setApplications(
      applications.filter((application) => application.id !== id)
    );
  }
  function updateApplicationStatus(id, newStatus) {
  const updatedApplications = applications.map((application) => {
    if (application.id === id) {
      return { ...application, status: newStatus };
    }

    return application;
  });
  setApplications(updatedApplications);
}

function startEditing(app) {
  setCompany(app.company);
  setPosition(app.position);
  setStatus(app.status);
  setEditingId(app.id);
  setIsEditing(true);
  setWorkMode(app.workMode || "Uzaktan");
  setNotes(app.notes || "");
}

function cancelEditing() {
  setCompany("");
  setPosition("");
  setStatus("Başvuruldu");
  setEditingId(null);
  setIsEditing(false);
  setWorkMode("Uzaktan");
  setNotes(app.notes || "");
}
const filteredApplications = applications.filter((app) => {
  const matchesSearch =
    app.company.toLocaleLowerCase("tr-TR").includes(searchTerm.toLocaleLowerCase("tr-TR")) ||
    app.position.toLocaleLowerCase("tr-TR").includes(searchTerm.toLocaleLowerCase("tr-TR"));

  const matchesStatus =
    filterStatus === "Tümü" || app.status === filterStatus;

  return matchesSearch && matchesStatus;
});

  return (
    <div className="dashboard">
      <aside className="sidebar">
        <h2 className="logo">KariyerPusulam</h2>

        <nav>
          <button
            className={activePage === "dashboard" ? "active" : ""}
            onClick={() => setActivePage("dashboard")}
          >
            Dashboard
          </button>

          <button
            className={activePage === "applications" ? "active" : ""}
            onClick={() => setActivePage("applications")}
          >
            Başvurularım
          </button>

          <button onClick={() => setActivePage("ai")}>
            AI Asistanı
          </button>

          <button onClick={() => setActivePage("profile")}>
            Profilim
          </button>
        </nav>
      </aside>

      <main className="main-content">
        <header className="header">
          <div>
            <h1>
              {activePage === "dashboard"
                ? "Dashboard"
                : activePage === "applications"
                ? "Başvurularım"
                : activePage === "ai"
                ? "AI Asistanı"
                : "Profilim"}
            </h1>
            <p>Başvuru sürecine genel bakış</p>
          </div>

          <div className="user-info">
            <span>Melike</span>
            <div className="avatar">M</div>
          </div>
        </header>

        {activePage === "dashboard" && (
          <>
            <section className="stats">
              <div className="stat-card">
                <h3>Toplam Başvuru</h3>
                <p className="number">{applications.length}</p>
                <span>Şimdiye kadar yaptığın başvurular</span>
              </div>

              <div className="stat-card">
                <h3>Değerlendiriliyor</h3>
                <p className="number">
                  {applications.filter((app) => app.status === "Değerlendiriliyor").length}
                </p>
                <span>Yanıt beklediğin başvurular</span>
              </div>

              <div className="stat-card">
                <h3>Mülakat</h3>
                <p className="number">
                  {applications.filter((app) => app.status === "Mülakat").length}
                </p>
                <span>Mülakat aşamasındaki başvurular</span>
              </div>

              <div className="stat-card">
                <h3>Olumlu Sonuç</h3>
                <p className="number">
                  {applications.filter((app) => app.status === "Olumlu").length}
                </p>
                <span>Olumlu sonuçlanan başvurular</span>
              </div>
            </section>

            <section className="applications">
              <h2>Son Başvurular</h2>

              {applications.slice(-3).reverse().map((app) => (
                <div className="application-item" key={app.id}>
                  <div>
                    <h3>{app.company}</h3>
                    <p>{app.position}</p>
                  </div>
                  <span className={`status ${app.status}`}>
  {app.status}
</span>
                </div>
              ))}
            </section>
          </>
        )}

        {activePage === "applications" && (
          <section className="applications">
            <h2>{isEditing ? "Başvuruyu Düzenle" : "Yeni Başvuru Ekle"}</h2>

            <form className="application-form" onSubmit={addApplication}>
              <label>Şirket Adı</label>
              <input
                type="text"
                placeholder="Örn. ABC Teknoloji"
                value={company}
                onChange={(event) => setCompany(event.target.value)}
                required
              />

              <label>Pozisyon</label>
              <input
                type="text"
                placeholder="Örn. Yazılım Geliştirme Stajyeri"
                value={position}
                onChange={(event) => setPosition(event.target.value)}
                required
              />

              <label>Başvuru Durumu</label>
              <select
                value={status}
                onChange={(event) => setStatus(event.target.value)}
              >
                <option>Başvuruldu</option>
                <option>Değerlendiriliyor</option>
                <option>Mülakat</option>
                <option>Olumlu</option>
                <option>Olumsuz</option>
              </select>
              <label>Çalışma Şekli</label>
<select
  value={workMode}
  onChange={(event) => setWorkMode(event.target.value)}
>
  <option>Uzaktan</option>
  <option>Hibrit</option>
  <option>Ofisten</option>
</select>
<label>Başvuru Notları</label>
<textarea
  value={notes}
  onChange={(e) => setNotes(e.target.value)}
  placeholder="Görüşme detayları, hatırlatmalar..."
  rows="3"
/>

              <button type="submit" className="add-button">
  {isEditing ? "Değişiklikleri Kaydet" : "Başvuru Ekle"}
</button>

{isEditing && (
  <button
    type="button"
    className="cancel-button"
    onClick={cancelEditing}
  >
    Vazgeç
  </button>
)}
            </form>

            <h2 className="list-title">Başvuru Listem</h2>
            <div className="filter-area">
  <input
    type="text"
    placeholder="Şirket veya pozisyon ara..."
    value={searchTerm}
    onChange={(event) => setSearchTerm(event.target.value)}
  />

  <select
    value={filterStatus}
    onChange={(event) => setFilterStatus(event.target.value)}
  >
    <option>Tümü</option>
    <option>Başvuruldu</option>
    <option>Değerlendiriliyor</option>
    <option>Mülakat</option>
    <option>Olumlu</option>
    <option>Olumsuz</option>
  </select>
</div>

            {filteredApplications.map((app) => (
              <div className="application-item" key={app.id}>
                <div>
                  <h3>{app.company}</h3>
                  <p>{app.position}</p>
                  <p>Başvuru tarihi: {app.date}</p>
                  <p>Çalışma şekli: {app.workMode || "Belirtilmedi"}</p>
                  <p>Notlar: {app.notes || "Henüz not eklenmedi."}</p>
                </div>

                <div className="application-actions">
                  <select
  className={`status-select ${app.status}`}
  value={app.status}
  onChange={(event) =>
    updateApplicationStatus(app.id, event.target.value)
  }
>
  <option>Başvuruldu</option>
  <option>Değerlendiriliyor</option>
  <option>Mülakat</option>
  <option>Olumlu</option>
  <option>Olumsuz</option>
</select>
<button
  className="edit-button"
  onClick={() => startEditing(app)}
>
  Düzenle
</button>
                  <button
                    className="delete-button"
                    onClick={() => deleteApplication(app.id)}
                  >
                    Sil
                  </button>
                </div>
              </div>
            ))}

            {filteredApplications.length === 0 && (
  <p>Aramana uygun başvuru bulunamadı.</p>
)}
          </section>
        )}

        {activePage === "ai" && (
          <section className="applications">
            <h2>AI Asistanı</h2>
            <p>Bu bölümü sonraki aşamalarda geliştireceğiz.</p>
          </section>
        )}

        {activePage === "profile" && (
          <section className="applications">
            <h2>Profilim</h2>
            <p>Profil bilgilerini sonraki aşamalarda ekleyeceğiz.</p>
          </section>
        )}
      </main>
    </div>
  );
}

export default App;
