CREATE TABLE pgstudio_workspace (
  sid text PRIMARY KEY REFERENCES pgstudio_sessions ON DELETE CASCADE,
  generation int NOT NULL DEFAULT 1
);
CREATE TABLE pgstudio_seed_machines (
  sid text NOT NULL REFERENCES pgstudio_workspace ON DELETE CASCADE,
  generation int NOT NULL,
  machine_id text NOT NULL,
  PRIMARY KEY (sid, generation, machine_id)
);
CREATE TABLE pgstudio_seed_evidence (
  sid text NOT NULL REFERENCES pgstudio_workspace ON DELETE CASCADE,
  generation int NOT NULL,
  evidence_id text NOT NULL,
  PRIMARY KEY (sid, generation, evidence_id)
);
