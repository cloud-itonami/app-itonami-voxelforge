export const REPO_FULL_NAME = "cloud-itonami/app-itonami-voxelforge" as const;
export const ONTOLOGY_RID = "ri.ontology.main.ontology.cloud-itonami-app-itonami-voxelforge-v1" as const;
export const ONTOLOGY_NAMESPACE = "cloud.itonami.voxelforgevoxelartifact" as const;
export const ONTOLOGY_API_NAME = "cloudItonamiAppItonamiVoxelforge" as const;
export const ONTOLOGY_DISPLAY_NAME = "VoxelForge Artifact Ontology" as const;
export const ONTOLOGY_SUMMARY = "Ontology for voxel-artifact lifecycle management across the Voxelforge platform, covering voxel meshes, render pipelines, IPFS/IPNS publication records, and ATProto actor identities." as const;
export const INTERFACE_API_NAME = "DomainGovernedArtifact" as const;
export const SDK_PACKAGE_NAME = "@itonami/voxelforge-voxel-artifact-osdk/1" as const;
export const GREEN_CROSS_ADR = "ADR-2608130100" as const;
export const CREDENTIAL_CARDS_ADR = "ADR-0093" as const;
export const RESERVED_YATAVERSE_PORT = 8788 as const;

export const EXECUTION_MODES = ["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"] as const;
export type ExecutionMode = (typeof EXECUTION_MODES)[number];

export const GOVERNANCE_STATUSES = ["admitted", "passed", "recorded", "blocked"] as const;
export type GovernanceStatus = (typeof GOVERNANCE_STATUSES)[number];

export const OBJECT_TYPE_PRIMARY_KEYS = {
  "VoxelMesh": "entityId",
  "RenderPipeline": "entityId",
  "PublicationRecord": "entityId",
  "ActorIdentity": "entityId",
  "VoxelNode": "entityId",
  "ContractTestSuite": "entityId"
} as const;
export const ACTION_BINDINGS = {
  "register-voxel-mesh": {
    "objectType": "VoxelMesh",
    "primaryKey": "entityId"
  },
  "trigger-render-pipeline": {
    "objectType": "RenderPipeline",
    "primaryKey": "entityId"
  },
  "publish-artifact-record": {
    "objectType": "PublicationRecord",
    "primaryKey": "entityId"
  },
  "enroll-actor-identity": {
    "objectType": "ActorIdentity",
    "primaryKey": "entityId"
  },
  "join-voxel-network": {
    "objectType": "VoxelNode",
    "primaryKey": "entityId"
  },
  "run-contract-suite": {
    "objectType": "ContractTestSuite",
    "primaryKey": "entityId"
  }
} as const;
export type ActionApiName = keyof typeof ACTION_BINDINGS;
