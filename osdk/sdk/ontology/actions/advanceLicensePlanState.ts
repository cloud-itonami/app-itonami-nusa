import type {
  ActionDefinition,
  ActionMetadata,
  ActionParam,
  ActionReturnTypeForOptions,
  ApplyActionOptions,
  ApplyBatchActionOptions,
} from '@osdk/client';
import { $osdkMetadata } from '../../OntologyMetadata.js';

export namespace advanceLicensePlanState {
  // Represents the definition of the parameters for the action
  export type ParamsDefinition = {
    charterComplianceStatus: {
      displayName: 'CharterComplianceStatus';
      multiplicity: false;
      nullable: false;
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
    filingStatus: {
      displayName: 'FilingStatus';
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
    isCharterClean: {
      displayName: 'IsCharterClean';
      multiplicity: false;
      nullable: true;
      type: 'boolean';
    };
    licenseTier: {
      displayName: 'LicenseTier';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    planStartDate: {
      displayName: 'PlanStartDate';
      multiplicity: false;
      nullable: true;
      type: 'timestamp';
    };
    stateMachineState: {
      displayName: 'StateMachineState';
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
   * Transitions the cultivation license plan state machine to the next state, enforcing charter gates and signature requirements.
   */
  export interface Params {
    readonly charterComplianceStatus: ActionParam.PrimitiveType<'string'>;

    readonly createdAt: ActionParam.PrimitiveType<'timestamp'>;

    readonly egressPermitted: ActionParam.PrimitiveType<'boolean'>;

    readonly entityId: ActionParam.PrimitiveType<'string'>;

    readonly executionMode: ActionParam.PrimitiveType<'string'>;

    readonly filingStatus: ActionParam.PrimitiveType<'string'>;

    readonly governanceStatus: ActionParam.PrimitiveType<'string'>;

    readonly isCharterClean?: ActionParam.PrimitiveType<'boolean'> | null;

    readonly licenseTier: ActionParam.PrimitiveType<'string'>;

    readonly planStartDate?: ActionParam.PrimitiveType<'timestamp'> | null;

    readonly stateMachineState?: ActionParam.PrimitiveType<'string'> | null;

    readonly updatedAt?: ActionParam.PrimitiveType<'timestamp'> | null;

    readonly validationDigest: ActionParam.PrimitiveType<'string'>;
  }

  // Represents a fqn of the action
  export interface Signatures {
    /**
     * Transitions the cultivation license plan state machine to the next state, enforcing charter gates and signature requirements.
     */
    applyAction<OP extends ApplyActionOptions>(
      args: advanceLicensePlanState.Params,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;

    batchApplyAction<OP extends ApplyBatchActionOptions>(
      args: ReadonlyArray<advanceLicensePlanState.Params>,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;
  }
}

/**
 * Transitions the cultivation license plan state machine to the next state, enforcing charter gates and signature requirements.
 *
 * **Note on null values:** _For optional parameters, explicitly providing a null value instead of undefined
 * can change the behavior of the applied action. If prefills are configured, null prevents them
 * from being applied. If a parameter modifies an object's property, null will clear the data from
 * the object, whereas undefined would not modify that property._
 * @param {ActionParam.PrimitiveType<"string">} charterComplianceStatus
 * @param {ActionParam.PrimitiveType<"timestamp">} createdAt
 * @param {ActionParam.PrimitiveType<"boolean">} egressPermitted
 * @param {ActionParam.PrimitiveType<"string">} entityId
 * @param {ActionParam.PrimitiveType<"string">} executionMode
 * @param {ActionParam.PrimitiveType<"string">} filingStatus
 * @param {ActionParam.PrimitiveType<"string">} governanceStatus
 * @param {ActionParam.PrimitiveType<"boolean">} [isCharterClean]
 * @param {ActionParam.PrimitiveType<"string">} licenseTier
 * @param {ActionParam.PrimitiveType<"timestamp">} [planStartDate]
 * @param {ActionParam.PrimitiveType<"string">} [stateMachineState]
 * @param {ActionParam.PrimitiveType<"timestamp">} [updatedAt]
 * @param {ActionParam.PrimitiveType<"string">} validationDigest
 */
export interface advanceLicensePlanState extends ActionDefinition<advanceLicensePlanState.Signatures> {
  __DefinitionMetadata?: {
    apiName: 'advanceLicensePlanState';
    description: 'Transitions the cultivation license plan state machine to the next state, enforcing charter gates and signature requirements.';
    displayName: 'Advance License Plan State';
    modifiedEntities: {
      CultivationLicensePlan: {
        created: true;
        modified: false;
      };
    };
    parameters: advanceLicensePlanState.ParamsDefinition;
    rid: 'ri.action.advance-license-plan-state';
    status: 'ACTIVE';
    type: 'action';
    unsanitizedApiName: 'advance-license-plan-state';

    signatures: advanceLicensePlanState.Signatures;
  };
  apiName: 'advanceLicensePlanState';
  type: 'action';
  unsanitizedApiName: 'advance-license-plan-state';
  osdkMetadata: typeof $osdkMetadata;
}

export const advanceLicensePlanState: advanceLicensePlanState = {
  apiName: 'advanceLicensePlanState',
  type: 'action',
  unsanitizedApiName: 'advance-license-plan-state',
  osdkMetadata: $osdkMetadata,
};
