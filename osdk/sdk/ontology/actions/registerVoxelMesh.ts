import type {
  ActionDefinition,
  ActionMetadata,
  ActionParam,
  ActionReturnTypeForOptions,
  ApplyActionOptions,
  ApplyBatchActionOptions,
} from '@osdk/client';
import { $osdkMetadata } from '../../OntologyMetadata.js';

export namespace registerVoxelMesh {
  // Represents the definition of the parameters for the action
  export type ParamsDefinition = {
    boundingVolume: {
      displayName: 'BoundingVolume';
      multiplicity: false;
      nullable: true;
      type: 'double';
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
    ipnsPath: {
      displayName: 'IpnsPath';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    meshCid: {
      displayName: 'MeshCid';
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
    registrationTimestamp: {
      displayName: 'RegistrationTimestamp';
      multiplicity: false;
      nullable: true;
      type: 'timestamp';
    };
    renderReady: {
      displayName: 'RenderReady';
      multiplicity: false;
      nullable: true;
      type: 'boolean';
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
    voxelCount: {
      displayName: 'VoxelCount';
      multiplicity: false;
      nullable: false;
      type: 'integer';
    };
  };

  /**
   * Registers a new voxel mesh artifact on the network, computing its CID and initial render-readiness status.
   */
  export interface Params {
    readonly boundingVolume?: ActionParam.PrimitiveType<'double'> | null;

    readonly canonicalTargetId?: ActionParam.PrimitiveType<'string'> | null;

    readonly createdAt: ActionParam.PrimitiveType<'timestamp'>;

    readonly egressPermitted: ActionParam.PrimitiveType<'boolean'>;

    readonly entityId: ActionParam.PrimitiveType<'string'>;

    readonly executionMode: ActionParam.PrimitiveType<'string'>;

    readonly governanceStatus: ActionParam.PrimitiveType<'string'>;

    readonly ipnsPath: ActionParam.PrimitiveType<'string'>;

    readonly meshCid: ActionParam.PrimitiveType<'string'>;

    readonly ontologyVerificationState?: ActionParam.PrimitiveType<'string'> | null;

    readonly registrationTimestamp?: ActionParam.PrimitiveType<'timestamp'> | null;

    readonly renderReady?: ActionParam.PrimitiveType<'boolean'> | null;

    readonly repositoryAnchorId?: ActionParam.PrimitiveType<'string'> | null;

    readonly updatedAt?: ActionParam.PrimitiveType<'timestamp'> | null;

    readonly validationDigest: ActionParam.PrimitiveType<'string'>;

    readonly voxelCount: ActionParam.PrimitiveType<'integer'>;
  }

  // Represents a fqn of the action
  export interface Signatures {
    /**
     * Registers a new voxel mesh artifact on the network, computing its CID and initial render-readiness status.
     */
    applyAction<OP extends ApplyActionOptions>(
      args: registerVoxelMesh.Params,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;

    batchApplyAction<OP extends ApplyBatchActionOptions>(
      args: ReadonlyArray<registerVoxelMesh.Params>,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;
  }
}

/**
 * Registers a new voxel mesh artifact on the network, computing its CID and initial render-readiness status.
 *
 * **Note on null values:** _For optional parameters, explicitly providing a null value instead of undefined
 * can change the behavior of the applied action. If prefills are configured, null prevents them
 * from being applied. If a parameter modifies an object's property, null will clear the data from
 * the object, whereas undefined would not modify that property._
 * @param {ActionParam.PrimitiveType<"double">} [boundingVolume]
 * @param {ActionParam.PrimitiveType<"string">} [canonicalTargetId]
 * @param {ActionParam.PrimitiveType<"timestamp">} createdAt
 * @param {ActionParam.PrimitiveType<"boolean">} egressPermitted
 * @param {ActionParam.PrimitiveType<"string">} entityId
 * @param {ActionParam.PrimitiveType<"string">} executionMode
 * @param {ActionParam.PrimitiveType<"string">} governanceStatus
 * @param {ActionParam.PrimitiveType<"string">} ipnsPath
 * @param {ActionParam.PrimitiveType<"string">} meshCid
 * @param {ActionParam.PrimitiveType<"string">} [ontologyVerificationState]
 * @param {ActionParam.PrimitiveType<"timestamp">} [registrationTimestamp]
 * @param {ActionParam.PrimitiveType<"boolean">} [renderReady]
 * @param {ActionParam.PrimitiveType<"string">} [repositoryAnchorId]
 * @param {ActionParam.PrimitiveType<"timestamp">} [updatedAt]
 * @param {ActionParam.PrimitiveType<"string">} validationDigest
 * @param {ActionParam.PrimitiveType<"integer">} voxelCount
 */
export interface registerVoxelMesh extends ActionDefinition<registerVoxelMesh.Signatures> {
  __DefinitionMetadata?: {
    apiName: 'registerVoxelMesh';
    description: 'Registers a new voxel mesh artifact on the network, computing its CID and initial render-readiness status.';
    displayName: 'Register Voxel Mesh';
    modifiedEntities: {
      VoxelMesh: {
        created: true;
        modified: false;
      };
    };
    parameters: registerVoxelMesh.ParamsDefinition;
    rid: 'ri.action.register-voxel-mesh';
    status: 'ACTIVE';
    type: 'action';
    unsanitizedApiName: 'register-voxel-mesh';

    signatures: registerVoxelMesh.Signatures;
  };
  apiName: 'registerVoxelMesh';
  type: 'action';
  unsanitizedApiName: 'register-voxel-mesh';
  osdkMetadata: typeof $osdkMetadata;
}

export const registerVoxelMesh: registerVoxelMesh = {
  apiName: 'registerVoxelMesh',
  type: 'action',
  unsanitizedApiName: 'register-voxel-mesh',
  osdkMetadata: $osdkMetadata,
};
