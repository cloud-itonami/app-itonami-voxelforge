import {
  type InterfaceType,
  type ObjectType,
  OntologyEntityTypeEnum,
  defineCreateObjectAction,
  defineLink,
  defineObject,
  importOntologyEntity,
  importSharedPropertyType,
} from "@osdk/maker";

const str = () => ({ type: "string" as const });
const int = () => ({ type: "integer" as const });
const dbl = () => ({ type: "double" as const });
const bool = () => ({ type: "boolean" as const });
const ts = () => ({ type: "timestamp" as const });

const oneOf = (values: readonly string[]) => ({
  type: "oneOf" as const,
  oneOf: values.map((value) => ({
    label: value,
    value: { type: "string" as const, string: value },
  })),
});

const reqStr = () => ({ customParameterType: "string" as const, required: true });
const reqInt = () => ({ customParameterType: "integer" as const, required: true });
const reqDbl = () => ({ customParameterType: "double" as const, required: true });
const reqBool = () => ({ customParameterType: "boolean" as const, required: true });
const reqTs = () => ({ customParameterType: "timestamp" as const, required: true });
const reqChoice = (values: readonly string[]) => ({
  customParameterType: "string" as const,
  required: true,
  allowedValues: oneOf(values),
});

// Canonical SharedPropertyTypes imported from com-junkawasaki/west-manifest governance-core (zero local duplication)
export const sptValidationDigest = importSharedPropertyType({
  apiName: "validationDigest",
  packageName: "gov",
  typeHint: "string",
});
export const sptExecutionMode = importSharedPropertyType({
  apiName: "executionMode",
  packageName: "gov",
  typeHint: "string",
});
export const sptEgressPermitted = importSharedPropertyType({
  apiName: "egressPermitted",
  packageName: "gov",
  typeHint: "boolean",
});
export const sptGovernanceStatus = importSharedPropertyType({
  apiName: "governanceStatus",
  packageName: "gov",
  typeHint: "string",
});

// Canonical InterfaceType imported from west-manifest.governance-core
export const extDomainGovernedArtifact = {
  __type: OntologyEntityTypeEnum.INTERFACE_TYPE,
  apiName: "gov.DomainGovernedArtifact",
  displayMetadata: {
    displayName: "DomainGovernedArtifact",
    description: "Canonical governed artifact interface imported from west-manifest governance-core.",
  },
  status: { type: "active" as const },
  extendsInterfaces: [],
  links: [],
  propertiesV2: {
    "gov.validationDigest": { required: true, sharedPropertyType: sptValidationDigest },
    "gov.executionMode": { required: true, sharedPropertyType: sptExecutionMode },
    "gov.egressPermitted": { required: true, sharedPropertyType: sptEgressPermitted },
    "gov.governanceStatus": { required: true, sharedPropertyType: sptGovernanceStatus },
  },
  propertiesV3: {
    "gov.validationDigest": { required: true, sharedPropertyType: sptValidationDigest },
    "gov.executionMode": { required: true, sharedPropertyType: sptExecutionMode },
    "gov.egressPermitted": { required: true, sharedPropertyType: sptEgressPermitted },
    "gov.governanceStatus": { required: true, sharedPropertyType: sptGovernanceStatus },
  },
} as const;
importOntologyEntity(extDomainGovernedArtifact as unknown as Parameters<typeof importOntologyEntity>[0]);

// Canonical parent ObjectTypes imported for cross-ontology defineLink
export const extRepositoryAnchor = {
  __type: OntologyEntityTypeEnum.OBJECT_TYPE,
  apiName: "gov.RepositoryAnchor",
  displayName: "Repository Anchor",
  pluralDisplayName: "Repository Anchors",
  primaryKeyPropertyApiName: "repoId",
  titlePropertyApiName: "repoId",
  properties: [
    { apiName: "repoId", type: "string", displayName: "Repository ID" },
    { apiName: "org", type: "string", displayName: "Owned Organization" },
    { apiName: "verificationState", type: "string", displayName: "Verification State" },
  ],
} as const;
importOntologyEntity(extRepositoryAnchor as unknown as Parameters<typeof importOntologyEntity>[0]);

