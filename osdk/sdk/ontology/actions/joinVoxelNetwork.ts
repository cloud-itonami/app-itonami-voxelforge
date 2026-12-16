import type {
  ActionDefinition,
  ActionMetadata,
  ActionParam,
  ActionReturnTypeForOptions,
  ApplyActionOptions,
  ApplyBatchActionOptions,
} from '@osdk/client';
import { $osdkMetadata } from '../../OntologyMetadata.js';

export namespace joinVoxelNetwork {
  // Represents the definition of the parameters for the action
  export type ParamsDefinition = {
    active: {
      displayName: 'Active';
      multiplicity: false;
      nullable: true;
      type: 'boolean';
    };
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
    joinTimestamp: {
      displayName: 'JoinTimestamp';
      multiplicity: false;
      nullable: true;
      type: 'timestamp';
    };
    nodeCid: {
      displayName: 'NodeCid';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    nodeName: {
      displayName: 'NodeName';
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
    repositoryAnchorId: {
      displayName: 'RepositoryAnchorId';
      multiplicity: false;
      nullable: true;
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
  };

  /**
   * Admits a new node into the Voxelforge IPFS/IPNS network, assigning an IPNS key and activation status.
   */
  export interface Params {
    readonly active?: ActionParam.PrimitiveType<'boolean'> | null;

    readonly canonicalTargetId?: ActionParam.PrimitiveType<'string'> | null;

    readonly createdAt: ActionParam.PrimitiveType<'timestamp'>;

    readonly egressPermitted: ActionParam.PrimitiveType<'boolean'>;

    readonly entityId: ActionParam.PrimitiveType<'string'>;

    readonly executionMode: ActionParam.PrimitiveType<'string'>;

    readonly governanceStatus: ActionParam.PrimitiveType<'string'>;

    readonly ipnsKey: ActionParam.PrimitiveType<'string'>;

    readonly joinTimestamp?: ActionParam.PrimitiveType<'timestamp'> | null;

    readonly nodeCid: ActionParam.PrimitiveType<'string'>;

    readonly nodeName: ActionParam.PrimitiveType<'string'>;

    readonly ontologyVerificationState?: ActionParam.PrimitiveType<'string'> | null;

    readonly repositoryAnchorId?: ActionParam.PrimitiveType<'string'> | null;

    readonly updatedAt?: ActionParam.PrimitiveType<'timestamp'> | null;

    readonly validationDigest: ActionParam.PrimitiveType<'string'>;
  }

  // Represents a fqn of the action
  export interface Signatures {
    /**
     * Admits a new node into the Voxelforge IPFS/IPNS network, assigning an IPNS key and activation status.
     */
    applyAction<OP extends ApplyActionOptions>(
      args: joinVoxelNetwork.Params,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;

    batchApplyAction<OP extends ApplyBatchActionOptions>(
      args: ReadonlyArray<joinVoxelNetwork.Params>,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;
  }
}

/**
 * Admits a new node into the Voxelforge IPFS/IPNS network, assigning an IPNS key and activation status.
 *
 * **Note on null values:** _For optional parameters, explicitly providing a null value instead of undefined
 * can change the behavior of the applied action. If prefills are configured, null prevents them
 * from being applied. If a parameter modifies an object's property, null will clear the data from
 * the object, whereas undefined would not modify that property._
 * @param {ActionParam.PrimitiveType<"boolean">} [active]
 * @param {ActionParam.PrimitiveType<"string">} [canonicalTargetId]
 * @param {ActionParam.PrimitiveType<"timestamp">} createdAt
 * @param {ActionParam.PrimitiveType<"boolean">} egressPermitted
 * @param {ActionParam.PrimitiveType<"string">} entityId
 * @param {ActionParam.PrimitiveType<"string">} executionMode
 * @param {ActionParam.PrimitiveType<"string">} governanceStatus
 * @param {ActionParam.PrimitiveType<"string">} ipnsKey
 * @param {ActionParam.PrimitiveType<"timestamp">} [joinTimestamp]
 * @param {ActionParam.PrimitiveType<"string">} nodeCid
 * @param {ActionParam.PrimitiveType<"string">} nodeName
 * @param {ActionParam.PrimitiveType<"string">} [ontologyVerificationState]
 * @param {ActionParam.PrimitiveType<"string">} [repositoryAnchorId]
 * @param {ActionParam.PrimitiveType<"timestamp">} [updatedAt]
 * @param {ActionParam.PrimitiveType<"string">} validationDigest
 */
export interface joinVoxelNetwork extends ActionDefinition<joinVoxelNetwork.Signatures> {
  __DefinitionMetadata?: {
    apiName: 'joinVoxelNetwork';
    description: 'Admits a new node into the Voxelforge IPFS/IPNS network, assigning an IPNS key and activation status.';
    displayName: 'Join Voxel Network';
    modifiedEntities: {
      VoxelNode: {
        created: true;
        modified: false;
      };
    };
    parameters: joinVoxelNetwork.ParamsDefinition;
    rid: 'ri.action.join-voxel-network';
    status: 'ACTIVE';
    type: 'action';
    unsanitizedApiName: 'join-voxel-network';

    signatures: joinVoxelNetwork.Signatures;
  };
  apiName: 'joinVoxelNetwork';
  type: 'action';
  unsanitizedApiName: 'join-voxel-network';
  osdkMetadata: typeof $osdkMetadata;
}

export const joinVoxelNetwork: joinVoxelNetwork = {
  apiName: 'joinVoxelNetwork',
  type: 'action',
  unsanitizedApiName: 'join-voxel-network',
  osdkMetadata: $osdkMetadata,
};
