import type {
  ActionDefinition,
  ActionMetadata,
  ActionParam,
  ActionReturnTypeForOptions,
  ApplyActionOptions,
  ApplyBatchActionOptions,
} from '@osdk/client';
import { $osdkMetadata } from '../../OntologyMetadata.js';

export namespace ingestHeritageRecord {
  // Represents the definition of the parameters for the action
  export type ParamsDefinition = {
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
    crossReferenceCount: {
      displayName: 'CrossReferenceCount';
      multiplicity: false;
      nullable: true;
      type: 'integer';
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
    historicalPeriod: {
      displayName: 'HistoricalPeriod';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    ingestionDate: {
      displayName: 'IngestionDate';
      multiplicity: false;
      nullable: false;
      type: 'timestamp';
    };
    ingestionStatus: {
      displayName: 'IngestionStatus';
      multiplicity: false;
      nullable: true;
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
    sourceArchive: {
      displayName: 'SourceArchive';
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
   * Ingests a new heritage record from an external archive source, validating historical period classification and cross-reference integrity.
   */
  export interface Params {
    readonly canonicalTargetId?: ActionParam.PrimitiveType<'string'> | null;

    readonly createdAt: ActionParam.PrimitiveType<'timestamp'>;

    readonly crossReferenceCount?: ActionParam.PrimitiveType<'integer'> | null;

    readonly egressPermitted: ActionParam.PrimitiveType<'boolean'>;

    readonly entityId: ActionParam.PrimitiveType<'string'>;

    readonly executionMode: ActionParam.PrimitiveType<'string'>;

    readonly governanceStatus: ActionParam.PrimitiveType<'string'>;

    readonly historicalPeriod: ActionParam.PrimitiveType<'string'>;

    readonly ingestionDate: ActionParam.PrimitiveType<'timestamp'>;

    readonly ingestionStatus?: ActionParam.PrimitiveType<'string'> | null;

    readonly ontologyVerificationState?: ActionParam.PrimitiveType<'string'> | null;

    readonly repositoryAnchorId?: ActionParam.PrimitiveType<'string'> | null;

    readonly sourceArchive: ActionParam.PrimitiveType<'string'>;

    readonly updatedAt?: ActionParam.PrimitiveType<'timestamp'> | null;

    readonly validationDigest: ActionParam.PrimitiveType<'string'>;
  }

  // Represents a fqn of the action
  export interface Signatures {
    /**
     * Ingests a new heritage record from an external archive source, validating historical period classification and cross-reference integrity.
     */
    applyAction<OP extends ApplyActionOptions>(
      args: ingestHeritageRecord.Params,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;

    batchApplyAction<OP extends ApplyBatchActionOptions>(
      args: ReadonlyArray<ingestHeritageRecord.Params>,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;
  }
}

/**
 * Ingests a new heritage record from an external archive source, validating historical period classification and cross-reference integrity.
 *
 * **Note on null values:** _For optional parameters, explicitly providing a null value instead of undefined
 * can change the behavior of the applied action. If prefills are configured, null prevents them
 * from being applied. If a parameter modifies an object's property, null will clear the data from
 * the object, whereas undefined would not modify that property._
 * @param {ActionParam.PrimitiveType<"string">} [canonicalTargetId]
 * @param {ActionParam.PrimitiveType<"timestamp">} createdAt
 * @param {ActionParam.PrimitiveType<"integer">} [crossReferenceCount]
 * @param {ActionParam.PrimitiveType<"boolean">} egressPermitted
 * @param {ActionParam.PrimitiveType<"string">} entityId
 * @param {ActionParam.PrimitiveType<"string">} executionMode
 * @param {ActionParam.PrimitiveType<"string">} governanceStatus
 * @param {ActionParam.PrimitiveType<"string">} historicalPeriod
 * @param {ActionParam.PrimitiveType<"timestamp">} ingestionDate
 * @param {ActionParam.PrimitiveType<"string">} [ingestionStatus]
 * @param {ActionParam.PrimitiveType<"string">} [ontologyVerificationState]
 * @param {ActionParam.PrimitiveType<"string">} [repositoryAnchorId]
 * @param {ActionParam.PrimitiveType<"string">} sourceArchive
 * @param {ActionParam.PrimitiveType<"timestamp">} [updatedAt]
 * @param {ActionParam.PrimitiveType<"string">} validationDigest
 */
export interface ingestHeritageRecord extends ActionDefinition<ingestHeritageRecord.Signatures> {
  __DefinitionMetadata?: {
    apiName: 'ingestHeritageRecord';
    description: 'Ingests a new heritage record from an external archive source, validating historical period classification and cross-reference integrity.';
    displayName: 'Ingest Heritage Record';
    modifiedEntities: {
      HeritageRecord: {
        created: true;
        modified: false;
      };
    };
    parameters: ingestHeritageRecord.ParamsDefinition;
    rid: 'ri.action.ingest-heritage-record';
    status: 'ACTIVE';
    type: 'action';
    unsanitizedApiName: 'ingest-heritage-record';

    signatures: ingestHeritageRecord.Signatures;
  };
  apiName: 'ingestHeritageRecord';
  type: 'action';
  unsanitizedApiName: 'ingest-heritage-record';
  osdkMetadata: typeof $osdkMetadata;
}

export const ingestHeritageRecord: ingestHeritageRecord = {
  apiName: 'ingestHeritageRecord',
  type: 'action',
  unsanitizedApiName: 'ingest-heritage-record',
  osdkMetadata: $osdkMetadata,
};
