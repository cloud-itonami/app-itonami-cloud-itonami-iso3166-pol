import type {
  ActionDefinition,
  ActionMetadata,
  ActionParam,
  ActionReturnTypeForOptions,
  ApplyActionOptions,
  ApplyBatchActionOptions,
} from '@osdk/client';
import { $osdkMetadata } from '../../OntologyMetadata.js';

export namespace deactivateComplianceGovernor {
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
    governorId: {
      displayName: 'GovernorId';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    isOperational: {
      displayName: 'IsOperational';
      multiplicity: false;
      nullable: false;
      type: 'boolean';
    };
    jurisdictionIso3: {
      displayName: 'JurisdictionIso3';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    lastAuditLedgerEntry: {
      displayName: 'LastAuditLedgerEntry';
      multiplicity: false;
      nullable: true;
      type: 'timestamp';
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
   * Sets the governor to non-operational status, halting all automated compliance checks and phase transitions for the jurisdiction.
   */
  export interface Params {
    readonly createdAt: ActionParam.PrimitiveType<'timestamp'>;

    readonly egressPermitted: ActionParam.PrimitiveType<'boolean'>;

    readonly entityId: ActionParam.PrimitiveType<'string'>;

    readonly executionMode: ActionParam.PrimitiveType<'string'>;

    readonly governanceStatus: ActionParam.PrimitiveType<'string'>;

    readonly governorId: ActionParam.PrimitiveType<'string'>;

    readonly isOperational: ActionParam.PrimitiveType<'boolean'>;

    readonly jurisdictionIso3: ActionParam.PrimitiveType<'string'>;

    readonly lastAuditLedgerEntry?: ActionParam.PrimitiveType<'timestamp'> | null;

    readonly updatedAt?: ActionParam.PrimitiveType<'timestamp'> | null;

    readonly validationDigest: ActionParam.PrimitiveType<'string'>;
  }

  // Represents a fqn of the action
  export interface Signatures {
    /**
     * Sets the governor to non-operational status, halting all automated compliance checks and phase transitions for the jurisdiction.
     */
    applyAction<OP extends ApplyActionOptions>(
      args: deactivateComplianceGovernor.Params,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;

    batchApplyAction<OP extends ApplyBatchActionOptions>(
      args: ReadonlyArray<deactivateComplianceGovernor.Params>,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;
  }
}

/**
 * Sets the governor to non-operational status, halting all automated compliance checks and phase transitions for the jurisdiction.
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
 * @param {ActionParam.PrimitiveType<"string">} governorId
 * @param {ActionParam.PrimitiveType<"boolean">} isOperational
 * @param {ActionParam.PrimitiveType<"string">} jurisdictionIso3
 * @param {ActionParam.PrimitiveType<"timestamp">} [lastAuditLedgerEntry]
 * @param {ActionParam.PrimitiveType<"timestamp">} [updatedAt]
 * @param {ActionParam.PrimitiveType<"string">} validationDigest
 */
export interface deactivateComplianceGovernor extends ActionDefinition<deactivateComplianceGovernor.Signatures> {
  __DefinitionMetadata?: {
    apiName: 'deactivateComplianceGovernor';
    description: 'Sets the governor to non-operational status, halting all automated compliance checks and phase transitions for the jurisdiction.';
    displayName: 'Deactivate Compliance Governor';
    modifiedEntities: {
      ComplianceGovernor: {
        created: true;
        modified: false;
      };
    };
    parameters: deactivateComplianceGovernor.ParamsDefinition;
    rid: 'ri.action.deactivate-compliance-governor';
    status: 'ACTIVE';
    type: 'action';
    unsanitizedApiName: 'deactivate-compliance-governor';

    signatures: deactivateComplianceGovernor.Signatures;
  };
  apiName: 'deactivateComplianceGovernor';
  type: 'action';
  unsanitizedApiName: 'deactivate-compliance-governor';
  osdkMetadata: typeof $osdkMetadata;
}

export const deactivateComplianceGovernor: deactivateComplianceGovernor = {
  apiName: 'deactivateComplianceGovernor',
  type: 'action',
  unsanitizedApiName: 'deactivate-compliance-governor',
  osdkMetadata: $osdkMetadata,
};