export const extCanonicalParent = {
  __type: OntologyEntityTypeEnum.OBJECT_TYPE,
  apiName: "oac.SekaiShushuDomain",
  displayName: "Sekai Shushu Domain",
  pluralDisplayName: "Sekai Shushu Domains",
  primaryKeyPropertyApiName: "domainId",
  titlePropertyApiName: "domainId",
  properties: [
    { apiName: "domainId", type: "string", displayName: "Canonical Parent ID" },
    { apiName: "canonicalCode", type: "string", displayName: "Canonical Code" },
  ],
} as const;
importOntologyEntity(extCanonicalParent as unknown as Parameters<typeof importOntologyEntity>[0]);

const interfaceMapping = [
  {
    implements: extDomainGovernedArtifact as unknown as InterfaceType,
    propertyMapping: [
      { interfaceProperty: "gov.validationDigest", mapsTo: "validationDigest" },
      { interfaceProperty: "gov.executionMode", mapsTo: "executionMode" },
      { interfaceProperty: "gov.egressPermitted", mapsTo: "egressPermitted" },
      { interfaceProperty: "gov.governanceStatus", mapsTo: "governanceStatus" },
    ],
  },
];

export const objActorIdentity = defineObject({
  apiName: "ActorIdentity",
  displayName: "Actor Identity",
  pluralDisplayName: "Actor Identitys",
  description: "A registered participant in the Voxelforge network, identified by a DID (Decentralized Identifier) and associated with a PDS (Personal Data Store) endpoint.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    did: str(),
    pdsEndpoint: str(),
    enrollmentTimestamp: ts(),
    repositoryAnchorId: str(),
    canonicalTargetId: str(),
    ontologyVerificationState: str(),
    validationDigest: { type: "string" as const, sharedPropertyType: sptValidationDigest },
    executionMode: { type: "string" as const, sharedPropertyType: sptExecutionMode },
    egressPermitted: { type: "boolean" as const, sharedPropertyType: sptEgressPermitted },
    governanceStatus: { type: "string" as const, sharedPropertyType: sptGovernanceStatus },
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objVoxelMesh = defineObject({
  apiName: "VoxelMesh",
  displayName: "Voxel Mesh",
  pluralDisplayName: "Voxel Meshs",
  description: "A registered 3D voxel mesh artifact within the Voxelforge network, tracked by CID and IPNS path.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    meshCid: str(),
    ipnsPath: str(),
    voxelCount: int(),
    boundingVolume: dbl(),
    registrationTimestamp: ts(),
    renderReady: bool(),
    repositoryAnchorId: str(),
    canonicalTargetId: str(),
    ontologyVerificationState: str(),
    validationDigest: { type: "string" as const, sharedPropertyType: sptValidationDigest },
    executionMode: { type: "string" as const, sharedPropertyType: sptExecutionMode },
    egressPermitted: { type: "boolean" as const, sharedPropertyType: sptEgressPermitted },
    governanceStatus: { type: "string" as const, sharedPropertyType: sptGovernanceStatus },
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objVoxelNode = defineObject({
  apiName: "VoxelNode",
  displayName: "Voxel Node",
  pluralDisplayName: "Voxel Nodes",
  description: "A node in the Voxelforge IPFS/IPNS network that stores and serves voxel content.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    nodeName: str(),
    nodeCid: str(),
    ipnsKey: str(),
    joinTimestamp: ts(),
    active: bool(),
    repositoryAnchorId: str(),
    canonicalTargetId: str(),
    ontologyVerificationState: str(),
    validationDigest: { type: "string" as const, sharedPropertyType: sptValidationDigest },
    executionMode: { type: "string" as const, sharedPropertyType: sptExecutionMode },
    egressPermitted: { type: "boolean" as const, sharedPropertyType: sptEgressPermitted },
    governanceStatus: { type: "string" as const, sharedPropertyType: sptGovernanceStatus },
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objRenderPipeline = defineObject({
  apiName: "RenderPipeline",
  displayName: "Render Pipeline",
  pluralDisplayName: "Render Pipelines",
  description: "A configured rendering pipeline that processes voxel meshes into publication-ready artifacts.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    pipelineVersion: str(),
    triggerTimestamp: ts(),
    outputCid: str(),
    completed: bool(),
    repositoryAnchorId: str(),
    canonicalTargetId: str(),
    ontologyVerificationState: str(),
    validationDigest: { type: "string" as const, sharedPropertyType: sptValidationDigest },
    executionMode: { type: "string" as const, sharedPropertyType: sptExecutionMode },
    egressPermitted: { type: "boolean" as const, sharedPropertyType: sptEgressPermitted },
    governanceStatus: { type: "string" as const, sharedPropertyType: sptGovernanceStatus },
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objContractTestSuite = defineObject({
  apiName: "ContractTestSuite",
  displayName: "Contract Test Suite",
  pluralDisplayName: "Contract Test Suites",
  description: "A suite of contract tests that validate Voxelforge artifacts against governance rules before publication.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    suiteName: str(),
    testCount: int(),
    passRate: dbl(),
    lastRunTimestamp: ts(),
    allPassed: bool(),
    repositoryAnchorId: str(),
    canonicalTargetId: str(),
    ontologyVerificationState: str(),
    validationDigest: { type: "string" as const, sharedPropertyType: sptValidationDigest },
    executionMode: { type: "string" as const, sharedPropertyType: sptExecutionMode },
    egressPermitted: { type: "boolean" as const, sharedPropertyType: sptEgressPermitted },
    governanceStatus: { type: "string" as const, sharedPropertyType: sptGovernanceStatus },
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objPublicationRecord = defineObject({
  apiName: "PublicationRecord",
  displayName: "Publication Record",
  pluralDisplayName: "Publication Records",
  description: "An immutable record of a published artifact on the Voxelforge network, binding CID, IPNS path, and publishing nodes.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    siteCid: str(),
    ipnsKey: str(),
    publishingNodes: str(),
    publishTimestamp: ts(),
    verified: bool(),
    repositoryAnchorId: str(),
    canonicalTargetId: str(),
    ontologyVerificationState: str(),
    validationDigest: { type: "string" as const, sharedPropertyType: sptValidationDigest },
    executionMode: { type: "string" as const, sharedPropertyType: sptExecutionMode },
    egressPermitted: { type: "boolean" as const, sharedPropertyType: sptEgressPermitted },
    governanceStatus: { type: "string" as const, sharedPropertyType: sptGovernanceStatus },
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const linkMeshOwnedByActor = defineLink({
  apiName: "meshOwnedByActor",
  one: {
    object: objVoxelMesh,
    metadata: {
      apiName: "ownedMeshes",
      displayName: "ownedMeshes",
      pluralDisplayName: "ownedMeshes",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objActorIdentity,
    metadata: {
      apiName: "ownerActor",
      displayName: "ownerActor",
      pluralDisplayName: "ownerActor",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "entityId",
});

export const linkNodeHostsMesh = defineLink({
  apiName: "nodeHostsMesh",
  one: {
    object: objVoxelNode,
    metadata: {
      apiName: "hostedMeshes",
      displayName: "hostedMeshes",
      pluralDisplayName: "hostedMeshes",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objVoxelMesh,
    metadata: {
      apiName: "hostingNode",
      displayName: "hostingNode",
      pluralDisplayName: "hostingNode",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "entityId",
});

export const linkPipelineProcessesMesh = defineLink({
  apiName: "pipelineProcessesMesh",
  one: {
    object: objRenderPipeline,
    metadata: {
      apiName: "processedMeshes",
      displayName: "processedMeshes",
      pluralDisplayName: "processedMeshes",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objVoxelMesh,
    metadata: {
      apiName: "sourceMesh",
      displayName: "sourceMesh",
      pluralDisplayName: "sourceMesh",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "entityId",
});

export const linkPublicationBindsMesh = defineLink({
  apiName: "publicationBindsMesh",
  one: {
    object: objPublicationRecord,
    metadata: {
      apiName: "boundMeshes",
      displayName: "boundMeshes",
      pluralDisplayName: "boundMeshes",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objVoxelMesh,
    metadata: {
      apiName: "sourceMeshRef4",
      displayName: "sourceMeshRef4",
      pluralDisplayName: "sourceMeshRef4",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "entityId",
});

export const linkSuiteValidatesPipeline = defineLink({
  apiName: "suiteValidatesPipeline",
  one: {
    object: objContractTestSuite,
    metadata: {
      apiName: "validatedPipelines",
      displayName: "validatedPipelines",
      pluralDisplayName: "validatedPipelines",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objRenderPipeline,
    metadata: {
      apiName: "validatingSuite",
      displayName: "validatingSuite",
      pluralDisplayName: "validatingSuite",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "entityId",
});

export const linkToRepositoryAnchor = defineLink({
  apiName: "voxelforgeOntologyToRepositoryAnchor",
  one: {
    object: extRepositoryAnchor as unknown as ObjectType,
    metadata: {
      apiName: "voxelforgeOntologyGovernedRecords",
      displayName: "voxelforgeOntologyGovernedRecords",
      pluralDisplayName: "voxelforgeOntologyGovernedRecords",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objActorIdentity,
    metadata: {
      apiName: "repositoryAnchor",
      displayName: "repositoryAnchor",
      pluralDisplayName: "repositoryAnchor",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "repositoryAnchorId",
});

export const linkToCanonicalParent = defineLink({
  apiName: "voxelforgeOntologyToCanonicalParent",
  one: {
    object: extCanonicalParent as unknown as ObjectType,
    metadata: {
      apiName: "voxelforgeOntologyDomainItems",
      displayName: "voxelforgeOntologyDomainItems",
      pluralDisplayName: "voxelforgeOntologyDomainItems",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objActorIdentity,
    metadata: {
      apiName: "canonicalDomain",
      displayName: "canonicalDomain",
      pluralDisplayName: "canonicalDomain",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "canonicalTargetId",
});

export const actionEnrollActorIdentity = defineCreateObjectAction({
  objectType: objActorIdentity,
  apiName: "enroll-actor-identity",
  displayName: "Enroll Actor Identity",
  description: "Registers a new actor into the Voxelforge network by assigning a DID, PDS endpoint, and initial egress posture.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    did: reqStr(),
    pdsEndpoint: reqStr(),
    enrollmentTimestamp: reqTs(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});

export const actionRegisterVoxelMesh = defineCreateObjectAction({
  objectType: objVoxelMesh,
  apiName: "register-voxel-mesh",
  displayName: "Register Voxel Mesh",
  description: "Registers a new voxel mesh artifact on the network, computing its CID and initial render-readiness status.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    meshCid: reqStr(),
    ipnsPath: reqStr(),
    voxelCount: reqInt(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});

export const actionJoinVoxelNetwork = defineCreateObjectAction({
  objectType: objVoxelNode,
  apiName: "join-voxel-network",
  displayName: "Join Voxel Network",
  description: "Admits a new node into the Voxelforge IPFS/IPNS network, assigning an IPNS key and activation status.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    nodeName: reqStr(),
    nodeCid: reqStr(),
    ipnsKey: reqStr(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});

export const actionTriggerRenderPipeline = defineCreateObjectAction({
  objectType: objRenderPipeline,
  apiName: "trigger-render-pipeline",
  displayName: "Trigger Render Pipeline",
  description: "Initiates a render pipeline run against a registered voxel mesh, respecting the governed execution mode.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    pipelineVersion: reqStr(),
    triggerTimestamp: reqTs(),
    outputCid: reqStr(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});

export const actionRunContractSuite = defineCreateObjectAction({
  objectType: objContractTestSuite,
  apiName: "run-contract-suite",
  displayName: "Run Contract Suite",
  description: "Executes all contract tests in the suite against the current pipeline state, updating pass rate and all-passed flag.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    suiteName: reqStr(),
    testCount: reqInt(),
    passRate: reqDbl(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});

export const actionPublishArtifactRecord = defineCreateObjectAction({
  objectType: objPublicationRecord,
  apiName: "publish-artifact-record",
  displayName: "Publish Artifact Record",
  description: "Creates an immutable publication record binding a mesh CID to an IPNS path and the set of publishing nodes.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    siteCid: reqStr(),
    ipnsKey: reqStr(),
    publishingNodes: reqStr(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});
