import { useState } from 'react';
import "./contact.css";

function MyForm() {
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [matter, setMatter] = useState("");
  const [showModal, setShowModal] = useState(false);
  const [jsonData, setJsonData] = useState({});

  function handleSubmit(e) {
    e.preventDefault();
    const data = { name, email, matter };
    setJsonData(data);
    setShowModal(true);
  }

  return (
    <div className="form-card">
      <h2>Contact</h2>
      <p>We'd love to hear from you</p>

      <form onSubmit={handleSubmit}>
        <label><h5>Name:</h5>
          <div className="input-wrap">
            <input
              type="text"
              value={name}
              onChange={(e) => setName(e.target.value)}
              required
            />
          </div>
        </label>
        <br /><br />

        <label><h5>Email:</h5>
          <div className="input-wrap">
            <input
              type="text"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              required
            />
          </div>
        </label>
        <br /><br />

        <label><h5>Matter:</h5>
          <div className="input-wrap">
            <textarea
              rows="3" cols="55"
              placeholder="Matter Space"
              value={matter}
              onChange={(e) => setMatter(e.target.value)}
              required
            />
          </div>
        </label>
        <br /><br />

        <input className="submit-btn" type="submit" value="Submit" />
      </form>

      {showModal && (
        <div className="modal show d-block">
          <div className="modal-dialog modal-sm">
            <div className="modal-content">
              <div className="modal-header">
                <h5 className="modal-title">JSON Data</h5>
              </div>
              <div className="modal-body">
                <pre>{JSON.stringify(jsonData, null, 2)}</pre>
              </div>
              <div className="modal-footer">
                <button className="btn btn-primary" onClick={() => setShowModal(false)}>
                  Dismiss
                </button>
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}

export default MyForm;