import { pool } from "../db/pool.js";

export async function getAllEtudiants() {
  let conn;
  try {
    conn = await pool.getConnection();
    return await conn.query("SELECT * FROM etudiant");
  } finally {
    if (conn) conn.release();
  }
}

export async function getEtudiantById(id) {
  let conn;
  try {
    conn = await pool.getConnection();
    const rows = await conn.query("SELECT * FROM etudiant WHERE etudiant_Id = ?", [id]);
    return rows[0] ?? null;
  } finally {
    if (conn) conn.release();
  }
}

export async function createEtudiant(e) {
  let conn;
  try {
    conn = await pool.getConnection();
    const result = await conn.query(
      `INSERT INTO etudiant (
        etudiant_num_carte_identite,
        etudiant_nom,
        etudiant_prenom,
        etudiant_email
      ) VALUES (?, ?, ?, ?)`,
      [
        e.etudiant_num_carte_identite,
        e.etudiant_nom,
        e.etudiant_prenom,
        e.etudiant_email
      ]
    );
    return result.insertId;
  } finally {
    if (conn) conn.release();
  }
}

export async function updateEtudiant(id, e) {
  let conn;
  try {
    conn = await pool.getConnection();
    await conn.query(
      `UPDATE etudiant
       SET etudiant_nom = ?,
           etudiant_prenom = ?,
           etudiant_email = ?,
           etudiant_telephone = ?,
           etudiant_ville = ?
       WHERE etudiant_Id = ?`,
      [e.etudiant_nom, e.etudiant_prenom, e.etudiant_email, e.etudiant_telephone, e.etudiant_ville, id]
    );
    return true;
  } finally {
    if (conn) conn.release();
  }
}
