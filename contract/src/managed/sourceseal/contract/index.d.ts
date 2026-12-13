import type * as __compactRuntime from '@midnight-ntwrk/compact-runtime';

export enum CertStatus { active = 0, recalled = 1 }

export type QaReport = { readings: bigint[];
                         intervalMinutes: bigint;
                         defectBps: bigint
                       };

export type Attestation = { domain: Uint8Array;
                            lotHash: Uint8Array;
                            supplier: Uint8Array;
                            validUntil: bigint;
                            report: QaReport
                          };

export type Certificate = { qaCommitment: Uint8Array;
                            ownerTag: Uint8Array;
                            policyVersion: bigint;
                            epoch: bigint;
                            validUntil: bigint;
                            status: CertStatus
                          };

export type Witnesses<PS> = {
  regulatorSecretKey(context: __compactRuntime.WitnessContext<Ledger, PS>): [PS, Uint8Array];
  supplierSecretKey(context: __compactRuntime.WitnessContext<Ledger, PS>): [PS, Uint8Array];
  supplierMembershipPath(context: __compactRuntime.WitnessContext<Ledger, PS>,
                         commitment_0: Uint8Array): [PS, { leaf: Uint8Array,
                                                           path: { sibling: { field: bigint
                                                                            },
                                                                   goes_left: boolean
                                                                 }[]
                                                         }];
  attestorMembershipPath(context: __compactRuntime.WitnessContext<Ledger, PS>,
                         commitment_0: Uint8Array): [PS, { leaf: Uint8Array,
                                                           path: { sibling: { field: bigint
                                                                            },
                                                                   goes_left: boolean
                                                                 }[]
                                                         }];
  lotReport(context: __compactRuntime.WitnessContext<Ledger, PS>,
            lotHash_0: Uint8Array): [PS, QaReport];
  lotSalt(context: __compactRuntime.WitnessContext<Ledger, PS>,
          lotHash_0: Uint8Array): [PS, Uint8Array];
  lotValidUntil(context: __compactRuntime.WitnessContext<Ledger, PS>,
                lotHash_0: Uint8Array): [PS, bigint];
  lotAttestorKey(context: __compactRuntime.WitnessContext<Ledger, PS>,
                 lotHash_0: Uint8Array): [PS, __compactRuntime.Secp256r1Point];
  lotAttestorSignature(context: __compactRuntime.WitnessContext<Ledger, PS>,
                       lotHash_0: Uint8Array): [PS, { r: bigint, s: bigint }];
  newRegulatorSecretKey(context: __compactRuntime.WitnessContext<Ledger, PS>): [PS, Uint8Array];
}

export type ImpureCircuits<PS> = {
  approveSupplier(context: __compactRuntime.CircuitContext<PS>,
                  commitment_0: Uint8Array): Promise<__compactRuntime.CircuitResults<PS, []>>;
  approveAttestor(context: __compactRuntime.CircuitContext<PS>,
                  commitment_0: Uint8Array): Promise<__compactRuntime.CircuitResults<PS, []>>;
  updatePolicy(context: __compactRuntime.CircuitContext<PS>,
               maxExcursion_0: bigint,
               maxDefect_0: bigint,
               minTemp_0: bigint,
               maxTemp_0: bigint,
               minSupplierSet_0: bigint): Promise<__compactRuntime.CircuitResults<PS, []>>;
  rotateSupplierSet(context: __compactRuntime.CircuitContext<PS>,
                    invalidatePast_0: boolean): Promise<__compactRuntime.CircuitResults<PS, []>>;
  rotateAttestorSet(context: __compactRuntime.CircuitContext<PS>,
                    invalidatePast_0: boolean): Promise<__compactRuntime.CircuitResults<PS, []>>;
  proposeRegulator(context: __compactRuntime.CircuitContext<PS>): Promise<__compactRuntime.CircuitResults<PS, []>>;
  acceptRegulator(context: __compactRuntime.CircuitContext<PS>): Promise<__compactRuntime.CircuitResults<PS, []>>;
  recallBatch(context: __compactRuntime.CircuitContext<PS>,
              batchRef_0: Uint8Array): Promise<__compactRuntime.CircuitResults<PS, []>>;
  certifyBatch(context: __compactRuntime.CircuitContext<PS>,
               batchRef_0: Uint8Array): Promise<__compactRuntime.CircuitResults<PS, []>>;
  discloseBatchReport(context: __compactRuntime.CircuitContext<PS>,
                      batchRef_0: Uint8Array): Promise<__compactRuntime.CircuitResults<PS, []>>;
  isCertified(context: __compactRuntime.CircuitContext<PS>,
              batchRef_0: Uint8Array): Promise<__compactRuntime.CircuitResults<PS, boolean>>;
}

