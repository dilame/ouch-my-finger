import "graphile-config";
import { makePgService } from "@dataplan/pg/adaptors/pg";
import { PostGraphileAmberPreset } from "postgraphile/presets/amber";
import PersistedPlugin from "@grafserv/persisted";
import { fileURLToPath } from "url";
import { PgSimplifyInflectionPreset } from "@graphile/simplify-inflection";

const __filename = fileURLToPath(import.meta.url);

// For configuration file details, see: https://postgraphile.org/postgraphile/next/config

const preset: GraphileConfig.Preset = {
  extends: [PostGraphileAmberPreset, PgSimplifyInflectionPreset],
  schema: {
    defaultBehavior: "-mutationField -queryField +connection",
  },
  plugins: [PersistedPlugin.default],
  pgServices: [
    makePgService({
      // Database connection string:
      connectionString: process.env.DATABASE_URL,
      superuserConnectionString:
        process.env.SUPERUSER_DATABASE_URL ?? process.env.DATABASE_URL,
      // List of schemas to expose:
      schemas: process.env.DATABASE_SCHEMAS?.split(",") ?? ["public"],
      // Enable LISTEN/NOTIFY:
      pubsub: true,
    }),
  ],
  grafserv: {
    port: 5678,
    websockets: true,
    allowUnpersistedOperation: true,
    watch: true,
  },
  grafast: {
    explain: true,
  },
};

export default preset;
