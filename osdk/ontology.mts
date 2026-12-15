import {
  defineCreateObjectAction,
  defineInterface,
  defineLink,
  defineObject,
  defineSharedPropertyType,
} from "@osdk/maker";

const str = () => ({ type: "string" as const });
const int = () => ({ type: "integer" as const });
const dbl = () => ({ type: "double" as const });
const bool = () => ({ type: "boolean" as const });
const ts = () => ({ type: "timestamp" as const });

const oneOf = (values: readonly string[]) => ({
  type: "oneOf" as const,
  oneOf: values.map((value) => ({
    label: value,
    value: { type: "string" as const, string: value },
  })),
});

const reqStr = () => ({ customParameterType: "string" as const, required: true });
const reqInt = () => ({ customParameterType: "integer" as const, required: true });
const reqDbl = () => ({ customParameterType: "double" as const, required: true });
const reqBool = () => ({ customParameterType: "boolean" as const, required: true });
const reqTs = () => ({ customParameterType: "timestamp" as const, required: true });
const reqChoice = (values: readonly string[]) => ({
  customParameterType: "string" as const,
  required: true,
  allowedValues: oneOf(values),
});

export const sptValidationDigest = defineSharedPropertyType({
  apiName: "validationDigest",
  displayName: "Validation Digest",
  type: "string",
  description: "SHA-256 digest binding VALIDATE_ONLY admission to VALIDATE_AND_EXECUTE.",
});
export const sptExecutionMode = defineSharedPropertyType({
  apiName: "executionMode",
  displayName: "Execution Mode",
  type: "string",
  description: "Palantir OSDK governed execution mode.",
});
export const sptEgressPermitted = defineSharedPropertyType({
  apiName: "egressPermitted",
  displayName: "Egress Permitted",
  type: "boolean",
  description: "Green-Cross ADR-2608130100 egress posture (false by default).",
});
export const sptGovernanceStatus = defineSharedPropertyType({
  apiName: "governanceStatus",
  displayName: "Governance Status",
  type: "string",
  description: "Fail-closed OSDK governance state.",
});

export const domainGovernedArtifact = defineInterface({
  apiName: "DomainGovernedArtifact",
  displayName: "DomainGovernedArtifact",
  description: "Common governed interface for cloud-itonami/app-itonami-cloud-itonami-iso3166-cog under ADR-2608130100 and ADR-0093.",
  properties: {
    validationDigest: sptValidationDigest,
    executionMode: sptExecutionMode,
    egressPermitted: sptEgressPermitted,
    governanceStatus: sptGovernanceStatus,
  },
});

const interfaceMapping = [
  {
    implements: domainGovernedArtifact,
    propertyMapping: [
      { interfaceProperty: "validationDigest", mapsTo: "validationDigest" },
      { interfaceProperty: "executionMode", mapsTo: "executionMode" },
      { interfaceProperty: "egressPermitted", mapsTo: "egressPermitted" },
      { interfaceProperty: "governanceStatus", mapsTo: "governanceStatus" },
    ],
  },
];

