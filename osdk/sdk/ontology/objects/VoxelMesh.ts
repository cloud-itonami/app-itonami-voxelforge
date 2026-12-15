import type { PropertyDef as $PropertyDef } from '@osdk/client';
import { $osdkMetadata } from '../../OntologyMetadata.js';
import type { $ExpectedClientVersion } from '../../OntologyMetadata.js';
import type { RenderPipeline } from './RenderPipeline.js';
import type { ContractTestSuite } from './ContractTestSuite.js';
import type {
  PropertyKeys as $PropertyKeys,
  ObjectTypeDefinition as $ObjectTypeDefinition,
  ObjectMetadata as $ObjectMetadata,
} from '@osdk/client';
import type {
  ObjectSet as $ObjectSet,
  Osdk as $Osdk,
  OsdkObject as $OsdkObject,
  PropertyValueWireToClient as $PropType,
  SingleLinkAccessor as $SingleLinkAccessor,
} from '@osdk/client';

export namespace VoxelMesh {
  export type PropertyKeys =
    | 'boundingVolume'
    | 'createdAt'
    | 'egressPermitted'
    | 'entityId'
    | 'executionMode'
    | 'governanceStatus'
    | 'isActive'
    | 'meshName'
    | 'updatedAt'
    | 'validationDigest'
    | 'voxelCount';

  export interface Links {
    readonly renderedMeshes: RenderPipeline.ObjectSet;
    readonly validatingSuite: $SingleLinkAccessor<ContractTestSuite>;
  }

  export interface Props {
    /**
     *   property status: active
     *
     *   display name: 'BoundingVolume'
     */
    readonly boundingVolume: $PropType['double'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'CreatedAt'
     */
    readonly createdAt: $PropType['timestamp'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'EgressPermitted'
     */
    readonly egressPermitted: $PropType['boolean'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'EntityId'
     */
    readonly entityId: $PropType['string'];
    /**
     *   property status: active
     *
     *   display name: 'ExecutionMode'
     */
    readonly executionMode: $PropType['string'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'GovernanceStatus'
     */
    readonly governanceStatus: $PropType['string'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'IsActive'
     */
    readonly isActive: $PropType['boolean'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'MeshName'
     */
    readonly meshName: $PropType['string'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'UpdatedAt'
     */
    readonly updatedAt: $PropType['timestamp'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'ValidationDigest'
     */
    readonly validationDigest: $PropType['string'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'VoxelCount'
     */
    readonly voxelCount: $PropType['integer'] | undefined;
  }
  export type StrictProps = Props;

  export interface ObjectSet extends $ObjectSet<VoxelMesh, VoxelMesh.ObjectSet> {}

  export type OsdkInstance<
    OPTIONS extends never | '$rid' = never,
    K extends keyof VoxelMesh.Props = keyof VoxelMesh.Props,
  > = $Osdk.Instance<VoxelMesh, OPTIONS, K>;

  /** @deprecated use OsdkInstance */
  export type OsdkObject<
    OPTIONS extends never | '$rid' = never,
    K extends keyof VoxelMesh.Props = keyof VoxelMesh.Props,
  > = OsdkInstance<OPTIONS, K>;
}

export interface VoxelMesh extends $ObjectTypeDefinition {
  osdkMetadata: typeof $osdkMetadata;
  type: 'object';
  apiName: 'VoxelMesh';
  primaryKeyApiName: 'entityId';
  primaryKeyType: 'string';
  __DefinitionMetadata?: {
    objectSet: VoxelMesh.ObjectSet;
    props: VoxelMesh.Props;
    linksType: VoxelMesh.Links;
    strictProps: VoxelMesh.StrictProps;
    requiredProps: 'entityId';
    apiName: 'VoxelMesh';
    description: 'A three-dimensional voxel mesh artifact produced or consumed by the Voxelforge rendering pipeline.';
    displayName: 'Voxel Mesh';
    icon: {
      type: 'blueprint';
      color: '#2D72D2';
      name: 'cube';
    };
    implements: [];
    interfaceMap: {
      DomainGovernedArtifact: {};
    };
    inverseInterfaceMap: {
      DomainGovernedArtifact: {};
    };
    links: {
      renderedMeshes: $ObjectMetadata.Link<RenderPipeline, true>;
      validatingSuite: $ObjectMetadata.Link<ContractTestSuite, false>;
    };
    pluralDisplayName: '';
    primaryKeyApiName: 'entityId';
    primaryKeyType: 'string';
    properties: {
      /**
       *   property status: active
       *
       *   display name: 'BoundingVolume'
       */
      boundingVolume: $PropertyDef<'double', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'CreatedAt'
       */
      createdAt: $PropertyDef<'timestamp', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'EgressPermitted'
       */
      egressPermitted: $PropertyDef<'boolean', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'EntityId'
       */
      entityId: $PropertyDef<'string', 'non-nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'ExecutionMode'
       */
      executionMode: $PropertyDef<'string', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'GovernanceStatus'
       */
      governanceStatus: $PropertyDef<'string', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'IsActive'
       */
      isActive: $PropertyDef<'boolean', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'MeshName'
       */
      meshName: $PropertyDef<'string', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'UpdatedAt'
       */
      updatedAt: $PropertyDef<'timestamp', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'ValidationDigest'
       */
      validationDigest: $PropertyDef<'string', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'VoxelCount'
       */
      voxelCount: $PropertyDef<'integer', 'nullable', 'single'>;
    };
    rid: 'ri.VoxelMesh';
    status: 'ACTIVE';
    titleProperty: 'entityId';
    type: 'object';
    visibility: undefined;
  };
}

export const VoxelMesh = {
  type: 'object',
  apiName: 'VoxelMesh',
  osdkMetadata: $osdkMetadata,
  primaryKeyApiName: 'entityId',
  primaryKeyType: 'string',
  internalDoNotUseMetadata: {
    rid: 'ri.VoxelMesh',
  },
} satisfies VoxelMesh & { internalDoNotUseMetadata: { rid: string } } as VoxelMesh;
