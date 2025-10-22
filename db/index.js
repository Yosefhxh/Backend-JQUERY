const { Pool } = require('pg');
require('dotenv').config();

const useConnectionString = !!process.env.DATABASE_URL;

const config = useConnectionString
  ? {
      connectionString: process.env.DATABASE_URL,
      // habilita SSL si el entorno lo requiere (ajusta según tu proveedor)
      ssl: process.env.PGSSLMODE === 'require' ? { rejectUnauthorized: process.env.PGSSL_REJECT_UNAUTHORIZED !== 'false' } : false,
    }
  : {
      host: process.env.PGHOST || 'localhost',
      port: process.env.PGPORT ? parseInt(process.env.PGPORT, 10) : 5432,
      user: process.env.PGUSER,
      password: process.env.PGPASSWORD,
      database: process.env.PGDATABASE,
      ssl: process.env.PGSSLMODE === 'require' ? { rejectUnauthorized: process.env.PGSSL_REJECT_UNAUTHORIZED !== 'false' } : false,
    };

const pool = new Pool(config);

// logear errores de conexion inesperados
pool.on('error', (err) => {
  console.error('Unexpected error on idle pg client', err);
});

module.exports = pool;