export const objFilingProposal = defineObject({
  apiName: "FilingProposal",
  displayName: "Filing Proposal",
  pluralDisplayName: "Filing Proposals",
  description: "A proposal for a jurisdiction assessment, filing draft, or filing submit that must cite an official source and pass all governor checks.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    proposalType: str(),
    citedSourceUrl: str(),
    submittedAt: ts(),
    governorApproved: bool(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objEvidenceDocument = defineObject({
  apiName: "EvidenceDocument",
  displayName: "Evidence Document",
  pluralDisplayName: "Evidence Documents",
  description: "A compliance evidence artifact such as RCCM registration, NIU tax ID, or ARMP exclusion-list confirmation required before filing.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    documentType: str(),
    issuingAuthority: str(),
    issuedAt: ts(),
    isOnFile: bool(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objProcurementTender = defineObject({
  apiName: "ProcurementTender",
  displayName: "Procurement Tender",
  pluralDisplayName: "Procurement Tenders",
  description: "A public-sector procurement tender under the Congolese Code des Marchés Publics (Décret n° 2009-156) with statutory ceiling validation.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    tenderReference: str(),
    estimatedValue: dbl(),
    statutoryCeiling: dbl(),
    ceilingExceeded: bool(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objAuditLedgerEntry = defineObject({
  apiName: "AuditLedgerEntry",
  displayName: "Audit Ledger Entry",
  pluralDisplayName: "Audit Ledger Entrys",
  description: "An append-only immutable record in the audit ledger capturing governor decisions, state transitions, and compliance outcomes.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    eventKind: str(),
    recordedAt: ts(),
    checkResult: str(),
    isImmutable: bool(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objJurisdictionAssessment = defineObject({
  apiName: "JurisdictionAssessment",
  displayName: "Jurisdiction Assessment",
  pluralDisplayName: "Jurisdiction Assessments",
  description: "An assessment of a foreign entity's eligibility to participate in Congolese public-sector procurement under OHADA and national law.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    foreignEntityName: str(),
    countryOfOrigin: str(),
    assessedAt: ts(),
    isEligible: bool(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objComplianceGovernorCheck = defineObject({
  apiName: "ComplianceGovernorCheck",
  displayName: "Compliance Governor Check",
  pluralDisplayName: "Compliance Governor Checks",
  description: "A single hard, human-unoverridable governor check execution record within the Market-Entry Compliance Governor pipeline.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    checkName: str(),
    checkOrder: int(),
    executedAt: ts(),
    passed: bool(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const linkFilingProposalRequiresEvidence = defineLink({
  apiName: "filingProposalRequiresEvidence",
  one: {
    object: objFilingProposal,
    metadata: {
      apiName: "requiredEvidenceDocuments",
      displayName: "requiredEvidenceDocuments",
      pluralDisplayName: "requiredEvidenceDocuments",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objEvidenceDocument,
    metadata: {
      apiName: "supportingProposal",
      displayName: "supportingProposal",
      pluralDisplayName: "supportingProposal",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "entityId",
});

export const linkFilingProposalForTender = defineLink({
  apiName: "filingProposalForTender",
  one: {
    object: objFilingProposal,
    metadata: {
      apiName: "relatedTenders",
      displayName: "relatedTenders",
      pluralDisplayName: "relatedTenders",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objProcurementTender,
    metadata: {
      apiName: "filingProposals",
      displayName: "filingProposals",
      pluralDisplayName: "filingProposals",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "entityId",
});

export const linkAuditLedgerRecordsProposal = defineLink({
  apiName: "auditLedgerRecordsProposal",
  one: {
    object: objAuditLedgerEntry,
    metadata: {
      apiName: "recordedProposals",
      displayName: "recordedProposals",
      pluralDisplayName: "recordedProposals",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objFilingProposal,
    metadata: {
      apiName: "auditEntries",
      displayName: "auditEntries",
      pluralDisplayName: "auditEntries",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "entityId",
});

export const linkJurisdictionAssessmentYieldsProposal = defineLink({
  apiName: "jurisdictionAssessmentYieldsProposal",
  one: {
    object: objJurisdictionAssessment,
    metadata: {
      apiName: "resultingProposals",
      displayName: "resultingProposals",
      pluralDisplayName: "resultingProposals",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objFilingProposal,
    metadata: {
      apiName: "sourceAssessment",
      displayName: "sourceAssessment",
      pluralDisplayName: "sourceAssessment",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "entityId",
});

export const linkGovernorCheckAuditsProposal = defineLink({
  apiName: "governorCheckAuditsProposal",
  one: {
    object: objComplianceGovernorCheck,
    metadata: {
      apiName: "auditedProposals",
      displayName: "auditedProposals",
      pluralDisplayName: "auditedProposals",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objFilingProposal,
    metadata: {
      apiName: "governorChecks",
      displayName: "governorChecks",
      pluralDisplayName: "governorChecks",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "entityId",
});

export const actionSubmitFilingProposal = defineCreateObjectAction({
  objectType: objFilingProposal,
  apiName: "submit-filing-proposal",
  displayName: "Submit Filing Proposal",
  description: "Creates a new filing proposal requiring spec-basis citation and triggers the full governor check pipeline.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    proposalType: reqStr(),
    citedSourceUrl: reqStr(),
    submittedAt: reqTs(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});

export const actionValidateStatutoryCeiling = defineCreateObjectAction({
  objectType: objProcurementTender,
  apiName: "validate-statutory-ceiling",
  displayName: "Validate Statutory Ceiling",
  description: "Runs the flagship statutory ceiling validation check against the Congolese Code des Marchés Publics thresholds.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    tenderReference: reqStr(),
    estimatedValue: reqDbl(),
    statutoryCeiling: reqDbl(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});

export const actionRecordAuditEntry = defineCreateObjectAction({
  objectType: objAuditLedgerEntry,
  apiName: "record-audit-entry",
  displayName: "Record Audit Ledger Entry",
  description: "Appends an immutable entry to the audit ledger capturing a governor decision or state transition.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    eventKind: reqStr(),
    recordedAt: reqTs(),
    checkResult: reqStr(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});

export const actionPerformJurisdictionAssessment = defineCreateObjectAction({
  objectType: objJurisdictionAssessment,
  apiName: "perform-jurisdiction-assessment",
  displayName: "Perform Jurisdiction Assessment",
  description: "Initiates a jurisdiction eligibility assessment for a foreign entity seeking Congolese public-sector participation.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    foreignEntityName: reqStr(),
    countryOfOrigin: reqStr(),
    assessedAt: reqTs(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});

export const actionConfirmEvidenceOnFile = defineCreateObjectAction({
  objectType: objEvidenceDocument,
  apiName: "confirm-evidence-on-file",
  displayName: "Confirm Evidence On File",
  description: "Marks an evidence document as confirmed on file, satisfying the evidence-checklist completeness governor check.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    documentType: reqStr(),
    issuingAuthority: reqStr(),
    issuedAt: reqTs(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});
