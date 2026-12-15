import type {
  ActionDefinition,
  ActionMetadata,
  ActionParam,
  ActionReturnTypeForOptions,
  ApplyActionOptions,
  ApplyBatchActionOptions,
} from '@osdk/client';
import { $osdkMetadata } from '../../OntologyMetadata.js';

export namespace verifyNipTaxNumber {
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
    entityName: {
      displayName: 'EntityName';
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
    isNipVerified: {
      displayName: 'IsNipVerified';
      multiplicity: false;
      nullable: true;
      type: 'boolean';
    };
    nipNumber: {
      displayName: 'NipNumber';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    registrationDate: {
      displayName: 'RegistrationDate';
      multiplicity: false;
      nullable: true;
      type: 'timestamp';
    };
    registryEntryId: {
      displayName: 'RegistryEntryId';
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
   * Checks the entity's NIP (tax identification number) against the Polish tax registry and updates the isNipVerified flag accordingly.
   */
  export interface Params {
    readonly createdAt: ActionParam.PrimitiveType<'timestamp'>;

    readonly egressPermitted: ActionParam.PrimitiveType<'boolean'>;

    readonly entityId: ActionParam.PrimitiveType<'string'>;

    readonly entityName: ActionParam.PrimitiveType<'string'>;

    readonly executionMode: ActionParam.PrimitiveType<'string'>;

    readonly governanceStatus: ActionParam.PrimitiveType<'string'>;

    readonly isNipVerified?: ActionParam.PrimitiveType<'boolean'> | null;

    readonly nipNumber: ActionParam.PrimitiveType<'string'>;

    readonly registrationDate?: ActionParam.PrimitiveType<'timestamp'> | null;

    readonly registryEntryId: ActionParam.PrimitiveType<'string'>;

    readonly updatedAt?: ActionParam.PrimitiveType<'timestamp'> | null;

    readonly validationDigest: ActionParam.PrimitiveType<'string'>;
  }

  // Represents a fqn of the action
  export interface Signatures {
    /**
     * Checks the entity's NIP (tax identification number) against the Polish tax registry and updates the isNipVerified flag accordingly.
     */
    applyAction<OP extends ApplyActionOptions>(
      args: verifyNipTaxNumber.Params,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;

    batchApplyAction<OP extends ApplyBatchActionOptions>(
      args: ReadonlyArray<verifyNipTaxNumber.Params>,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;
  }
}

/**
 * Checks the entity's NIP (tax identification number) against the Polish tax registry and updates the isNipVerified flag accordingly.
 *
 * **Note on null values:** _For optional parameters, explicitly providing a null value instead of undefined
 * can change the behavior of the applied action. If prefills are configured, null prevents them
 * from being applied. If a parameter modifies an object's property, null will clear the data from
 * the object, whereas undefined would not modify that property._
 * @param {ActionParam.PrimitiveType<"timestamp">} createdAt
 * @param {ActionParam.PrimitiveType<"boolean">} egressPermitted
 * @param {ActionParam.PrimitiveType<"string">} entityId
 * @param {ActionParam.PrimitiveType<"string">} entityName
 * @param {ActionParam.PrimitiveType<"string">} executionMode
 * @param {ActionParam.PrimitiveType<"string">} governanceStatus
 * @param {ActionParam.PrimitiveType<"boolean">} [isNipVerified]
 * @param {ActionParam.PrimitiveType<"string">} nipNumber
 * @param {ActionParam.PrimitiveType<"timestamp">} [registrationDate]
 * @param {ActionParam.PrimitiveType<"string">} registryEntryId
 * @param {ActionParam.PrimitiveType<"timestamp">} [updatedAt]
 * @param {ActionParam.PrimitiveType<"string">} validationDigest
 */
export interface verifyNipTaxNumber extends ActionDefinition<verifyNipTaxNumber.Signatures> {
  __DefinitionMetadata?: {
    apiName: 'verifyNipTaxNumber';
    description: "Checks the entity's NIP (tax identification number) against the Polish tax registry and updates the isNipVerified flag accordingly.";
    displayName: 'Verify NIP Tax Number';
    modifiedEntities: {
      RegistryEntry: {
        created: true;
        modified: false;
      };
    };
    parameters: verifyNipTaxNumber.ParamsDefinition;
    rid: 'ri.action.verify-nip-tax-number';
    status: 'ACTIVE';
    type: 'action';
    unsanitizedApiName: 'verify-nip-tax-number';

    signatures: verifyNipTaxNumber.Signatures;
  };
  apiName: 'verifyNipTaxNumber';
  type: 'action';
  unsanitizedApiName: 'verify-nip-tax-number';
  osdkMetadata: typeof $osdkMetadata;
}

export const verifyNipTaxNumber: verifyNipTaxNumber = {
  apiName: 'verifyNipTaxNumber',
  type: 'action',
  unsanitizedApiName: 'verify-nip-tax-number',
  osdkMetadata: $osdkMetadata,
};
