import type { PropertyDef as $PropertyDef } from '@osdk/client';
import { $osdkMetadata } from '../../OntologyMetadata.js';
import type { $ExpectedClientVersion } from '../../OntologyMetadata.js';
import type { FiberProvenance } from './FiberProvenance.js';
import type { RitualArtifact } from './RitualArtifact.js';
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

export namespace RiteSupplyChain {
  export type PropertyKeys =
    | 'createdAt'
    | 'egressPermitted'
    | 'entityId'
    | 'executionMode'
    | 'governanceStatus'
    | 'isCeremoniallyApproved'
    | 'lastSupplyDate'
    | 'ritualCalendarEvent'
    | 'supplyPathwayName'
    | 'supplyVolume'
    | 'updatedAt'
    | 'validationDigest';

  export interface Links {
    readonly fiberProvenances: $SingleLinkAccessor<FiberProvenance>;
    readonly ritualArtifacts: $SingleLinkAccessor<RitualArtifact>;
  }

  export interface Props {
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
     *   display name: 'IsCeremoniallyApproved'
     */
    readonly isCeremoniallyApproved: $PropType['boolean'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'LastSupplyDate'
     */
    readonly lastSupplyDate: $PropType['timestamp'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'RitualCalendarEvent'
     */
    readonly ritualCalendarEvent: $PropType['string'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'SupplyPathwayName'
     */
    readonly supplyPathwayName: $PropType['string'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'SupplyVolume'
     */
    readonly supplyVolume: $PropType['integer'] | undefined;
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
  }
  export type StrictProps = Props;

  export interface ObjectSet extends $ObjectSet<RiteSupplyChain, RiteSupplyChain.ObjectSet> {}

  export type OsdkInstance<
    OPTIONS extends never | '$rid' = never,
    K extends keyof RiteSupplyChain.Props = keyof RiteSupplyChain.Props,
  > = $Osdk.Instance<RiteSupplyChain, OPTIONS, K>;

  /** @deprecated use OsdkInstance */
  export type OsdkObject<
    OPTIONS extends never | '$rid' = never,
    K extends keyof RiteSupplyChain.Props = keyof RiteSupplyChain.Props,
  > = OsdkInstance<OPTIONS, K>;
}

export interface RiteSupplyChain extends $ObjectTypeDefinition {
  osdkMetadata: typeof $osdkMetadata;
  type: 'object';
  apiName: 'RiteSupplyChain';
  primaryKeyApiName: 'entityId';
  primaryKeyType: 'string';
  __DefinitionMetadata?: {
    objectSet: RiteSupplyChain.ObjectSet;
    props: RiteSupplyChain.Props;
    linksType: RiteSupplyChain.Links;
    strictProps: RiteSupplyChain.StrictProps;
    requiredProps: 'entityId';
    apiName: 'RiteSupplyChain';
    description: 'A supply chain record for ritual hemp materials, connecting heritage records, ritual artifacts, and fiber provenance through ceremonial supply pathways.';
    displayName: 'Rite Supply Chain';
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
      fiberProvenances: $ObjectMetadata.Link<FiberProvenance, false>;
      ritualArtifacts: $ObjectMetadata.Link<RitualArtifact, false>;
    };
    pluralDisplayName: '';
    primaryKeyApiName: 'entityId';
    primaryKeyType: 'string';
    properties: {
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
       *   display name: 'IsCeremoniallyApproved'
       */
      isCeremoniallyApproved: $PropertyDef<'boolean', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'LastSupplyDate'
       */
      lastSupplyDate: $PropertyDef<'timestamp', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'RitualCalendarEvent'
       */
      ritualCalendarEvent: $PropertyDef<'string', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'SupplyPathwayName'
       */
      supplyPathwayName: $PropertyDef<'string', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'SupplyVolume'
       */
      supplyVolume: $PropertyDef<'integer', 'nullable', 'single'>;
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
    };
    rid: 'ri.RiteSupplyChain';
    status: 'ACTIVE';
    titleProperty: 'entityId';
    type: 'object';
    visibility: undefined;
  };
}

export const RiteSupplyChain = {
  type: 'object',
  apiName: 'RiteSupplyChain',
  osdkMetadata: $osdkMetadata,
  primaryKeyApiName: 'entityId',
  primaryKeyType: 'string',
  internalDoNotUseMetadata: {
    rid: 'ri.RiteSupplyChain',
  },
} satisfies RiteSupplyChain & { internalDoNotUseMetadata: { rid: string } } as RiteSupplyChain;