export type ProvableCircuits<PS> = {
  approveSupplier(context: __compactRuntime.CircuitContext<PS>,
                  commitment_0: Uint8Array): Promise<__compactRuntime.CircuitResults<PS, []>>;
  approveAttestor(context: __compactRuntime.CircuitContext<PS>,
                  commitment_0: Uint8Array): Promise<__compactRuntime.CircuitResults<PS, []>>;
  updatePolicy(context: __compactRuntime.CircuitContext<PS>,
               maxExcursion_0: bigint,
               maxDefect_0: bigint,
               minTemp_0: bigint,
               maxTemp_0: bigint,
               minSupplierSet_0: bigint): Promise<__compactRuntime.CircuitResults<PS, []>>;
  rotateSupplierSet(context: __compactRuntime.CircuitContext<PS>,
                    invalidatePast_0: boolean): Promise<__compactRuntime.CircuitResults<PS, []>>;
  rotateAttestorSet(context: __compactRuntime.CircuitContext<PS>,
                    invalidatePast_0: boolean): Promise<__compactRuntime.CircuitResults<PS, []>>;
  proposeRegulator(context: __compactRuntime.CircuitContext<PS>): Promise<__compactRuntime.CircuitResults<PS, []>>;
  acceptRegulator(context: __compactRuntime.CircuitContext<PS>): Promise<__compactRuntime.CircuitResults<PS, []>>;
  recallBatch(context: __compactRuntime.CircuitContext<PS>,
              batchRef_0: Uint8Array): Promise<__compactRuntime.CircuitResults<PS, []>>;
  certifyBatch(context: __compactRuntime.CircuitContext<PS>,
               batchRef_0: Uint8Array): Promise<__compactRuntime.CircuitResults<PS, []>>;
  discloseBatchReport(context: __compactRuntime.CircuitContext<PS>,
                      batchRef_0: Uint8Array): Promise<__compactRuntime.CircuitResults<PS, []>>;
  isCertified(context: __compactRuntime.CircuitContext<PS>,
              batchRef_0: Uint8Array): Promise<__compactRuntime.CircuitResults<PS, boolean>>;
}

export type PureCircuits = {
  regulatorPublicKey(sk_0: Uint8Array): Uint8Array;
  supplierCommitment(sk_0: Uint8Array): Uint8Array;
  attestorCommitment(pk_0: __compactRuntime.Secp256r1Point): Uint8Array;
  lotHashOf(batchRef_0: Uint8Array): Uint8Array;
  ownerTag(sk_0: Uint8Array, lotHash_0: Uint8Array): Uint8Array;
  qaCommitment(report_0: QaReport, salt_0: Uint8Array): Uint8Array;
  attestationDigest(lotHash_0: Uint8Array,
                    supplier_0: Uint8Array,
                    validUntil_0: bigint,
                    report_0: QaReport): Uint8Array;
  excursionMinutes(report_0: QaReport, lo_0: bigint, hi_0: bigint): bigint;
}

export type Circuits<PS> = {
  regulatorPublicKey(context: __compactRuntime.CircuitContext<PS>,
                     sk_0: Uint8Array): Promise<__compactRuntime.CircuitResults<PS, Uint8Array>>;
  supplierCommitment(context: __compactRuntime.CircuitContext<PS>,
                     sk_0: Uint8Array): Promise<__compactRuntime.CircuitResults<PS, Uint8Array>>;
  attestorCommitment(context: __compactRuntime.CircuitContext<PS>,
                     pk_0: __compactRuntime.Secp256r1Point): Promise<__compactRuntime.CircuitResults<PS, Uint8Array>>;
  lotHashOf(context: __compactRuntime.CircuitContext<PS>, batchRef_0: Uint8Array): Promise<__compactRuntime.CircuitResults<PS, Uint8Array>>;
  ownerTag(context: __compactRuntime.CircuitContext<PS>,
           sk_0: Uint8Array,
           lotHash_0: Uint8Array): Promise<__compactRuntime.CircuitResults<PS, Uint8Array>>;
  qaCommitment(context: __compactRuntime.CircuitContext<PS>,
               report_0: QaReport,
               salt_0: Uint8Array): Promise<__compactRuntime.CircuitResults<PS, Uint8Array>>;
  attestationDigest(context: __compactRuntime.CircuitContext<PS>,
                    lotHash_0: Uint8Array,
                    supplier_0: Uint8Array,
                    validUntil_0: bigint,
                    report_0: QaReport): Promise<__compactRuntime.CircuitResults<PS, Uint8Array>>;
  excursionMinutes(context: __compactRuntime.CircuitContext<PS>,
                   report_0: QaReport,
                   lo_0: bigint,
                   hi_0: bigint): Promise<__compactRuntime.CircuitResults<PS, bigint>>;
  approveSupplier(context: __compactRuntime.CircuitContext<PS>,
                  commitment_0: Uint8Array): Promise<__compactRuntime.CircuitResults<PS, []>>;
  approveAttestor(context: __compactRuntime.CircuitContext<PS>,
                  commitment_0: Uint8Array): Promise<__compactRuntime.CircuitResults<PS, []>>;
  updatePolicy(context: __compactRuntime.CircuitContext<PS>,
               maxExcursion_0: bigint,
               maxDefect_0: bigint,
               minTemp_0: bigint,
               maxTemp_0: bigint,
               minSupplierSet_0: bigint): Promise<__compactRuntime.CircuitResults<PS, []>>;
  rotateSupplierSet(context: __compactRuntime.CircuitContext<PS>,
                    invalidatePast_0: boolean): Promise<__compactRuntime.CircuitResults<PS, []>>;
  rotateAttestorSet(context: __compactRuntime.CircuitContext<PS>,
                    invalidatePast_0: boolean): Promise<__compactRuntime.CircuitResults<PS, []>>;
  proposeRegulator(context: __compactRuntime.CircuitContext<PS>): Promise<__compactRuntime.CircuitResults<PS, []>>;
  acceptRegulator(context: __compactRuntime.CircuitContext<PS>): Promise<__compactRuntime.CircuitResults<PS, []>>;
  recallBatch(context: __compactRuntime.CircuitContext<PS>,
              batchRef_0: Uint8Array): Promise<__compactRuntime.CircuitResults<PS, []>>;
  certifyBatch(context: __compactRuntime.CircuitContext<PS>,
               batchRef_0: Uint8Array): Promise<__compactRuntime.CircuitResults<PS, []>>;
  discloseBatchReport(context: __compactRuntime.CircuitContext<PS>,
                      batchRef_0: Uint8Array): Promise<__compactRuntime.CircuitResults<PS, []>>;
  isCertified(context: __compactRuntime.CircuitContext<PS>,
              batchRef_0: Uint8Array): Promise<__compactRuntime.CircuitResults<PS, boolean>>;
}

