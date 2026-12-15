import {
  defineCreateObjectAction,
  defineInterface,
  defineLink,
  defineObject,
  defineSharedPropertyType,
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

export const sptValidationDigest = defineSharedPropertyType({
  apiName: "validationDigest",
  displayName: "Validation Digest",
  type: "string",
  description: "SHA-256 digest binding VALIDATE_ONLY admission to VALIDATE_AND_EXECUTE.",
});
export const sptExecutionMode = defineSharedPropertyType({
  apiName: "executionMode",
  displayName: "Execution Mode",
  type: "string",
  description: "Palantir OSDK governed execution mode.",
});
export const sptEgressPermitted = defineSharedPropertyType({
  apiName: "egressPermitted",
  displayName: "Egress Permitted",
  type: "boolean",
  description: "Green-Cross ADR-2608130100 egress posture (false by default).",
});
export const sptGovernanceStatus = defineSharedPropertyType({
  apiName: "governanceStatus",
  displayName: "Governance Status",
  type: "string",
  description: "Fail-closed OSDK governance state.",
});

export const domainGovernedArtifact = defineInterface({
  apiName: "DomainGovernedArtifact",
  displayName: "DomainGovernedArtifact",
  description: "Common governed interface for cloud-itonami/app-itonami-voxelforge under ADR-2608130100 and ADR-0093.",
  properties: {
    validationDigest: sptValidationDigest,
    executionMode: sptExecutionMode,
    egressPermitted: sptEgressPermitted,
    governanceStatus: sptGovernanceStatus,
  },
});

const interfaceMapping = [
  {
    implements: domainGovernedArtifact,
    propertyMapping: [
      { interfaceProperty: "validationDigest", mapsTo: "validationDigest" },
      { interfaceProperty: "executionMode", mapsTo: "executionMode" },
      { interfaceProperty: "egressPermitted", mapsTo: "egressPermitted" },
      { interfaceProperty: "governanceStatus", mapsTo: "governanceStatus" },
    ],
  },
];

export const objVoxelMesh = defineObject({
  apiName: "VoxelMesh",
  displayName: "Voxel Mesh",
  pluralDisplayName: "Voxel Meshs",
  description: "A three-dimensional voxel mesh artifact produced or consumed by the Voxelforge rendering pipeline.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    meshName: str(),
    voxelCount: int(),
    boundingVolume: dbl(),
    isActive: bool(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objRenderPipeline = defineObject({
  apiName: "RenderPipeline",
  displayName: "Render Pipeline",
  pluralDisplayName: "Render Pipelines",
  description: "A configured rendering pipeline that transforms voxel meshes into published artifacts via the Voxelforge worker edge.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    pipelineName: str(),
    frameworkTag: str(),
    workerVersion: str(),
    lastRunAt: ts(),
    isEnabled: bool(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objPublicationRecord = defineObject({
  apiName: "PublicationRecord",
  displayName: "Publication Record",
  pluralDisplayName: "Publication Records",
  description: "An IPFS/IPNS publication record tracking the content-addressed storage and distribution of a Voxelforge artifact.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    siteCid: str(),
    ipnsKey: str(),
    embedUrl: str(),
    publishedAt: ts(),
    isVerified: bool(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objActorIdentity = defineObject({
  apiName: "ActorIdentity",
  displayName: "Actor Identity",
  pluralDisplayName: "Actor Identitys",
  description: "An ATProto actor identity (DID) associated with a Voxelforge publication or rendering authority.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    actorDid: str(),
    pdsUrl: str(),
    authnUrl: str(),
    registeredAt: ts(),
    isTrusted: bool(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objVoxelNode = defineObject({
  apiName: "VoxelNode",
  displayName: "Voxel Node",
  pluralDisplayName: "Voxel Nodes",
  description: "A distributed IPFS node participating in the Voxelforge publication network.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    nodeName: str(),
    nodeAddress: str(),
    storageCapacity: int(),
    joinedAt: ts(),
    isOnline: bool(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objContractTestSuite = defineObject({
  apiName: "ContractTestSuite",
  displayName: "Contract Test Suite",
  pluralDisplayName: "Contract Test Suites",
  description: "A Kotoba-based contract test suite validating the integrity and invariants of Voxelforge artifacts.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    suiteName: str(),
    testCount: int(),
    passRate: dbl(),
    lastRunAt: ts(),
    isBlocking: bool(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const linkMeshRenderedBy = defineLink({
  apiName: "meshRenderedBy",
  one: {
    object: objVoxelMesh,
    metadata: {
      apiName: "renderedMeshes",
      displayName: "renderedMeshes",
      pluralDisplayName: "renderedMeshes",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objRenderPipeline,
    metadata: {
      apiName: "renderingPipeline",
      displayName: "renderingPipeline",
      pluralDisplayName: "renderingPipeline",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "entityId",
});

export const linkPipelinePublishes = defineLink({
  apiName: "pipelinePublishes",
  one: {
    object: objRenderPipeline,
    metadata: {
      apiName: "publicationRecords",
      displayName: "publicationRecords",
      pluralDisplayName: "publicationRecords",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objPublicationRecord,
    metadata: {
      apiName: "publishingPipeline",
      displayName: "publishingPipeline",
      pluralDisplayName: "publishingPipeline",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "entityId",
});

export const linkPublicationOwnedBy = defineLink({
  apiName: "publicationOwnedBy",
  one: {
    object: objPublicationRecord,
    metadata: {
      apiName: "ownedPublications",
      displayName: "ownedPublications",
      pluralDisplayName: "ownedPublications",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objActorIdentity,
    metadata: {
      apiName: "owningActor",
      displayName: "owningActor",
      pluralDisplayName: "owningActor",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "entityId",
});

export const linkNodeHostsPublication = defineLink({
  apiName: "nodeHostsPublication",
  one: {
    object: objVoxelNode,
    metadata: {
      apiName: "hostedPublications",
      displayName: "hostedPublications",
      pluralDisplayName: "hostedPublications",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objPublicationRecord,
    metadata: {
      apiName: "hostingNode",
      displayName: "hostingNode",
      pluralDisplayName: "hostingNode",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "entityId",
});

export const linkSuiteValidatesMesh = defineLink({
  apiName: "suiteValidatesMesh",
  one: {
    object: objContractTestSuite,
    metadata: {
      apiName: "validatedMeshes",
      displayName: "validatedMeshes",
      pluralDisplayName: "validatedMeshes",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objVoxelMesh,
    metadata: {
      apiName: "validatingSuite",
      displayName: "validatingSuite",
      pluralDisplayName: "validatingSuite",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "entityId",
});

export const actionRegisterVoxelMesh = defineCreateObjectAction({
  objectType: objVoxelMesh,
  apiName: "register-voxel-mesh",
  displayName: "Register Voxel Mesh",
  description: "Registers a new voxel mesh artifact into the Voxelforge ontology with initial metadata and activation status.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    meshName: reqStr(),
    voxelCount: reqInt(),
    boundingVolume: reqDbl(),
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
  description: "Initiates execution of a render pipeline, updating the lastRunAt timestamp and processing associated voxel meshes.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    pipelineName: reqStr(),
    frameworkTag: reqStr(),
    workerVersion: reqStr(),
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
  description: "Creates or updates a publication record with IPFS CID, IPNS key, and embed URL for a rendered artifact.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    siteCid: reqStr(),
    ipnsKey: reqStr(),
    embedUrl: reqStr(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});

export const actionEnrollActorIdentity = defineCreateObjectAction({
  objectType: objActorIdentity,
  apiName: "enroll-actor-identity",
  displayName: "Enroll Actor Identity",
  description: "Registers a new ATProto actor identity (DID) with associated PDS and authentication endpoints.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    actorDid: reqStr(),
    pdsUrl: reqStr(),
    authnUrl: reqStr(),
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
  description: "Adds a new IPFS node to the Voxelforge distributed publication network with capacity and address metadata.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    nodeName: reqStr(),
    nodeAddress: reqStr(),
    storageCapacity: reqInt(),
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
  description: "Executes a Kotoba contract test suite against the current state of voxel meshes and updates the pass rate.",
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
