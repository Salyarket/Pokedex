import { sequelize } from "./models/sequelize-client.js";

async function listForeignKeys() {
  const query = `
    SELECT
      tc.table_name,
      kcu.column_name,
      ccu.table_name AS foreign_table_name,
      ccu.column_name AS foreign_column_name
    FROM 
      information_schema.table_constraints AS tc
      JOIN information_schema.key_column_usage AS kcu
        ON tc.constraint_name = kcu.constraint_name
      JOIN information_schema.constraint_column_usage AS ccu
        ON ccu.constraint_name = tc.constraint_name
    WHERE 
      tc.constraint_type = 'FOREIGN KEY' AND
      tc.table_schema = 'public';
  `;

  try {
    const [results] = await sequelize.query(query);
    console.log("Liste des clés étrangères :");
    results.forEach((row) => {
      console.log(
        `Table "${row.table_name}" colonne "${row.column_name}" → Table étrangère "${row.foreign_table_name}" colonne "${row.foreign_column_name}"`
      );
    });
  } catch (error) {
    console.error(
      "Erreur lors de la récupération des clés étrangères :",
      error
    );
  }
}

listForeignKeys();
