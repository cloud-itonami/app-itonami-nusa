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
    approvalGatePassed: {
      displayName: 'ApprovalGatePassed';
      multiplicity: false;
      nullable: false;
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
    expectedFulfillmentDate: {
      displayName: 'ExpectedFulfillmentDate';
      multiplicity: false;
      nullable: true;
      type: 'timestamp';
    };
    governanceStatus: {
      displayName: 'GovernanceStatus';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    initiationDate: {
      displayName: 'InitiationDate';
      multiplicity: false;
      nullable: true;
      type: 'timestamp';
    };
    ontologyVerificationState: {
      displayName: 'OntologyVerificationState';
      multiplicity: false;
      nullable: true;
      type: 'string';
    };
    pathwayState: {
      displayName: 'PathwayState';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    repositoryAnchorId: {
      displayName: 'RepositoryAnchorId';
      multiplicity: false;
      nullable: true;
      type: 'string';
    };
    supplyVolumeGrams: {
      displayName: 'SupplyVolumeGrams';
      multiplicity: false;
      nullable: false;
      type: 'double';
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
   * Approves a rite supply pathway after verifying charter-clean compliance, egress posture, and cultivation license plan alignment.
   */
  export interface Params {
    readonly approvalGatePassed: ActionParam.PrimitiveType<'boolean'>;

    readonly canonicalTargetId?: ActionParam.PrimitiveType<'string'> | null;

    readonly createdAt: ActionParam.PrimitiveType<'timestamp'>;

    readonly egressPermitted: ActionParam.PrimitiveType<'boolean'>;

    readonly entityId: ActionParam.PrimitiveType<'string'>;

    readonly executionMode: ActionParam.PrimitiveType<'string'>;

    readonly expectedFulfillmentDate?: ActionParam.PrimitiveType<'timestamp'> | null;

    readonly governanceStatus: ActionParam.PrimitiveType<'string'>;

    readonly initiationDate?: ActionParam.PrimitiveType<'timestamp'> | null;

    readonly ontologyVerificationState?: ActionParam.PrimitiveType<'string'> | null;

    readonly pathwayState: ActionParam.PrimitiveType<'string'>;

    readonly repositoryAnchorId?: ActionParam.PrimitiveType<'string'> | null;

    readonly supplyVolumeGrams: ActionParam.PrimitiveType<'double'>;

    readonly updatedAt?: ActionParam.PrimitiveType<'timestamp'> | null;

    readonly validationDigest: ActionParam.PrimitiveType<'string'>;
  }

  // Represents a fqn of the action
  export interface Signatures {
    /**
     * Approves a rite supply pathway after verifying charter-clean compliance, egress posture, and cultivation license plan alignment.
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
 * Approves a rite supply pathway after verifying charter-clean compliance, egress posture, and cultivation license plan alignment.
 *
 * **Note on null values:** _For optional parameters, explicitly providing a null value instead of undefined
 * can change the behavior of the applied action. If prefills are configured, null prevents them
 * from being applied. If a parameter modifies an object's property, null will clear the data from
 * the object, whereas undefined would not modify that property._
 * @param {ActionParam.PrimitiveType<"boolean">} approvalGatePassed
 * @param {ActionParam.PrimitiveType<"string">} [canonicalTargetId]
 * @param {ActionParam.PrimitiveType<"timestamp">} createdAt
 * @param {ActionParam.PrimitiveType<"boolean">} egressPermitted
 * @param {ActionParam.PrimitiveType<"string">} entityId
 * @param {ActionParam.PrimitiveType<"string">} executionMode
 * @param {ActionParam.PrimitiveType<"timestamp">} [expectedFulfillmentDate]
 * @param {ActionParam.PrimitiveType<"string">} governanceStatus
 * @param {ActionParam.PrimitiveType<"timestamp">} [initiationDate]
 * @param {ActionParam.PrimitiveType<"string">} [ontologyVerificationState]
 * @param {ActionParam.PrimitiveType<"string">} pathwayState
 * @param {ActionParam.PrimitiveType<"string">} [repositoryAnchorId]
 * @param {ActionParam.PrimitiveType<"double">} supplyVolumeGrams
 * @param {ActionParam.PrimitiveType<"timestamp">} [updatedAt]
 * @param {ActionParam.PrimitiveType<"string">} validationDigest
 */
export interface approveRiteSupplyPathway extends ActionDefinition<approveRiteSupplyPathway.Signatures> {
  __DefinitionMetadata?: {
    apiName: 'approveRiteSupplyPathway';
    description: 'Approves a rite supply pathway after verifying charter-clean compliance, egress posture, and cultivation license plan alignment.';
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
