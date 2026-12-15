import type {
  ActionDefinition,
  ActionMetadata,
  ActionParam,
  ActionReturnTypeForOptions,
  ApplyActionOptions,
  ApplyBatchActionOptions,
} from '@osdk/client';
import { $osdkMetadata } from '../../OntologyMetadata.js';

export namespace registerHeritageCultivar {
  // Represents the definition of the parameters for the action
  export type ParamsDefinition = {
    createdAt: {
      displayName: 'CreatedAt';
      multiplicity: false;
      nullable: false;
      type: 'timestamp';
    };
    cultivarName: {
      displayName: 'CultivarName';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    cultivationSuitability: {
      displayName: 'CultivationSuitability';
      multiplicity: false;
      nullable: true;
      type: 'string';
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
    heritageLineage: {
      displayName: 'HeritageLineage';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    isHeritageStrain: {
      displayName: 'IsHeritageStrain';
      multiplicity: false;
      nullable: true;
      type: 'boolean';
    };
    registrationDate: {
      displayName: 'RegistrationDate';
      multiplicity: false;
      nullable: true;
      type: 'timestamp';
    };
    thcContentPercent: {
      displayName: 'ThcContentPercent';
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
   * Registers a new hemp cultivar with low-THC classification and heritage lineage metadata, gated by charter compliance checks.
   */
  export interface Params {
    readonly createdAt: ActionParam.PrimitiveType<'timestamp'>;

    readonly cultivarName: ActionParam.PrimitiveType<'string'>;

    readonly cultivationSuitability?: ActionParam.PrimitiveType<'string'> | null;

    readonly egressPermitted: ActionParam.PrimitiveType<'boolean'>;

    readonly entityId: ActionParam.PrimitiveType<'string'>;

    readonly executionMode: ActionParam.PrimitiveType<'string'>;

    readonly governanceStatus: ActionParam.PrimitiveType<'string'>;

    readonly heritageLineage: ActionParam.PrimitiveType<'string'>;

    readonly isHeritageStrain?: ActionParam.PrimitiveType<'boolean'> | null;

    readonly registrationDate?: ActionParam.PrimitiveType<'timestamp'> | null;

    readonly thcContentPercent: ActionParam.PrimitiveType<'double'>;

    readonly updatedAt?: ActionParam.PrimitiveType<'timestamp'> | null;

    readonly validationDigest: ActionParam.PrimitiveType<'string'>;
  }

  // Represents a fqn of the action
  export interface Signatures {
    /**
     * Registers a new hemp cultivar with low-THC classification and heritage lineage metadata, gated by charter compliance checks.
     */
    applyAction<OP extends ApplyActionOptions>(
      args: registerHeritageCultivar.Params,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;

    batchApplyAction<OP extends ApplyBatchActionOptions>(
      args: ReadonlyArray<registerHeritageCultivar.Params>,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;
  }
}

/**
 * Registers a new hemp cultivar with low-THC classification and heritage lineage metadata, gated by charter compliance checks.
 *
 * **Note on null values:** _For optional parameters, explicitly providing a null value instead of undefined
 * can change the behavior of the applied action. If prefills are configured, null prevents them
 * from being applied. If a parameter modifies an object's property, null will clear the data from
 * the object, whereas undefined would not modify that property._
 * @param {ActionParam.PrimitiveType<"timestamp">} createdAt
 * @param {ActionParam.PrimitiveType<"string">} cultivarName
 * @param {ActionParam.PrimitiveType<"string">} [cultivationSuitability]
 * @param {ActionParam.PrimitiveType<"boolean">} egressPermitted
 * @param {ActionParam.PrimitiveType<"string">} entityId
 * @param {ActionParam.PrimitiveType<"string">} executionMode
 * @param {ActionParam.PrimitiveType<"string">} governanceStatus
 * @param {ActionParam.PrimitiveType<"string">} heritageLineage
 * @param {ActionParam.PrimitiveType<"boolean">} [isHeritageStrain]
 * @param {ActionParam.PrimitiveType<"timestamp">} [registrationDate]
 * @param {ActionParam.PrimitiveType<"double">} thcContentPercent
 * @param {ActionParam.PrimitiveType<"timestamp">} [updatedAt]
 * @param {ActionParam.PrimitiveType<"string">} validationDigest
 */
export interface registerHeritageCultivar extends ActionDefinition<registerHeritageCultivar.Signatures> {
  __DefinitionMetadata?: {
    apiName: 'registerHeritageCultivar';
    description: 'Registers a new hemp cultivar with low-THC classification and heritage lineage metadata, gated by charter compliance checks.';
    displayName: 'Register Heritage Cultivar';
    modifiedEntities: {
      HempCultivar: {
        created: true;
        modified: false;
      };
    };
    parameters: registerHeritageCultivar.ParamsDefinition;
    rid: 'ri.action.register-heritage-cultivar';
    status: 'ACTIVE';
    type: 'action';
    unsanitizedApiName: 'register-heritage-cultivar';

    signatures: registerHeritageCultivar.Signatures;
  };
  apiName: 'registerHeritageCultivar';
  type: 'action';
  unsanitizedApiName: 'register-heritage-cultivar';
  osdkMetadata: typeof $osdkMetadata;
}

export const registerHeritageCultivar: registerHeritageCultivar = {
  apiName: 'registerHeritageCultivar',
  type: 'action',
  unsanitizedApiName: 'register-heritage-cultivar',
  osdkMetadata: $osdkMetadata,
};
