import type {
  ActionDefinition,
  ActionMetadata,
  ActionParam,
  ActionReturnTypeForOptions,
  ApplyActionOptions,
  ApplyBatchActionOptions,
} from '@osdk/client';
import { $osdkMetadata } from '../../OntologyMetadata.js';

export namespace catalogRitualArtifact {
  // Represents the definition of the parameters for the action
  export type ParamsDefinition = {
    artifactName: {
      displayName: 'ArtifactName';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    ceremonialContext: {
      displayName: 'CeremonialContext';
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
    creationDate: {
      displayName: 'CreationDate';
      multiplicity: false;
      nullable: true;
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
    isCeremoniallyActive: {
      displayName: 'IsCeremoniallyActive';
      multiplicity: false;
      nullable: true;
      type: 'boolean';
    };
    materialProvenance: {
      displayName: 'MaterialProvenance';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    ritualFunction: {
      displayName: 'RitualFunction';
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
  };

  /**
   * Creates a new ritual artifact catalog entry with provenance, ceremonial context, and heritage record linkage.
   */
  export interface Params {
    readonly artifactName: ActionParam.PrimitiveType<'string'>;

    readonly ceremonialContext?: ActionParam.PrimitiveType<'string'> | null;

    readonly createdAt: ActionParam.PrimitiveType<'timestamp'>;

    readonly creationDate?: ActionParam.PrimitiveType<'timestamp'> | null;

    readonly egressPermitted: ActionParam.PrimitiveType<'boolean'>;

    readonly entityId: ActionParam.PrimitiveType<'string'>;

    readonly executionMode: ActionParam.PrimitiveType<'string'>;

    readonly governanceStatus: ActionParam.PrimitiveType<'string'>;

    readonly isCeremoniallyActive?: ActionParam.PrimitiveType<'boolean'> | null;

    readonly materialProvenance: ActionParam.PrimitiveType<'string'>;

    readonly ritualFunction: ActionParam.PrimitiveType<'string'>;

    readonly updatedAt?: ActionParam.PrimitiveType<'timestamp'> | null;

    readonly validationDigest: ActionParam.PrimitiveType<'string'>;
  }

  // Represents a fqn of the action
  export interface Signatures {
    /**
     * Creates a new ritual artifact catalog entry with provenance, ceremonial context, and heritage record linkage.
     */
    applyAction<OP extends ApplyActionOptions>(
      args: catalogRitualArtifact.Params,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;

    batchApplyAction<OP extends ApplyBatchActionOptions>(
      args: ReadonlyArray<catalogRitualArtifact.Params>,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;
  }
}

/**
 * Creates a new ritual artifact catalog entry with provenance, ceremonial context, and heritage record linkage.
 *
 * **Note on null values:** _For optional parameters, explicitly providing a null value instead of undefined
 * can change the behavior of the applied action. If prefills are configured, null prevents them
 * from being applied. If a parameter modifies an object's property, null will clear the data from
 * the object, whereas undefined would not modify that property._
 * @param {ActionParam.PrimitiveType<"string">} artifactName
 * @param {ActionParam.PrimitiveType<"string">} [ceremonialContext]
 * @param {ActionParam.PrimitiveType<"timestamp">} createdAt
 * @param {ActionParam.PrimitiveType<"timestamp">} [creationDate]
 * @param {ActionParam.PrimitiveType<"boolean">} egressPermitted
 * @param {ActionParam.PrimitiveType<"string">} entityId
 * @param {ActionParam.PrimitiveType<"string">} executionMode
 * @param {ActionParam.PrimitiveType<"string">} governanceStatus
 * @param {ActionParam.PrimitiveType<"boolean">} [isCeremoniallyActive]
 * @param {ActionParam.PrimitiveType<"string">} materialProvenance
 * @param {ActionParam.PrimitiveType<"string">} ritualFunction
 * @param {ActionParam.PrimitiveType<"timestamp">} [updatedAt]
 * @param {ActionParam.PrimitiveType<"string">} validationDigest
 */
export interface catalogRitualArtifact extends ActionDefinition<catalogRitualArtifact.Signatures> {
  __DefinitionMetadata?: {
    apiName: 'catalogRitualArtifact';
    description: 'Creates a new ritual artifact catalog entry with provenance, ceremonial context, and heritage record linkage.';
    displayName: 'Catalog Ritual Artifact';
    modifiedEntities: {
      RitualArtifact: {
        created: true;
        modified: false;
      };
    };
    parameters: catalogRitualArtifact.ParamsDefinition;
    rid: 'ri.action.catalog-ritual-artifact';
    status: 'ACTIVE';
    type: 'action';
    unsanitizedApiName: 'catalog-ritual-artifact';

    signatures: catalogRitualArtifact.Signatures;
  };
  apiName: 'catalogRitualArtifact';
  type: 'action';
  unsanitizedApiName: 'catalog-ritual-artifact';
  osdkMetadata: typeof $osdkMetadata;
}

export const catalogRitualArtifact: catalogRitualArtifact = {
  apiName: 'catalogRitualArtifact',
  type: 'action',
  unsanitizedApiName: 'catalog-ritual-artifact',
  osdkMetadata: $osdkMetadata,
};
