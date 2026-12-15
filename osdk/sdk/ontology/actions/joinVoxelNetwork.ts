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
    isOnline: {
      displayName: 'IsOnline';
      multiplicity: false;
      nullable: true;
      type: 'boolean';
    };
    joinedAt: {
      displayName: 'JoinedAt';
      multiplicity: false;
      nullable: true;
      type: 'timestamp';
    };
    nodeAddress: {
      displayName: 'NodeAddress';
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
    storageCapacity: {
      displayName: 'StorageCapacity';
      multiplicity: false;
      nullable: false;
      type: 'integer';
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
   * Adds a new IPFS node to the Voxelforge distributed publication network with capacity and address metadata.
   */
  export interface Params {
    readonly createdAt: ActionParam.PrimitiveType<'timestamp'>;

    readonly egressPermitted: ActionParam.PrimitiveType<'boolean'>;

    readonly entityId: ActionParam.PrimitiveType<'string'>;

    readonly executionMode: ActionParam.PrimitiveType<'string'>;

    readonly governanceStatus: ActionParam.PrimitiveType<'string'>;

    readonly isOnline?: ActionParam.PrimitiveType<'boolean'> | null;

    readonly joinedAt?: ActionParam.PrimitiveType<'timestamp'> | null;

    readonly nodeAddress: ActionParam.PrimitiveType<'string'>;

    readonly nodeName: ActionParam.PrimitiveType<'string'>;

    readonly storageCapacity: ActionParam.PrimitiveType<'integer'>;

    readonly updatedAt?: ActionParam.PrimitiveType<'timestamp'> | null;

    readonly validationDigest: ActionParam.PrimitiveType<'string'>;
  }

  // Represents a fqn of the action
  export interface Signatures {
    /**
     * Adds a new IPFS node to the Voxelforge distributed publication network with capacity and address metadata.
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
 * Adds a new IPFS node to the Voxelforge distributed publication network with capacity and address metadata.
 *
 * **Note on null values:** _For optional parameters, explicitly providing a null value instead of undefined
 * can change the behavior of the applied action. If prefills are configured, null prevents them
 * from being applied. If a parameter modifies an object's property, null will clear the data from
 * the object, whereas undefined would not modify that property._
 * @param {ActionParam.PrimitiveType<"timestamp">} createdAt
 * @param {ActionParam.PrimitiveType<"boolean">} egressPermitted
 * @param {ActionParam.PrimitiveType<"string">} entityId
 * @param {ActionParam.PrimitiveType<"string">} executionMode
 * @param {ActionParam.PrimitiveType<"string">} governanceStatus
 * @param {ActionParam.PrimitiveType<"boolean">} [isOnline]
 * @param {ActionParam.PrimitiveType<"timestamp">} [joinedAt]
 * @param {ActionParam.PrimitiveType<"string">} nodeAddress
 * @param {ActionParam.PrimitiveType<"string">} nodeName
 * @param {ActionParam.PrimitiveType<"integer">} storageCapacity
 * @param {ActionParam.PrimitiveType<"timestamp">} [updatedAt]
 * @param {ActionParam.PrimitiveType<"string">} validationDigest
 */
export interface joinVoxelNetwork extends ActionDefinition<joinVoxelNetwork.Signatures> {
  __DefinitionMetadata?: {
    apiName: 'joinVoxelNetwork';
    description: 'Adds a new IPFS node to the Voxelforge distributed publication network with capacity and address metadata.';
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
