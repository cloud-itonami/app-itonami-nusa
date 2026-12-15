import type {
  ActionDefinition,
  ActionMetadata,
  ActionParam,
  ActionReturnTypeForOptions,
  ApplyActionOptions,
  ApplyBatchActionOptions,
} from '@osdk/client';
import { $osdkMetadata } from '../../OntologyMetadata.js';

export namespace approveRiteSupplyPathway {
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
    isCeremoniallyApproved: {
      displayName: 'IsCeremoniallyApproved';
      multiplicity: false;
      nullable: true;
      type: 'boolean';
    };
    lastSupplyDate: {
      displayName: 'LastSupplyDate';
      multiplicity: false;
      nullable: true;
      type: 'timestamp';
    };
    ritualCalendarEvent: {
      displayName: 'RitualCalendarEvent';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    supplyPathwayName: {
      displayName: 'SupplyPathwayName';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    supplyVolume: {
      displayName: 'SupplyVolume';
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
   * Approves a ceremonial supply pathway for use, validating charter compliance and linking to approved ritual artifacts and fiber provenances.
   */
  export interface Params {
    readonly createdAt: ActionParam.PrimitiveType<'timestamp'>;

    readonly egressPermitted: ActionParam.PrimitiveType<'boolean'>;

    readonly entityId: ActionParam.PrimitiveType<'string'>;

    readonly executionMode: ActionParam.PrimitiveType<'string'>;

    readonly governanceStatus: ActionParam.PrimitiveType<'string'>;

    readonly isCeremoniallyApproved?: ActionParam.PrimitiveType<'boolean'> | null;

    readonly lastSupplyDate?: ActionParam.PrimitiveType<'timestamp'> | null;

    readonly ritualCalendarEvent: ActionParam.PrimitiveType<'string'>;

    readonly supplyPathwayName: ActionParam.PrimitiveType<'string'>;

    readonly supplyVolume: ActionParam.PrimitiveType<'integer'>;

    readonly updatedAt?: ActionParam.PrimitiveType<'timestamp'> | null;

    readonly validationDigest: ActionParam.PrimitiveType<'string'>;
  }

  // Represents a fqn of the action
  export interface Signatures {
    /**
     * Approves a ceremonial supply pathway for use, validating charter compliance and linking to approved ritual artifacts and fiber provenances.
     */
    applyAction<OP extends ApplyActionOptions>(
      args: approveRiteSupplyPathway.Params,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;

    batchApplyAction<OP extends ApplyBatchActionOptions>(
      args: ReadonlyArray<approveRiteSupplyPathway.Params>,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;
  }
}

/**
 * Approves a ceremonial supply pathway for use, validating charter compliance and linking to approved ritual artifacts and fiber provenances.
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
 * @param {ActionParam.PrimitiveType<"boolean">} [isCeremoniallyApproved]
 * @param {ActionParam.PrimitiveType<"timestamp">} [lastSupplyDate]
 * @param {ActionParam.PrimitiveType<"string">} ritualCalendarEvent
 * @param {ActionParam.PrimitiveType<"string">} supplyPathwayName
 * @param {ActionParam.PrimitiveType<"integer">} supplyVolume
 * @param {ActionParam.PrimitiveType<"timestamp">} [updatedAt]
 * @param {ActionParam.PrimitiveType<"string">} validationDigest
 */
export interface approveRiteSupplyPathway extends ActionDefinition<approveRiteSupplyPathway.Signatures> {
  __DefinitionMetadata?: {
    apiName: 'approveRiteSupplyPathway';
    description: 'Approves a ceremonial supply pathway for use, validating charter compliance and linking to approved ritual artifacts and fiber provenances.';
    displayName: 'Approve Rite Supply Pathway';
    modifiedEntities: {
      RiteSupplyChain: {
        created: true;
        modified: false;
      };
    };
    parameters: approveRiteSupplyPathway.ParamsDefinition;
    rid: 'ri.action.approve-rite-supply-pathway';
    status: 'ACTIVE';
    type: 'action';
    unsanitizedApiName: 'approve-rite-supply-pathway';

    signatures: approveRiteSupplyPathway.Signatures;
  };
  apiName: 'approveRiteSupplyPathway';
  type: 'action';
  unsanitizedApiName: 'approve-rite-supply-pathway';
  osdkMetadata: typeof $osdkMetadata;
}

export const approveRiteSupplyPathway: approveRiteSupplyPathway = {
  apiName: 'approveRiteSupplyPathway',
  type: 'action',
  unsanitizedApiName: 'approve-rite-supply-pathway',
  osdkMetadata: $osdkMetadata,
};
