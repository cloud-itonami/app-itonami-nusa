import type {
  ActionDefinition,
  ActionMetadata,
  ActionParam,
  ActionReturnTypeForOptions,
  ApplyActionOptions,
  ApplyBatchActionOptions,
} from '@osdk/client';
import { $osdkMetadata } from '../../OntologyMetadata.js';

export namespace verifyFiberProvenanceChain {
  // Represents the definition of the parameters for the action
  export type ParamsDefinition = {
    canonicalTargetId: {
      displayName: 'CanonicalTargetId';
      multiplicity: false;
      nullable: true;
      type: 'string';
    };
    chainVerified: {
      displayName: 'ChainVerified';
      multiplicity: false;
      nullable: false;
      type: 'boolean';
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
    lastVerifiedAt: {
      displayName: 'LastVerifiedAt';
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
    originPrefecture: {
      displayName: 'OriginPrefecture';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    processingStage: {
      displayName: 'ProcessingStage';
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
    verificationDigest: {
      displayName: 'VerificationDigest';
      multiplicity: false;
      nullable: true;
      type: 'string';
    };
  };

  /**
   * Executes cryptographic verification of the full fiber provenance chain, updating the verification digest and chain status.
   */
  export interface Params {
    readonly canonicalTargetId?: ActionParam.PrimitiveType<'string'> | null;

    readonly chainVerified: ActionParam.PrimitiveType<'boolean'>;

    readonly createdAt: ActionParam.PrimitiveType<'timestamp'>;

    readonly egressPermitted: ActionParam.PrimitiveType<'boolean'>;

    readonly entityId: ActionParam.PrimitiveType<'string'>;

    readonly executionMode: ActionParam.PrimitiveType<'string'>;

    readonly governanceStatus: ActionParam.PrimitiveType<'string'>;

    readonly lastVerifiedAt?: ActionParam.PrimitiveType<'timestamp'> | null;

    readonly ontologyVerificationState?: ActionParam.PrimitiveType<'string'> | null;

    readonly originPrefecture: ActionParam.PrimitiveType<'string'>;

    readonly processingStage: ActionParam.PrimitiveType<'string'>;

    readonly repositoryAnchorId?: ActionParam.PrimitiveType<'string'> | null;

    readonly updatedAt?: ActionParam.PrimitiveType<'timestamp'> | null;

    readonly validationDigest: ActionParam.PrimitiveType<'string'>;

    readonly verificationDigest?: ActionParam.PrimitiveType<'string'> | null;
  }

  // Represents a fqn of the action
  export interface Signatures {
    /**
     * Executes cryptographic verification of the full fiber provenance chain, updating the verification digest and chain status.
     */
    applyAction<OP extends ApplyActionOptions>(
      args: verifyFiberProvenanceChain.Params,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;

    batchApplyAction<OP extends ApplyBatchActionOptions>(
      args: ReadonlyArray<verifyFiberProvenanceChain.Params>,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;
  }
}

/**
 * Executes cryptographic verification of the full fiber provenance chain, updating the verification digest and chain status.
 *
 * **Note on null values:** _For optional parameters, explicitly providing a null value instead of undefined
 * can change the behavior of the applied action. If prefills are configured, null prevents them
 * from being applied. If a parameter modifies an object's property, null will clear the data from
 * the object, whereas undefined would not modify that property._
 * @param {ActionParam.PrimitiveType<"string">} [canonicalTargetId]
 * @param {ActionParam.PrimitiveType<"boolean">} chainVerified
 * @param {ActionParam.PrimitiveType<"timestamp">} createdAt
 * @param {ActionParam.PrimitiveType<"boolean">} egressPermitted
 * @param {ActionParam.PrimitiveType<"string">} entityId
 * @param {ActionParam.PrimitiveType<"string">} executionMode
 * @param {ActionParam.PrimitiveType<"string">} governanceStatus
 * @param {ActionParam.PrimitiveType<"timestamp">} [lastVerifiedAt]
 * @param {ActionParam.PrimitiveType<"string">} [ontologyVerificationState]
 * @param {ActionParam.PrimitiveType<"string">} originPrefecture
 * @param {ActionParam.PrimitiveType<"string">} processingStage
 * @param {ActionParam.PrimitiveType<"string">} [repositoryAnchorId]
 * @param {ActionParam.PrimitiveType<"timestamp">} [updatedAt]
 * @param {ActionParam.PrimitiveType<"string">} validationDigest
 * @param {ActionParam.PrimitiveType<"string">} [verificationDigest]
 */
export interface verifyFiberProvenanceChain extends ActionDefinition<verifyFiberProvenanceChain.Signatures> {
  __DefinitionMetadata?: {
    apiName: 'verifyFiberProvenanceChain';
    description: 'Executes cryptographic verification of the full fiber provenance chain, updating the verification digest and chain status.';
    displayName: 'Verify Fiber Provenance Chain';
    modifiedEntities: {
      FiberProvenance: {
        created: true;
        modified: false;
      };
    };
    parameters: verifyFiberProvenanceChain.ParamsDefinition;
    rid: 'ri.action.verify-fiber-provenance-chain';
    status: 'ACTIVE';
    type: 'action';
    unsanitizedApiName: 'verify-fiber-provenance-chain';

    signatures: verifyFiberProvenanceChain.Signatures;
  };
  apiName: 'verifyFiberProvenanceChain';
  type: 'action';
  unsanitizedApiName: 'verify-fiber-provenance-chain';
  osdkMetadata: typeof $osdkMetadata;
}

export const verifyFiberProvenanceChain: verifyFiberProvenanceChain = {
  apiName: 'verifyFiberProvenanceChain',
  type: 'action',
  unsanitizedApiName: 'verify-fiber-provenance-chain',
  osdkMetadata: $osdkMetadata,
};
