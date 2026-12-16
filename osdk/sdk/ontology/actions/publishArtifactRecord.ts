import type {
  ActionDefinition,
  ActionMetadata,
  ActionParam,
  ActionReturnTypeForOptions,
  ApplyActionOptions,
  ApplyBatchActionOptions,
} from '@osdk/client';
import { $osdkMetadata } from '../../OntologyMetadata.js';

export namespace publishArtifactRecord {
  // Represents the definition of the parameters for the action
  export type ParamsDefinition = {
    canonicalTargetId: {
      displayName: 'CanonicalTargetId';
      multiplicity: false;
      nullable: true;
      type: 'string';
    };
    createdAt: {
      displayName: 'CreatedAt';
      multiplicity: false;
      nullable: false;
      type: 'timestamp';
    };
    egressPermitted: {
      displayName: 'EgressPermitted';
      multiplicity: false;
      nullable: false;
      type: 'boolean';
    };
    entityId: {
      displayName: 'EntityId';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    executionMode: {
      displayName: 'ExecutionMode';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    governanceStatus: {
      displayName: 'GovernanceStatus';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    ipnsKey: {
      displayName: 'IpnsKey';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    ontologyVerificationState: {
      displayName: 'OntologyVerificationState';
      multiplicity: false;
      nullable: true;
      type: 'string';
    };
    publishingNodes: {
      displayName: 'PublishingNodes';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    publishTimestamp: {
      displayName: 'PublishTimestamp';
      multiplicity: false;
      nullable: true;
      type: 'timestamp';
    };
    repositoryAnchorId: {
      displayName: 'RepositoryAnchorId';
      multiplicity: false;
      nullable: true;
      type: 'string';
    };
    siteCid: {
      displayName: 'SiteCid';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    updatedAt: {
      displayName: 'UpdatedAt';
      multiplicity: false;
      nullable: true;
      type: 'timestamp';
    };
    validationDigest: {
      displayName: 'ValidationDigest';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    verified: {
      displayName: 'Verified';
      multiplicity: false;
      nullable: true;
      type: 'boolean';
    };
  };

  /**
   * Creates an immutable publication record binding a mesh CID to an IPNS path and the set of publishing nodes.
   */
  export interface Params {
    readonly canonicalTargetId?: ActionParam.PrimitiveType<'string'> | null;

    readonly createdAt: ActionParam.PrimitiveType<'timestamp'>;

    readonly egressPermitted: ActionParam.PrimitiveType<'boolean'>;

    readonly entityId: ActionParam.PrimitiveType<'string'>;

    readonly executionMode: ActionParam.PrimitiveType<'string'>;

    readonly governanceStatus: ActionParam.PrimitiveType<'string'>;

    readonly ipnsKey: ActionParam.PrimitiveType<'string'>;

    readonly ontologyVerificationState?: ActionParam.PrimitiveType<'string'> | null;

    readonly publishingNodes: ActionParam.PrimitiveType<'string'>;

    readonly publishTimestamp?: ActionParam.PrimitiveType<'timestamp'> | null;

    readonly repositoryAnchorId?: ActionParam.PrimitiveType<'string'> | null;

    readonly siteCid: ActionParam.PrimitiveType<'string'>;

    readonly updatedAt?: ActionParam.PrimitiveType<'timestamp'> | null;

    readonly validationDigest: ActionParam.PrimitiveType<'string'>;

    readonly verified?: ActionParam.PrimitiveType<'boolean'> | null;
  }

  // Represents a fqn of the action
  export interface Signatures {
    /**
     * Creates an immutable publication record binding a mesh CID to an IPNS path and the set of publishing nodes.
     */
    applyAction<OP extends ApplyActionOptions>(
      args: publishArtifactRecord.Params,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;

    batchApplyAction<OP extends ApplyBatchActionOptions>(
      args: ReadonlyArray<publishArtifactRecord.Params>,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;
  }
}

/**
 * Creates an immutable publication record binding a mesh CID to an IPNS path and the set of publishing nodes.
 *
 * **Note on null values:** _For optional parameters, explicitly providing a null value instead of undefined
 * can change the behavior of the applied action. If prefills are configured, null prevents them
 * from being applied. If a parameter modifies an object's property, null will clear the data from
 * the object, whereas undefined would not modify that property._
 * @param {ActionParam.PrimitiveType<"string">} [canonicalTargetId]
 * @param {ActionParam.PrimitiveType<"timestamp">} createdAt
 * @param {ActionParam.PrimitiveType<"boolean">} egressPermitted
 * @param {ActionParam.PrimitiveType<"string">} entityId
 * @param {ActionParam.PrimitiveType<"string">} executionMode
 * @param {ActionParam.PrimitiveType<"string">} governanceStatus
 * @param {ActionParam.PrimitiveType<"string">} ipnsKey
 * @param {ActionParam.PrimitiveType<"string">} [ontologyVerificationState]
 * @param {ActionParam.PrimitiveType<"string">} publishingNodes
 * @param {ActionParam.PrimitiveType<"timestamp">} [publishTimestamp]
 * @param {ActionParam.PrimitiveType<"string">} [repositoryAnchorId]
 * @param {ActionParam.PrimitiveType<"string">} siteCid
 * @param {ActionParam.PrimitiveType<"timestamp">} [updatedAt]
 * @param {ActionParam.PrimitiveType<"string">} validationDigest
 * @param {ActionParam.PrimitiveType<"boolean">} [verified]
 */
export interface publishArtifactRecord extends ActionDefinition<publishArtifactRecord.Signatures> {
  __DefinitionMetadata?: {
    apiName: 'publishArtifactRecord';
    description: 'Creates an immutable publication record binding a mesh CID to an IPNS path and the set of publishing nodes.';
    displayName: 'Publish Artifact Record';
    modifiedEntities: {
      PublicationRecord: {
        created: true;
        modified: false;
      };
    };
    parameters: publishArtifactRecord.ParamsDefinition;
    rid: 'ri.action.publish-artifact-record';
    status: 'ACTIVE';
    type: 'action';
    unsanitizedApiName: 'publish-artifact-record';

    signatures: publishArtifactRecord.Signatures;
  };
  apiName: 'publishArtifactRecord';
  type: 'action';
  unsanitizedApiName: 'publish-artifact-record';
  osdkMetadata: typeof $osdkMetadata;
}

export const publishArtifactRecord: publishArtifactRecord = {
  apiName: 'publishArtifactRecord',
  type: 'action',
  unsanitizedApiName: 'publish-artifact-record',
  osdkMetadata: $osdkMetadata,
};