export type Ledger = {
  readonly regulator: Uint8Array;
  readonly pendingRegulator: Uint8Array;
  readonly handoverOpen: boolean;
  readonly maxExcursionMinutes: bigint;
  readonly maxDefectBps: bigint;
  readonly minTempDeci: bigint;
  readonly maxTempDeci: bigint;
  readonly minSuppliers: bigint;
  readonly policyVersion: bigint;
  readonly epoch: bigint;
  readonly minAcceptedEpoch: bigint;
  approvedSuppliers: {
    isFull(): boolean;
    checkRoot(rt_0: { field: bigint }): boolean;
    root(): __compactRuntime.MerkleTreeDigest;
    firstFree(): bigint;
    pathForLeaf(index_0: bigint, leaf_0: Uint8Array): __compactRuntime.MerkleTreePath<Uint8Array>;
    findPathForLeaf(leaf_0: Uint8Array): __compactRuntime.MerkleTreePath<Uint8Array> | undefined;
    history(): Iterator<__compactRuntime.MerkleTreeDigest>
  };
  readonly supplierCount: bigint;
  approvedAttestors: {
    isFull(): boolean;
    checkRoot(rt_0: { field: bigint }): boolean;
    root(): __compactRuntime.MerkleTreeDigest;
    firstFree(): bigint;
    pathForLeaf(index_0: bigint, leaf_0: Uint8Array): __compactRuntime.MerkleTreePath<Uint8Array>;
    findPathForLeaf(leaf_0: Uint8Array): __compactRuntime.MerkleTreePath<Uint8Array> | undefined;
    history(): Iterator<__compactRuntime.MerkleTreeDigest>
  };
  readonly attestorCount: bigint;
  certificates: {
    isEmpty(): boolean;
    size(): bigint;
    member(key_0: Uint8Array): boolean;
    lookup(key_0: Uint8Array): Certificate;
    [Symbol.iterator](): Iterator<[Uint8Array, Certificate]>
  };
  readonly certifiedCount: bigint;
  disclosedReports: {
    isEmpty(): boolean;
    size(): bigint;
    member(key_0: Uint8Array): boolean;
    lookup(key_0: Uint8Array): QaReport;
    [Symbol.iterator](): Iterator<[Uint8Array, QaReport]>
  };
}

export declare class Contract<PS = any, W extends Witnesses<PS> = Witnesses<PS>> {
  witnesses: W;
  circuits: Circuits<PS>;
  impureCircuits: ImpureCircuits<PS>;
  provableCircuits: ProvableCircuits<PS>;
  constructor(witnesses: W);
  initialState(context: __compactRuntime.ConstructorContext<PS>,
               maxExcursion_0: bigint,
               maxDefect_0: bigint,
               minTemp_0: bigint,
               maxTemp_0: bigint,
               minSupplierSet_0: bigint): Promise<__compactRuntime.ConstructorResult<PS>>;
}

export declare function ledger(state: __compactRuntime.StateValue | __compactRuntime.ChargedState): Ledger;
export declare const pureCircuits: PureCircuits;
export declare const expectedVk: Record<string, string>;
export declare const circuitSignatures: __compactRuntime.CircuitSignatures;
export declare const declaredInterfaces: __compactRuntime.DeclaredInterfaces;
