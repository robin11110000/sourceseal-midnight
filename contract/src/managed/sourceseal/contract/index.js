import * as __compactRuntime from '@midnight-ntwrk/compact-runtime';
__compactRuntime.checkRuntimeVersion('0.21.0');

export var CertStatus;
(function (CertStatus) {
  CertStatus[CertStatus['active'] = 0] = 'active';
  CertStatus[CertStatus['recalled'] = 1] = 'recalled';
})(CertStatus || (CertStatus = {}));

const _descriptor_0 = new __compactRuntime.CompactTypeBytes(32);

const _descriptor_1 = new __compactRuntime.CompactTypeUnsignedInteger(18446744073709551615n, 8);

const _descriptor_2 = new __compactRuntime.CompactTypeEnum(1, 1);

class _Certificate_0 {
  alignment() {
    return _descriptor_0.alignment().concat(_descriptor_0.alignment().concat(_descriptor_1.alignment().concat(_descriptor_1.alignment().concat(_descriptor_1.alignment().concat(_descriptor_2.alignment())))));
  }
  fromValue(value_0) {
    return {
      qaCommitment: _descriptor_0.fromValue(value_0),
      ownerTag: _descriptor_0.fromValue(value_0),
      policyVersion: _descriptor_1.fromValue(value_0),
      epoch: _descriptor_1.fromValue(value_0),
      validUntil: _descriptor_1.fromValue(value_0),
      status: _descriptor_2.fromValue(value_0)
    }
  }
  toValue(value_0) {
    return _descriptor_0.toValue(value_0.qaCommitment).concat(_descriptor_0.toValue(value_0.ownerTag).concat(_descriptor_1.toValue(value_0.policyVersion).concat(_descriptor_1.toValue(value_0.epoch).concat(_descriptor_1.toValue(value_0.validUntil).concat(_descriptor_2.toValue(value_0.status))))));
  }
}

const _descriptor_3 = new _Certificate_0();

const _descriptor_4 = __compactRuntime.CompactTypeBoolean;

const _descriptor_5 = new __compactRuntime.CompactTypeUnsignedInteger(65535n, 2);

const _descriptor_6 = new __compactRuntime.CompactTypeVector(12, _descriptor_5);

class _QaReport_0 {
  alignment() {
    return _descriptor_6.alignment().concat(_descriptor_5.alignment().concat(_descriptor_5.alignment()));
  }
  fromValue(value_0) {
    return {
      readings: _descriptor_6.fromValue(value_0),
      intervalMinutes: _descriptor_5.fromValue(value_0),
      defectBps: _descriptor_5.fromValue(value_0)
    }
  }
  toValue(value_0) {
    return _descriptor_6.toValue(value_0.readings).concat(_descriptor_5.toValue(value_0.intervalMinutes).concat(_descriptor_5.toValue(value_0.defectBps)));
  }
}

const _descriptor_7 = new _QaReport_0();

const _descriptor_8 = __compactRuntime.CompactTypeField;

class _MerkleTreeDigest_0 {
  alignment() {
    return _descriptor_8.alignment();
  }
  fromValue(value_0) {
    return {
      field: _descriptor_8.fromValue(value_0)
    }
  }
  toValue(value_0) {
    return _descriptor_8.toValue(value_0.field);
  }
}

const _descriptor_9 = new _MerkleTreeDigest_0();

const _descriptor_10 = new __compactRuntime.CompactTypeUnsignedInteger(4294967295n, 4);

const _descriptor_11 = __compactRuntime.CompactTypeSecp256r1Point;

const _descriptor_12 = __compactRuntime.CompactTypeSecp256r1Scalar;

class _Secp256r1EcdsaSignature_0 {
  alignment() {
    return _descriptor_12.alignment().concat(_descriptor_12.alignment());
  }
  fromValue(value_0) {
    return {
      r: _descriptor_12.fromValue(value_0),
      s: _descriptor_12.fromValue(value_0)
    }
  }
  toValue(value_0) {
    return _descriptor_12.toValue(value_0.r).concat(_descriptor_12.toValue(value_0.s));
  }
}

const _descriptor_13 = new _Secp256r1EcdsaSignature_0();

class _MerkleTreePathEntry_0 {
  alignment() {
    return _descriptor_9.alignment().concat(_descriptor_4.alignment());
  }
  fromValue(value_0) {
    return {
      sibling: _descriptor_9.fromValue(value_0),
      goes_left: _descriptor_4.fromValue(value_0)
    }
  }
  toValue(value_0) {
    return _descriptor_9.toValue(value_0.sibling).concat(_descriptor_4.toValue(value_0.goes_left));
  }
}

const _descriptor_14 = new _MerkleTreePathEntry_0();

const _descriptor_15 = new __compactRuntime.CompactTypeVector(6, _descriptor_14);

class _MerkleTreePath_0 {
  alignment() {
    return _descriptor_0.alignment().concat(_descriptor_15.alignment());
  }
  fromValue(value_0) {
    return {
      leaf: _descriptor_0.fromValue(value_0),
      path: _descriptor_15.fromValue(value_0)
    }
  }
  toValue(value_0) {
    return _descriptor_0.toValue(value_0.leaf).concat(_descriptor_15.toValue(value_0.path));
  }
}

const _descriptor_16 = new _MerkleTreePath_0();

const _descriptor_17 = new __compactRuntime.CompactTypeVector(10, _descriptor_14);

class _MerkleTreePath_1 {
  alignment() {
    return _descriptor_0.alignment().concat(_descriptor_17.alignment());
  }
  fromValue(value_0) {
    return {
      leaf: _descriptor_0.fromValue(value_0),
      path: _descriptor_17.fromValue(value_0)
    }
  }
  toValue(value_0) {
    return _descriptor_0.toValue(value_0.leaf).concat(_descriptor_17.toValue(value_0.path));
  }
}

const _descriptor_18 = new _MerkleTreePath_1();

const _descriptor_19 = __compactRuntime.CompactTypeSecp256r1Base;

class _Attestation_0 {
  alignment() {
    return _descriptor_0.alignment().concat(_descriptor_0.alignment().concat(_descriptor_0.alignment().concat(_descriptor_1.alignment().concat(_descriptor_7.alignment()))));
  }
  fromValue(value_0) {
    return {
      domain: _descriptor_0.fromValue(value_0),
      lotHash: _descriptor_0.fromValue(value_0),
      supplier: _descriptor_0.fromValue(value_0),
      validUntil: _descriptor_1.fromValue(value_0),
      report: _descriptor_7.fromValue(value_0)
    }
  }
  toValue(value_0) {
    return _descriptor_0.toValue(value_0.domain).concat(_descriptor_0.toValue(value_0.lotHash).concat(_descriptor_0.toValue(value_0.supplier).concat(_descriptor_1.toValue(value_0.validUntil).concat(_descriptor_7.toValue(value_0.report)))));
  }
}

const _descriptor_20 = new _Attestation_0();

const _descriptor_21 = new __compactRuntime.CompactTypeBytes(6);

class _LeafPreimage_0 {
  alignment() {
    return _descriptor_21.alignment().concat(_descriptor_0.alignment());
  }
  fromValue(value_0) {
    return {
      domain_sep: _descriptor_21.fromValue(value_0),
      data: _descriptor_0.fromValue(value_0)
    }
  }
  toValue(value_0) {
    return _descriptor_21.toValue(value_0.domain_sep).concat(_descriptor_0.toValue(value_0.data));
  }
}

const _descriptor_22 = new _LeafPreimage_0();

const _descriptor_23 = new __compactRuntime.CompactTypeVector(2, _descriptor_0);

const _descriptor_24 = new __compactRuntime.CompactTypeVector(3, _descriptor_0);

const _descriptor_25 = new __compactRuntime.CompactTypeVector(2, _descriptor_8);

class _Either_0 {
  alignment() {
    return _descriptor_4.alignment().concat(_descriptor_0.alignment().concat(_descriptor_0.alignment()));
  }
  fromValue(value_0) {
    return {
      is_left: _descriptor_4.fromValue(value_0),
      left: _descriptor_0.fromValue(value_0),
      right: _descriptor_0.fromValue(value_0)
    }
  }
  toValue(value_0) {
    return _descriptor_4.toValue(value_0.is_left).concat(_descriptor_0.toValue(value_0.left).concat(_descriptor_0.toValue(value_0.right)));
  }
}

const _descriptor_26 = new _Either_0();

const _descriptor_27 = new __compactRuntime.CompactTypeUnsignedInteger(340282366920938463463374607431768211455n, 16);

class _ContractAddress_0 {
  alignment() {
    return _descriptor_0.alignment();
  }
  fromValue(value_0) {
    return {
      bytes: _descriptor_0.fromValue(value_0)
    }
  }
  toValue(value_0) {
    return _descriptor_0.toValue(value_0.bytes);
  }
}

const _descriptor_28 = new _ContractAddress_0();

class _UserAddress_0 {
  alignment() {
    return _descriptor_0.alignment();
  }
  fromValue(value_0) {
    return {
      bytes: _descriptor_0.fromValue(value_0)
    }
  }
  toValue(value_0) {
    return _descriptor_0.toValue(value_0.bytes);
  }
}

const _descriptor_29 = new _UserAddress_0();

class _Either_1 {
  alignment() {
    return _descriptor_4.alignment().concat(_descriptor_28.alignment().concat(_descriptor_29.alignment()));
  }
  fromValue(value_0) {
    return {
      is_left: _descriptor_4.fromValue(value_0),
      left: _descriptor_28.fromValue(value_0),
      right: _descriptor_29.fromValue(value_0)
    }
  }
  toValue(value_0) {
    return _descriptor_4.toValue(value_0.is_left).concat(_descriptor_28.toValue(value_0.left).concat(_descriptor_29.toValue(value_0.right)));
  }
}

const _descriptor_30 = new _Either_1();

class _Maybe_0 {
  alignment() {
    return _descriptor_4.alignment().concat(_descriptor_30.alignment());
  }
  fromValue(value_0) {
    return {
      is_some: _descriptor_4.fromValue(value_0),
      value: _descriptor_30.fromValue(value_0)
    }
  }
  toValue(value_0) {
    return _descriptor_4.toValue(value_0.is_some).concat(_descriptor_30.toValue(value_0.value));
  }
}

const _descriptor_31 = new _Maybe_0();

const _descriptor_32 = new __compactRuntime.CompactTypeUnsignedInteger(255n, 1);

export class Contract {
  witnesses;
  constructor(...args_0) {
    if (args_0.length !== 1) {
      throw new __compactRuntime.CompactError(`Contract constructor: expected 1 argument, received ${args_0.length}`);
    }
    const witnesses_0 = args_0[0];
    if (typeof(witnesses_0) !== 'object') {
      throw new __compactRuntime.CompactError('first (witnesses) argument to Contract constructor is not an object');
    }
    if (typeof(witnesses_0.regulatorSecretKey) !== 'function') {
      throw new __compactRuntime.CompactError('first (witnesses) argument to Contract constructor does not contain a function-valued field named regulatorSecretKey');
    }
    if (typeof(witnesses_0.supplierSecretKey) !== 'function') {
      throw new __compactRuntime.CompactError('first (witnesses) argument to Contract constructor does not contain a function-valued field named supplierSecretKey');
    }
    if (typeof(witnesses_0.supplierMembershipPath) !== 'function') {
      throw new __compactRuntime.CompactError('first (witnesses) argument to Contract constructor does not contain a function-valued field named supplierMembershipPath');
    }
    if (typeof(witnesses_0.attestorMembershipPath) !== 'function') {
      throw new __compactRuntime.CompactError('first (witnesses) argument to Contract constructor does not contain a function-valued field named attestorMembershipPath');
    }
    if (typeof(witnesses_0.lotReport) !== 'function') {
      throw new __compactRuntime.CompactError('first (witnesses) argument to Contract constructor does not contain a function-valued field named lotReport');
    }
    if (typeof(witnesses_0.lotSalt) !== 'function') {
      throw new __compactRuntime.CompactError('first (witnesses) argument to Contract constructor does not contain a function-valued field named lotSalt');
    }
    if (typeof(witnesses_0.lotValidUntil) !== 'function') {
      throw new __compactRuntime.CompactError('first (witnesses) argument to Contract constructor does not contain a function-valued field named lotValidUntil');
    }
    if (typeof(witnesses_0.lotAttestorKey) !== 'function') {
      throw new __compactRuntime.CompactError('first (witnesses) argument to Contract constructor does not contain a function-valued field named lotAttestorKey');
    }
    if (typeof(witnesses_0.lotAttestorSignature) !== 'function') {
      throw new __compactRuntime.CompactError('first (witnesses) argument to Contract constructor does not contain a function-valued field named lotAttestorSignature');
    }
    if (typeof(witnesses_0.newRegulatorSecretKey) !== 'function') {
      throw new __compactRuntime.CompactError('first (witnesses) argument to Contract constructor does not contain a function-valued field named newRegulatorSecretKey');
    }
    this.witnesses = witnesses_0;
    this.circuits = {
      async regulatorPublicKey(context, ...args_1) {
        return { result: pureCircuits.regulatorPublicKey(...args_1), context };
      },
      async supplierCommitment(context, ...args_1) {
        return { result: pureCircuits.supplierCommitment(...args_1), context };
      },
      async attestorCommitment(context, ...args_1) {
        return { result: pureCircuits.attestorCommitment(...args_1), context };
      },
      async lotHashOf(context, ...args_1) {
        return { result: pureCircuits.lotHashOf(...args_1), context };
      },
      async ownerTag(context, ...args_1) {
        return { result: pureCircuits.ownerTag(...args_1), context };
      },
      async qaCommitment(context, ...args_1) {
        return { result: pureCircuits.qaCommitment(...args_1), context };
      },
      async attestationDigest(context, ...args_1) {
        return { result: pureCircuits.attestationDigest(...args_1), context };
      },
      async excursionMinutes(context, ...args_1) {
        return { result: pureCircuits.excursionMinutes(...args_1), context };
      },
      approveSupplier: async (...args_1) => {
        if (args_1.length !== 2) {
          throw new __compactRuntime.CompactError(`approveSupplier: expected 2 arguments (as invoked from Typescript), received ${args_1.length}`);
        }
        const contextOrig_0 = args_1[0];
        const commitment_0 = args_1[1];
        if (!(typeof(contextOrig_0) === 'object' && contextOrig_0.callContext.currentQueryContext != undefined)) {
          __compactRuntime.typeError('approveSupplier',
                                     'argument 1 (as invoked from Typescript)',
                                     'sourceseal.compact line 189 char 1',
                                     'CircuitContext',
                                     contextOrig_0)
        }
        if (!(commitment_0.buffer instanceof ArrayBuffer && commitment_0.BYTES_PER_ELEMENT === 1 && commitment_0.length === 32)) {
          __compactRuntime.typeError('approveSupplier',
                                     'argument 1 (argument 2 as invoked from Typescript)',
                                     'sourceseal.compact line 189 char 1',
                                     'Bytes<32>',
                                     commitment_0)
        }
        const context = __compactRuntime.copyCircuitContext(contextOrig_0);
        const partialProofData = {
          input: {
            value: _descriptor_0.toValue(commitment_0),
            alignment: _descriptor_0.alignment()
          },
          output: undefined,
          publicTranscript: [],
          privateTranscriptOutputs: []
        };
        const result_0 = await this._approveSupplier_0(context,
                                                       partialProofData,
                                                       commitment_0);
        partialProofData.output = { value: [], alignment: [] };
        __compactRuntime.finalizeCallProofData(context, partialProofData);
        return { result: result_0, context: context, gasCost: context.callContext.currentGasCost };
      },
      approveAttestor: async (...args_1) => {
        if (args_1.length !== 2) {
          throw new __compactRuntime.CompactError(`approveAttestor: expected 2 arguments (as invoked from Typescript), received ${args_1.length}`);
        }
        const contextOrig_0 = args_1[0];
        const commitment_0 = args_1[1];
        if (!(typeof(contextOrig_0) === 'object' && contextOrig_0.callContext.currentQueryContext != undefined)) {
          __compactRuntime.typeError('approveAttestor',
                                     'argument 1 (as invoked from Typescript)',
                                     'sourceseal.compact line 196 char 1',
                                     'CircuitContext',
                                     contextOrig_0)
        }
        if (!(commitment_0.buffer instanceof ArrayBuffer && commitment_0.BYTES_PER_ELEMENT === 1 && commitment_0.length === 32)) {
          __compactRuntime.typeError('approveAttestor',
                                     'argument 1 (argument 2 as invoked from Typescript)',
                                     'sourceseal.compact line 196 char 1',
                                     'Bytes<32>',
                                     commitment_0)
        }
        const context = __compactRuntime.copyCircuitContext(contextOrig_0);
        const partialProofData = {
          input: {
            value: _descriptor_0.toValue(commitment_0),
            alignment: _descriptor_0.alignment()
          },
          output: undefined,
          publicTranscript: [],
          privateTranscriptOutputs: []
        };
        const result_0 = await this._approveAttestor_0(context,
                                                       partialProofData,
                                                       commitment_0);
        partialProofData.output = { value: [], alignment: [] };
        __compactRuntime.finalizeCallProofData(context, partialProofData);
        return { result: result_0, context: context, gasCost: context.callContext.currentGasCost };
      },
      updatePolicy: async (...args_1) => {
        if (args_1.length !== 6) {
          throw new __compactRuntime.CompactError(`updatePolicy: expected 6 arguments (as invoked from Typescript), received ${args_1.length}`);
        }
        const contextOrig_0 = args_1[0];
        const maxExcursion_0 = args_1[1];
        const maxDefect_0 = args_1[2];
        const minTemp_0 = args_1[3];
        const maxTemp_0 = args_1[4];
        const minSupplierSet_0 = args_1[5];
        if (!(typeof(contextOrig_0) === 'object' && contextOrig_0.callContext.currentQueryContext != undefined)) {
          __compactRuntime.typeError('updatePolicy',
                                     'argument 1 (as invoked from Typescript)',
                                     'sourceseal.compact line 202 char 1',
                                     'CircuitContext',
                                     contextOrig_0)
        }
        if (!(typeof(maxExcursion_0) === 'bigint' && maxExcursion_0 >= 0n && maxExcursion_0 <= 65535n)) {
          __compactRuntime.typeError('updatePolicy',
                                     'argument 1 (argument 2 as invoked from Typescript)',
                                     'sourceseal.compact line 202 char 1',
                                     'Uint<0..65536>',
                                     maxExcursion_0)
        }
        if (!(typeof(maxDefect_0) === 'bigint' && maxDefect_0 >= 0n && maxDefect_0 <= 65535n)) {
          __compactRuntime.typeError('updatePolicy',
                                     'argument 2 (argument 3 as invoked from Typescript)',
                                     'sourceseal.compact line 202 char 1',
                                     'Uint<0..65536>',
                                     maxDefect_0)
        }
        if (!(typeof(minTemp_0) === 'bigint' && minTemp_0 >= 0n && minTemp_0 <= 65535n)) {
          __compactRuntime.typeError('updatePolicy',
                                     'argument 3 (argument 4 as invoked from Typescript)',
                                     'sourceseal.compact line 202 char 1',
                                     'Uint<0..65536>',
                                     minTemp_0)
        }
        if (!(typeof(maxTemp_0) === 'bigint' && maxTemp_0 >= 0n && maxTemp_0 <= 65535n)) {
          __compactRuntime.typeError('updatePolicy',
                                     'argument 4 (argument 5 as invoked from Typescript)',
                                     'sourceseal.compact line 202 char 1',
                                     'Uint<0..65536>',
                                     maxTemp_0)
        }
        if (!(typeof(minSupplierSet_0) === 'bigint' && minSupplierSet_0 >= 0n && minSupplierSet_0 <= 65535n)) {
          __compactRuntime.typeError('updatePolicy',
                                     'argument 5 (argument 6 as invoked from Typescript)',
                                     'sourceseal.compact line 202 char 1',
                                     'Uint<0..65536>',
                                     minSupplierSet_0)
        }
        const context = __compactRuntime.copyCircuitContext(contextOrig_0);
        const partialProofData = {
          input: {
            value: _descriptor_5.toValue(maxExcursion_0).concat(_descriptor_5.toValue(maxDefect_0).concat(_descriptor_5.toValue(minTemp_0).concat(_descriptor_5.toValue(maxTemp_0).concat(_descriptor_5.toValue(minSupplierSet_0))))),
            alignment: _descriptor_5.alignment().concat(_descriptor_5.alignment().concat(_descriptor_5.alignment().concat(_descriptor_5.alignment().concat(_descriptor_5.alignment()))))
          },
          output: undefined,
          publicTranscript: [],
          privateTranscriptOutputs: []
        };
        const result_0 = await this._updatePolicy_0(context,
                                                    partialProofData,
                                                    maxExcursion_0,
                                                    maxDefect_0,
                                                    minTemp_0,
                                                    maxTemp_0,
                                                    minSupplierSet_0);
        partialProofData.output = { value: [], alignment: [] };
        __compactRuntime.finalizeCallProofData(context, partialProofData);
        return { result: result_0, context: context, gasCost: context.callContext.currentGasCost };
      },
      rotateSupplierSet: async (...args_1) => {
        if (args_1.length !== 2) {
          throw new __compactRuntime.CompactError(`rotateSupplierSet: expected 2 arguments (as invoked from Typescript), received ${args_1.length}`);
        }
        const contextOrig_0 = args_1[0];
        const invalidatePast_0 = args_1[1];
        if (!(typeof(contextOrig_0) === 'object' && contextOrig_0.callContext.currentQueryContext != undefined)) {
          __compactRuntime.typeError('rotateSupplierSet',
                                     'argument 1 (as invoked from Typescript)',
                                     'sourceseal.compact line 222 char 1',
                                     'CircuitContext',
                                     contextOrig_0)
        }
        if (!(typeof(invalidatePast_0) === 'boolean')) {
          __compactRuntime.typeError('rotateSupplierSet',
                                     'argument 1 (argument 2 as invoked from Typescript)',
                                     'sourceseal.compact line 222 char 1',
                                     'Boolean',
                                     invalidatePast_0)
        }
        const context = __compactRuntime.copyCircuitContext(contextOrig_0);
        const partialProofData = {
          input: {
            value: _descriptor_4.toValue(invalidatePast_0),
            alignment: _descriptor_4.alignment()
          },
          output: undefined,
          publicTranscript: [],
          privateTranscriptOutputs: []
        };
        const result_0 = await this._rotateSupplierSet_0(context,
                                                         partialProofData,
                                                         invalidatePast_0);
        partialProofData.output = { value: [], alignment: [] };
        __compactRuntime.finalizeCallProofData(context, partialProofData);
        return { result: result_0, context: context, gasCost: context.callContext.currentGasCost };
      },
      rotateAttestorSet: async (...args_1) => {
        if (args_1.length !== 2) {
          throw new __compactRuntime.CompactError(`rotateAttestorSet: expected 2 arguments (as invoked from Typescript), received ${args_1.length}`);
        }
        const contextOrig_0 = args_1[0];
        const invalidatePast_0 = args_1[1];
        if (!(typeof(contextOrig_0) === 'object' && contextOrig_0.callContext.currentQueryContext != undefined)) {
          __compactRuntime.typeError('rotateAttestorSet',
                                     'argument 1 (as invoked from Typescript)',
                                     'sourceseal.compact line 233 char 1',
                                     'CircuitContext',
                                     contextOrig_0)
        }
        if (!(typeof(invalidatePast_0) === 'boolean')) {
          __compactRuntime.typeError('rotateAttestorSet',
                                     'argument 1 (argument 2 as invoked from Typescript)',
                                     'sourceseal.compact line 233 char 1',
                                     'Boolean',
                                     invalidatePast_0)
        }
        const context = __compactRuntime.copyCircuitContext(contextOrig_0);
        const partialProofData = {
          input: {
            value: _descriptor_4.toValue(invalidatePast_0),
            alignment: _descriptor_4.alignment()
          },
          output: undefined,
          publicTranscript: [],
          privateTranscriptOutputs: []
        };
        const result_0 = await this._rotateAttestorSet_0(context,
                                                         partialProofData,
                                                         invalidatePast_0);
        partialProofData.output = { value: [], alignment: [] };
        __compactRuntime.finalizeCallProofData(context, partialProofData);
        return { result: result_0, context: context, gasCost: context.callContext.currentGasCost };
      },
      proposeRegulator: async (...args_1) => {
        if (args_1.length !== 1) {
          throw new __compactRuntime.CompactError(`proposeRegulator: expected 1 argument (as invoked from Typescript), received ${args_1.length}`);
        }
        const contextOrig_0 = args_1[0];
        if (!(typeof(contextOrig_0) === 'object' && contextOrig_0.callContext.currentQueryContext != undefined)) {
          __compactRuntime.typeError('proposeRegulator',
                                     'argument 1 (as invoked from Typescript)',
                                     'sourceseal.compact line 245 char 1',
                                     'CircuitContext',
                                     contextOrig_0)
        }
        const context = __compactRuntime.copyCircuitContext(contextOrig_0);
        const partialProofData = {
          input: { value: [], alignment: [] },
          output: undefined,
          publicTranscript: [],
          privateTranscriptOutputs: []
        };
        const result_0 = await this._proposeRegulator_0(context,
                                                        partialProofData);
        partialProofData.output = { value: [], alignment: [] };
        __compactRuntime.finalizeCallProofData(context, partialProofData);
        return { result: result_0, context: context, gasCost: context.callContext.currentGasCost };
      },
      acceptRegulator: async (...args_1) => {
        if (args_1.length !== 1) {
          throw new __compactRuntime.CompactError(`acceptRegulator: expected 1 argument (as invoked from Typescript), received ${args_1.length}`);
        }
        const contextOrig_0 = args_1[0];
        if (!(typeof(contextOrig_0) === 'object' && contextOrig_0.callContext.currentQueryContext != undefined)) {
          __compactRuntime.typeError('acceptRegulator',
                                     'argument 1 (as invoked from Typescript)',
                                     'sourceseal.compact line 251 char 1',
                                     'CircuitContext',
                                     contextOrig_0)
        }
        const context = __compactRuntime.copyCircuitContext(contextOrig_0);
        const partialProofData = {
          input: { value: [], alignment: [] },
          output: undefined,
          publicTranscript: [],
          privateTranscriptOutputs: []
        };
        const result_0 = await this._acceptRegulator_0(context, partialProofData);
        partialProofData.output = { value: [], alignment: [] };
        __compactRuntime.finalizeCallProofData(context, partialProofData);
        return { result: result_0, context: context, gasCost: context.callContext.currentGasCost };
      },
      recallBatch: async (...args_1) => {
        if (args_1.length !== 2) {
          throw new __compactRuntime.CompactError(`recallBatch: expected 2 arguments (as invoked from Typescript), received ${args_1.length}`);
        }
        const contextOrig_0 = args_1[0];
        const batchRef_0 = args_1[1];
        if (!(typeof(contextOrig_0) === 'object' && contextOrig_0.callContext.currentQueryContext != undefined)) {
          __compactRuntime.typeError('recallBatch',
                                     'argument 1 (as invoked from Typescript)',
                                     'sourceseal.compact line 259 char 1',
                                     'CircuitContext',
                                     contextOrig_0)
        }
        if (!(batchRef_0.buffer instanceof ArrayBuffer && batchRef_0.BYTES_PER_ELEMENT === 1 && batchRef_0.length === 32)) {
          __compactRuntime.typeError('recallBatch',
                                     'argument 1 (argument 2 as invoked from Typescript)',
                                     'sourceseal.compact line 259 char 1',
                                     'Bytes<32>',
                                     batchRef_0)
        }
        const context = __compactRuntime.copyCircuitContext(contextOrig_0);
        const partialProofData = {
          input: {
            value: _descriptor_0.toValue(batchRef_0),
            alignment: _descriptor_0.alignment()
          },
          output: undefined,
          publicTranscript: [],
          privateTranscriptOutputs: []
        };
        const result_0 = await this._recallBatch_0(context,
                                                   partialProofData,
                                                   batchRef_0);
        partialProofData.output = { value: [], alignment: [] };
        __compactRuntime.finalizeCallProofData(context, partialProofData);
        return { result: result_0, context: context, gasCost: context.callContext.currentGasCost };
      },
      certifyBatch: async (...args_1) => {
        if (args_1.length !== 2) {
          throw new __compactRuntime.CompactError(`certifyBatch: expected 2 arguments (as invoked from Typescript), received ${args_1.length}`);
        }
        const contextOrig_0 = args_1[0];
        const batchRef_0 = args_1[1];
        if (!(typeof(contextOrig_0) === 'object' && contextOrig_0.callContext.currentQueryContext != undefined)) {
          __compactRuntime.typeError('certifyBatch',
                                     'argument 1 (as invoked from Typescript)',
                                     'sourceseal.compact line 277 char 1',
                                     'CircuitContext',
                                     contextOrig_0)
        }
        if (!(batchRef_0.buffer instanceof ArrayBuffer && batchRef_0.BYTES_PER_ELEMENT === 1 && batchRef_0.length === 32)) {
          __compactRuntime.typeError('certifyBatch',
                                     'argument 1 (argument 2 as invoked from Typescript)',
                                     'sourceseal.compact line 277 char 1',
                                     'Bytes<32>',
                                     batchRef_0)
        }
        const context = __compactRuntime.copyCircuitContext(contextOrig_0);
        const partialProofData = {
          input: {
            value: _descriptor_0.toValue(batchRef_0),
            alignment: _descriptor_0.alignment()
          },
          output: undefined,
          publicTranscript: [],
          privateTranscriptOutputs: []
        };
        const result_0 = await this._certifyBatch_0(context,
                                                    partialProofData,
                                                    batchRef_0);
        partialProofData.output = { value: [], alignment: [] };
        __compactRuntime.finalizeCallProofData(context, partialProofData);
        return { result: result_0, context: context, gasCost: context.callContext.currentGasCost };
      },
      discloseBatchReport: async (...args_1) => {
        if (args_1.length !== 2) {
          throw new __compactRuntime.CompactError(`discloseBatchReport: expected 2 arguments (as invoked from Typescript), received ${args_1.length}`);
        }
        const contextOrig_0 = args_1[0];
        const batchRef_0 = args_1[1];
        if (!(typeof(contextOrig_0) === 'object' && contextOrig_0.callContext.currentQueryContext != undefined)) {
          __compactRuntime.typeError('discloseBatchReport',
                                     'argument 1 (as invoked from Typescript)',
                                     'sourceseal.compact line 321 char 1',
                                     'CircuitContext',
                                     contextOrig_0)
        }
        if (!(batchRef_0.buffer instanceof ArrayBuffer && batchRef_0.BYTES_PER_ELEMENT === 1 && batchRef_0.length === 32)) {
          __compactRuntime.typeError('discloseBatchReport',
                                     'argument 1 (argument 2 as invoked from Typescript)',
                                     'sourceseal.compact line 321 char 1',
                                     'Bytes<32>',
                                     batchRef_0)
        }
        const context = __compactRuntime.copyCircuitContext(contextOrig_0);
        const partialProofData = {
          input: {
            value: _descriptor_0.toValue(batchRef_0),
            alignment: _descriptor_0.alignment()
          },
          output: undefined,
          publicTranscript: [],
          privateTranscriptOutputs: []
        };
        const result_0 = await this._discloseBatchReport_0(context,
                                                           partialProofData,
                                                           batchRef_0);
        partialProofData.output = { value: [], alignment: [] };
        __compactRuntime.finalizeCallProofData(context, partialProofData);
        return { result: result_0, context: context, gasCost: context.callContext.currentGasCost };
      },
      isCertified: async (...args_1) => {
        if (args_1.length !== 2) {
          throw new __compactRuntime.CompactError(`isCertified: expected 2 arguments (as invoked from Typescript), received ${args_1.length}`);
        }
        const contextOrig_0 = args_1[0];
        const batchRef_0 = args_1[1];
        if (!(typeof(contextOrig_0) === 'object' && contextOrig_0.callContext.currentQueryContext != undefined)) {
          __compactRuntime.typeError('isCertified',
                                     'argument 1 (as invoked from Typescript)',
                                     'sourceseal.compact line 335 char 1',
                                     'CircuitContext',
                                     contextOrig_0)
        }
        if (!(batchRef_0.buffer instanceof ArrayBuffer && batchRef_0.BYTES_PER_ELEMENT === 1 && batchRef_0.length === 32)) {
          __compactRuntime.typeError('isCertified',
                                     'argument 1 (argument 2 as invoked from Typescript)',
                                     'sourceseal.compact line 335 char 1',
                                     'Bytes<32>',
                                     batchRef_0)
        }
        const context = __compactRuntime.copyCircuitContext(contextOrig_0);
        const partialProofData = {
          input: {
            value: _descriptor_0.toValue(batchRef_0),
            alignment: _descriptor_0.alignment()
          },
          output: undefined,
          publicTranscript: [],
          privateTranscriptOutputs: []
        };
        const result_0 = await this._isCertified_0(context,
                                                   partialProofData,
                                                   batchRef_0);
        partialProofData.output = { value: _descriptor_4.toValue(result_0), alignment: _descriptor_4.alignment() };
        __compactRuntime.finalizeCallProofData(context, partialProofData);
        return { result: result_0, context: context, gasCost: context.callContext.currentGasCost };
      }
    };
    this.impureCircuits = {
      approveSupplier: this.circuits.approveSupplier,
      approveAttestor: this.circuits.approveAttestor,
      updatePolicy: this.circuits.updatePolicy,
      rotateSupplierSet: this.circuits.rotateSupplierSet,
      rotateAttestorSet: this.circuits.rotateAttestorSet,
      proposeRegulator: this.circuits.proposeRegulator,
      acceptRegulator: this.circuits.acceptRegulator,
      recallBatch: this.circuits.recallBatch,
      certifyBatch: this.circuits.certifyBatch,
      discloseBatchReport: this.circuits.discloseBatchReport,
      isCertified: this.circuits.isCertified
    };
    this.provableCircuits = {
      approveSupplier: this.circuits.approveSupplier,
      approveAttestor: this.circuits.approveAttestor,
      updatePolicy: this.circuits.updatePolicy,
      rotateSupplierSet: this.circuits.rotateSupplierSet,
      rotateAttestorSet: this.circuits.rotateAttestorSet,
      proposeRegulator: this.circuits.proposeRegulator,
      acceptRegulator: this.circuits.acceptRegulator,
      recallBatch: this.circuits.recallBatch,
      certifyBatch: this.circuits.certifyBatch,
      discloseBatchReport: this.circuits.discloseBatchReport,
      isCertified: this.circuits.isCertified
    };
  }
  async initialState(...args_0) {
    if (args_0.length !== 6) {
      throw new __compactRuntime.CompactError(`Contract state constructor: expected 6 arguments (as invoked from Typescript), received ${args_0.length}`);
    }
    const constructorContext_0 = args_0[0];
    const maxExcursion_0 = args_0[1];
    const maxDefect_0 = args_0[2];
    const minTemp_0 = args_0[3];
    const maxTemp_0 = args_0[4];
    const minSupplierSet_0 = args_0[5];
    if (typeof(constructorContext_0) !== 'object') {
      throw new __compactRuntime.CompactError(`Contract state constructor: expected 'constructorContext' in argument 1 (as invoked from Typescript) to be an object`);
    }
    if (!('initialPrivateState' in constructorContext_0)) {
      throw new __compactRuntime.CompactError(`Contract state constructor: expected 'initialPrivateState' in argument 1 (as invoked from Typescript)`);
    }
    if (!('initialZswapLocalState' in constructorContext_0)) {
      throw new __compactRuntime.CompactError(`Contract state constructor: expected 'initialZswapLocalState' in argument 1 (as invoked from Typescript)`);
    }
    if (typeof(constructorContext_0.initialZswapLocalState) !== 'object') {
      throw new __compactRuntime.CompactError(`Contract state constructor: expected 'initialZswapLocalState' in argument 1 (as invoked from Typescript) to be an object`);
    }
    if (!(typeof(maxExcursion_0) === 'bigint' && maxExcursion_0 >= 0n && maxExcursion_0 <= 65535n)) {
      __compactRuntime.typeError('Contract state constructor',
                                 'argument 1 (argument 2 as invoked from Typescript)',
                                 'sourceseal.compact line 104 char 1',
                                 'Uint<0..65536>',
                                 maxExcursion_0)
    }
    if (!(typeof(maxDefect_0) === 'bigint' && maxDefect_0 >= 0n && maxDefect_0 <= 65535n)) {
      __compactRuntime.typeError('Contract state constructor',
                                 'argument 2 (argument 3 as invoked from Typescript)',
                                 'sourceseal.compact line 104 char 1',
                                 'Uint<0..65536>',
                                 maxDefect_0)
    }
    if (!(typeof(minTemp_0) === 'bigint' && minTemp_0 >= 0n && minTemp_0 <= 65535n)) {
      __compactRuntime.typeError('Contract state constructor',
                                 'argument 3 (argument 4 as invoked from Typescript)',
                                 'sourceseal.compact line 104 char 1',
                                 'Uint<0..65536>',
                                 minTemp_0)
    }
    if (!(typeof(maxTemp_0) === 'bigint' && maxTemp_0 >= 0n && maxTemp_0 <= 65535n)) {
      __compactRuntime.typeError('Contract state constructor',
                                 'argument 4 (argument 5 as invoked from Typescript)',
                                 'sourceseal.compact line 104 char 1',
                                 'Uint<0..65536>',
                                 maxTemp_0)
    }
    if (!(typeof(minSupplierSet_0) === 'bigint' && minSupplierSet_0 >= 0n && minSupplierSet_0 <= 65535n)) {
      __compactRuntime.typeError('Contract state constructor',
                                 'argument 5 (argument 6 as invoked from Typescript)',
                                 'sourceseal.compact line 104 char 1',
                                 'Uint<0..65536>',
                                 minSupplierSet_0)
    }
    const state_0 = new __compactRuntime.ContractState();
    let stateValue_0 = __compactRuntime.StateValue.newArray();
    let stateValue_2 = __compactRuntime.StateValue.newArray();
    stateValue_2 = stateValue_2.arrayPush(__compactRuntime.StateValue.newNull());
    stateValue_2 = stateValue_2.arrayPush(__compactRuntime.StateValue.newNull());
    stateValue_2 = stateValue_2.arrayPush(__compactRuntime.StateValue.newNull());
    stateValue_0 = stateValue_0.arrayPush(stateValue_2);
    let stateValue_1 = __compactRuntime.StateValue.newArray();
    stateValue_1 = stateValue_1.arrayPush(__compactRuntime.StateValue.newNull());
    stateValue_1 = stateValue_1.arrayPush(__compactRuntime.StateValue.newNull());
    stateValue_1 = stateValue_1.arrayPush(__compactRuntime.StateValue.newNull());
    stateValue_1 = stateValue_1.arrayPush(__compactRuntime.StateValue.newNull());
    stateValue_1 = stateValue_1.arrayPush(__compactRuntime.StateValue.newNull());
    stateValue_1 = stateValue_1.arrayPush(__compactRuntime.StateValue.newNull());
    stateValue_1 = stateValue_1.arrayPush(__compactRuntime.StateValue.newNull());
    stateValue_1 = stateValue_1.arrayPush(__compactRuntime.StateValue.newNull());
    stateValue_1 = stateValue_1.arrayPush(__compactRuntime.StateValue.newNull());
    stateValue_1 = stateValue_1.arrayPush(__compactRuntime.StateValue.newNull());
    stateValue_1 = stateValue_1.arrayPush(__compactRuntime.StateValue.newNull());
    stateValue_1 = stateValue_1.arrayPush(__compactRuntime.StateValue.newNull());
    stateValue_1 = stateValue_1.arrayPush(__compactRuntime.StateValue.newNull());
    stateValue_1 = stateValue_1.arrayPush(__compactRuntime.StateValue.newNull());
    stateValue_1 = stateValue_1.arrayPush(__compactRuntime.StateValue.newNull());
    stateValue_0 = stateValue_0.arrayPush(stateValue_1);
    state_0.data = new __compactRuntime.ChargedState(stateValue_0);
    state_0.setOperation('approveSupplier', new __compactRuntime.ContractOperation());
    state_0.setOperation('approveAttestor', new __compactRuntime.ContractOperation());
    state_0.setOperation('updatePolicy', new __compactRuntime.ContractOperation());
    state_0.setOperation('rotateSupplierSet', new __compactRuntime.ContractOperation());
    state_0.setOperation('rotateAttestorSet', new __compactRuntime.ContractOperation());
    state_0.setOperation('proposeRegulator', new __compactRuntime.ContractOperation());
    state_0.setOperation('acceptRegulator', new __compactRuntime.ContractOperation());
    state_0.setOperation('recallBatch', new __compactRuntime.ContractOperation());
    state_0.setOperation('certifyBatch', new __compactRuntime.ContractOperation());
    state_0.setOperation('discloseBatchReport', new __compactRuntime.ContractOperation());
    state_0.setOperation('isCertified', new __compactRuntime.ContractOperation());
    const context = __compactRuntime.createCircuitContext({circuitId: 'constructor', contractAddress: __compactRuntime.dummyContractAddress(), coinPublicKeyOrZswapState: constructorContext_0.initialZswapLocalState.coinPublicKey, contractState: state_0.data, privateState: constructorContext_0.initialPrivateState});
    const partialProofData = {
      input: { value: [], alignment: [] },
      output: undefined,
      publicTranscript: [],
      privateTranscriptOutputs: []
    };
    __compactRuntime.queryLedgerState(context,
                                      partialProofData,
                                      [
                                       { idx: { cached: false,
                                                pushPath: true,
                                                path: [
                                                       { tag: 'value',
                                                         value: { value: _descriptor_32.toValue(0n),
                                                                  alignment: _descriptor_32.alignment() } }] } },
                                       { push: { storage: false,
                                                 value: __compactRuntime.StateValue.newCell({ value: _descriptor_32.toValue(0n),
                                                                                              alignment: _descriptor_32.alignment() }).encode() } },
                                       { push: { storage: true,
                                                 value: __compactRuntime.StateValue.newCell({ value: _descriptor_0.toValue(new Uint8Array(32)),
                                                                                              alignment: _descriptor_0.alignment() }).encode() } },
                                       { ins: { cached: false, n: 1 } },
                                       { ins: { cached: true, n: 1 } }]);
    __compactRuntime.queryLedgerState(context,
                                      partialProofData,
                                      [
                                       { idx: { cached: false,
                                                pushPath: true,
                                                path: [
                                                       { tag: 'value',
                                                         value: { value: _descriptor_32.toValue(0n),
                                                                  alignment: _descriptor_32.alignment() } }] } },
                                       { push: { storage: false,
                                                 value: __compactRuntime.StateValue.newCell({ value: _descriptor_32.toValue(1n),
                                                                                              alignment: _descriptor_32.alignment() }).encode() } },
                                       { push: { storage: true,
                                                 value: __compactRuntime.StateValue.newCell({ value: _descriptor_0.toValue(new Uint8Array(32)),
                                                                                              alignment: _descriptor_0.alignment() }).encode() } },
                                       { ins: { cached: false, n: 1 } },
                                       { ins: { cached: true, n: 1 } }]);
    __compactRuntime.queryLedgerState(context,
                                      partialProofData,
                                      [
                                       { idx: { cached: false,
                                                pushPath: true,
                                                path: [
                                                       { tag: 'value',
                                                         value: { value: _descriptor_32.toValue(0n),
                                                                  alignment: _descriptor_32.alignment() } }] } },
                                       { push: { storage: false,
                                                 value: __compactRuntime.StateValue.newCell({ value: _descriptor_32.toValue(2n),
                                                                                              alignment: _descriptor_32.alignment() }).encode() } },
                                       { push: { storage: true,
                                                 value: __compactRuntime.StateValue.newCell({ value: _descriptor_4.toValue(false),
                                                                                              alignment: _descriptor_4.alignment() }).encode() } },
                                       { ins: { cached: false, n: 1 } },
                                       { ins: { cached: true, n: 1 } }]);
    __compactRuntime.queryLedgerState(context,
                                      partialProofData,
                                      [
                                       { idx: { cached: false,
                                                pushPath: true,
                                                path: [
                                                       { tag: 'value',
                                                         value: { value: _descriptor_32.toValue(1n),
                                                                  alignment: _descriptor_32.alignment() } }] } },
                                       { push: { storage: false,
                                                 value: __compactRuntime.StateValue.newCell({ value: _descriptor_32.toValue(0n),
                                                                                              alignment: _descriptor_32.alignment() }).encode() } },
                                       { push: { storage: true,
                                                 value: __compactRuntime.StateValue.newCell({ value: _descriptor_5.toValue(0n),
                                                                                              alignment: _descriptor_5.alignment() }).encode() } },
                                       { ins: { cached: false, n: 1 } },
                                       { ins: { cached: true, n: 1 } }]);
    __compactRuntime.queryLedgerState(context,
                                      partialProofData,
                                      [
                                       { idx: { cached: false,
                                                pushPath: true,
                                                path: [
                                                       { tag: 'value',
                                                         value: { value: _descriptor_32.toValue(1n),
                                                                  alignment: _descriptor_32.alignment() } }] } },
                                       { push: { storage: false,
                                                 value: __compactRuntime.StateValue.newCell({ value: _descriptor_32.toValue(1n),
                                                                                              alignment: _descriptor_32.alignment() }).encode() } },
                                       { push: { storage: true,
                                                 value: __compactRuntime.StateValue.newCell({ value: _descriptor_5.toValue(0n),
                                                                                              alignment: _descriptor_5.alignment() }).encode() } },
                                       { ins: { cached: false, n: 1 } },
                                       { ins: { cached: true, n: 1 } }]);
    __compactRuntime.queryLedgerState(context,
                                      partialProofData,
                                      [
                                       { idx: { cached: false,
                                                pushPath: true,
                                                path: [
                                                       { tag: 'value',
                                                         value: { value: _descriptor_32.toValue(1n),
                                                                  alignment: _descriptor_32.alignment() } }] } },
                                       { push: { storage: false,
                                                 value: __compactRuntime.StateValue.newCell({ value: _descriptor_32.toValue(2n),
                                                                                              alignment: _descriptor_32.alignment() }).encode() } },
                                       { push: { storage: true,
                                                 value: __compactRuntime.StateValue.newCell({ value: _descriptor_5.toValue(0n),
                                                                                              alignment: _descriptor_5.alignment() }).encode() } },
                                       { ins: { cached: false, n: 1 } },
                                       { ins: { cached: true, n: 1 } }]);
    __compactRuntime.queryLedgerState(context,
                                      partialProofData,
                                      [
                                       { idx: { cached: false,
                                                pushPath: true,
                                                path: [
                                                       { tag: 'value',
                                                         value: { value: _descriptor_32.toValue(1n),
                                                                  alignment: _descriptor_32.alignment() } }] } },
                                       { push: { storage: false,
                                                 value: __compactRuntime.StateValue.newCell({ value: _descriptor_32.toValue(3n),
                                                                                              alignment: _descriptor_32.alignment() }).encode() } },
                                       { push: { storage: true,
                                                 value: __compactRuntime.StateValue.newCell({ value: _descriptor_5.toValue(0n),
                                                                                              alignment: _descriptor_5.alignment() }).encode() } },
                                       { ins: { cached: false, n: 1 } },
                                       { ins: { cached: true, n: 1 } }]);
    __compactRuntime.queryLedgerState(context,
                                      partialProofData,
                                      [
                                       { idx: { cached: false,
                                                pushPath: true,
                                                path: [
                                                       { tag: 'value',
                                                         value: { value: _descriptor_32.toValue(1n),
                                                                  alignment: _descriptor_32.alignment() } }] } },
                                       { push: { storage: false,
                                                 value: __compactRuntime.StateValue.newCell({ value: _descriptor_32.toValue(4n),
                                                                                              alignment: _descriptor_32.alignment() }).encode() } },
                                       { push: { storage: true,
                                                 value: __compactRuntime.StateValue.newCell({ value: _descriptor_5.toValue(0n),
                                                                                              alignment: _descriptor_5.alignment() }).encode() } },
                                       { ins: { cached: false, n: 1 } },
                                       { ins: { cached: true, n: 1 } }]);
    __compactRuntime.queryLedgerState(context,
                                      partialProofData,
                                      [
                                       { idx: { cached: false,
                                                pushPath: true,
                                                path: [
                                                       { tag: 'value',
                                                         value: { value: _descriptor_32.toValue(1n),
                                                                  alignment: _descriptor_32.alignment() } }] } },
                                       { push: { storage: false,
                                                 value: __compactRuntime.StateValue.newCell({ value: _descriptor_32.toValue(5n),
                                                                                              alignment: _descriptor_32.alignment() }).encode() } },
                                       { push: { storage: true,
                                                 value: __compactRuntime.StateValue.newCell({ value: _descriptor_1.toValue(0n),
                                                                                              alignment: _descriptor_1.alignment() }).encode() } },
                                       { ins: { cached: false, n: 1 } },
                                       { ins: { cached: true, n: 1 } }]);
    __compactRuntime.queryLedgerState(context,
                                      partialProofData,
                                      [
                                       { idx: { cached: false,
                                                pushPath: true,
                                                path: [
                                                       { tag: 'value',
                                                         value: { value: _descriptor_32.toValue(1n),
                                                                  alignment: _descriptor_32.alignment() } }] } },
                                       { push: { storage: false,
                                                 value: __compactRuntime.StateValue.newCell({ value: _descriptor_32.toValue(6n),
                                                                                              alignment: _descriptor_32.alignment() }).encode() } },
                                       { push: { storage: true,
                                                 value: __compactRuntime.StateValue.newCell({ value: _descriptor_1.toValue(0n),
                                                                                              alignment: _descriptor_1.alignment() }).encode() } },
                                       { ins: { cached: false, n: 1 } },
                                       { ins: { cached: true, n: 1 } }]);
    __compactRuntime.queryLedgerState(context,
                                      partialProofData,
                                      [
                                       { idx: { cached: false,
                                                pushPath: true,
                                                path: [
                                                       { tag: 'value',
                                                         value: { value: _descriptor_32.toValue(1n),
                                                                  alignment: _descriptor_32.alignment() } }] } },
                                       { push: { storage: false,
                                                 value: __compactRuntime.StateValue.newCell({ value: _descriptor_32.toValue(7n),
                                                                                              alignment: _descriptor_32.alignment() }).encode() } },
                                       { push: { storage: true,
                                                 value: __compactRuntime.StateValue.newCell({ value: _descriptor_1.toValue(0n),
                                                                                              alignment: _descriptor_1.alignment() }).encode() } },
                                       { ins: { cached: false, n: 1 } },
                                       { ins: { cached: true, n: 1 } }]);
    __compactRuntime.queryLedgerState(context,
                                      partialProofData,
                                      [
                                       { idx: { cached: false,
                                                pushPath: true,
                                                path: [
                                                       { tag: 'value',
                                                         value: { value: _descriptor_32.toValue(1n),
                                                                  alignment: _descriptor_32.alignment() } }] } },
                                       { push: { storage: false,
                                                 value: __compactRuntime.StateValue.newCell({ value: _descriptor_32.toValue(8n),
                                                                                              alignment: _descriptor_32.alignment() }).encode() } },
                                       { push: { storage: true,
                                                 value: __compactRuntime.StateValue.newArray()
                                                          .arrayPush(__compactRuntime.StateValue.newBoundedMerkleTree(
                                                                       new __compactRuntime.StateBoundedMerkleTree(10)
                                                                     )).arrayPush(__compactRuntime.StateValue.newCell({ value: _descriptor_1.toValue(0n),
                                                                                                                        alignment: _descriptor_1.alignment() })).arrayPush(__compactRuntime.StateValue.newMap(
                                                                                                                                                                             new __compactRuntime.StateMap()
                                                                                                                                                                           ))
                                                          .encode() } },
                                       { idx: { cached: false,
                                                pushPath: true,
                                                path: [
                                                       { tag: 'value',
                                                         value: { value: _descriptor_32.toValue(2n),
                                                                  alignment: _descriptor_32.alignment() } }] } },
                                       { dup: { n: 2 } },
                                       { idx: { cached: false,
                                                pushPath: false,
                                                path: [
                                                       { tag: 'value',
                                                         value: { value: _descriptor_32.toValue(0n),
                                                                  alignment: _descriptor_32.alignment() } }] } },
                                       'root',
                                       { push: { storage: true,
                                                 value: __compactRuntime.StateValue.newNull().encode() } },
                                       { ins: { cached: true, n: 2 } },
                                       { ins: { cached: false, n: 1 } },
                                       { ins: { cached: true, n: 1 } }]);
    __compactRuntime.queryLedgerState(context,
                                      partialProofData,
                                      [
                                       { idx: { cached: false,
                                                pushPath: true,
                                                path: [
                                                       { tag: 'value',
                                                         value: { value: _descriptor_32.toValue(1n),
                                                                  alignment: _descriptor_32.alignment() } }] } },
                                       { push: { storage: false,
                                                 value: __compactRuntime.StateValue.newCell({ value: _descriptor_32.toValue(9n),
                                                                                              alignment: _descriptor_32.alignment() }).encode() } },
                                       { push: { storage: true,
                                                 value: __compactRuntime.StateValue.newCell({ value: _descriptor_1.toValue(0n),
                                                                                              alignment: _descriptor_1.alignment() }).encode() } },
                                       { ins: { cached: false, n: 1 } },
                                       { ins: { cached: true, n: 1 } }]);
    __compactRuntime.queryLedgerState(context,
                                      partialProofData,
                                      [
                                       { idx: { cached: false,
                                                pushPath: true,
                                                path: [
                                                       { tag: 'value',
                                                         value: { value: _descriptor_32.toValue(1n),
                                                                  alignment: _descriptor_32.alignment() } }] } },
                                       { push: { storage: false,
                                                 value: __compactRuntime.StateValue.newCell({ value: _descriptor_32.toValue(10n),
                                                                                              alignment: _descriptor_32.alignment() }).encode() } },
                                       { push: { storage: true,
                                                 value: __compactRuntime.StateValue.newArray()
                                                          .arrayPush(__compactRuntime.StateValue.newBoundedMerkleTree(
                                                                       new __compactRuntime.StateBoundedMerkleTree(6)
                                                                     )).arrayPush(__compactRuntime.StateValue.newCell({ value: _descriptor_1.toValue(0n),
                                                                                                                        alignment: _descriptor_1.alignment() })).arrayPush(__compactRuntime.StateValue.newMap(
                                                                                                                                                                             new __compactRuntime.StateMap()
                                                                                                                                                                           ))
                                                          .encode() } },
                                       { idx: { cached: false,
                                                pushPath: true,
                                                path: [
                                                       { tag: 'value',
                                                         value: { value: _descriptor_32.toValue(2n),
                                                                  alignment: _descriptor_32.alignment() } }] } },
                                       { dup: { n: 2 } },
                                       { idx: { cached: false,
                                                pushPath: false,
                                                path: [
                                                       { tag: 'value',
                                                         value: { value: _descriptor_32.toValue(0n),
                                                                  alignment: _descriptor_32.alignment() } }] } },
                                       'root',
                                       { push: { storage: true,
                                                 value: __compactRuntime.StateValue.newNull().encode() } },
                                       { ins: { cached: true, n: 2 } },
                                       { ins: { cached: false, n: 1 } },
                                       { ins: { cached: true, n: 1 } }]);
    __compactRuntime.queryLedgerState(context,
                                      partialProofData,
                                      [
                                       { idx: { cached: false,
                                                pushPath: true,
                                                path: [
                                                       { tag: 'value',
                                                         value: { value: _descriptor_32.toValue(1n),
                                                                  alignment: _descriptor_32.alignment() } }] } },
                                       { push: { storage: false,
                                                 value: __compactRuntime.StateValue.newCell({ value: _descriptor_32.toValue(11n),
                                                                                              alignment: _descriptor_32.alignment() }).encode() } },
                                       { push: { storage: true,
                                                 value: __compactRuntime.StateValue.newCell({ value: _descriptor_1.toValue(0n),
                                                                                              alignment: _descriptor_1.alignment() }).encode() } },
                                       { ins: { cached: false, n: 1 } },
                                       { ins: { cached: true, n: 1 } }]);
    __compactRuntime.queryLedgerState(context,
                                      partialProofData,
                                      [
                                       { idx: { cached: false,
                                                pushPath: true,
                                                path: [
                                                       { tag: 'value',
                                                         value: { value: _descriptor_32.toValue(1n),
                                                                  alignment: _descriptor_32.alignment() } }] } },
                                       { push: { storage: false,
                                                 value: __compactRuntime.StateValue.newCell({ value: _descriptor_32.toValue(12n),
                                                                                              alignment: _descriptor_32.alignment() }).encode() } },
                                       { push: { storage: true,
                                                 value: __compactRuntime.StateValue.newMap(
                                                          new __compactRuntime.StateMap()
                                                        ).encode() } },
                                       { ins: { cached: false, n: 1 } },
                                       { ins: { cached: true, n: 1 } }]);
    __compactRuntime.queryLedgerState(context,
                                      partialProofData,
                                      [
                                       { idx: { cached: false,
                                                pushPath: true,
                                                path: [
                                                       { tag: 'value',
                                                         value: { value: _descriptor_32.toValue(1n),
                                                                  alignment: _descriptor_32.alignment() } }] } },
                                       { push: { storage: false,
                                                 value: __compactRuntime.StateValue.newCell({ value: _descriptor_32.toValue(13n),
                                                                                              alignment: _descriptor_32.alignment() }).encode() } },
                                       { push: { storage: true,
                                                 value: __compactRuntime.StateValue.newCell({ value: _descriptor_1.toValue(0n),
                                                                                              alignment: _descriptor_1.alignment() }).encode() } },
                                       { ins: { cached: false, n: 1 } },
                                       { ins: { cached: true, n: 1 } }]);
    __compactRuntime.queryLedgerState(context,
                                      partialProofData,
                                      [
                                       { idx: { cached: false,
                                                pushPath: true,
                                                path: [
                                                       { tag: 'value',
                                                         value: { value: _descriptor_32.toValue(1n),
                                                                  alignment: _descriptor_32.alignment() } }] } },
                                       { push: { storage: false,
                                                 value: __compactRuntime.StateValue.newCell({ value: _descriptor_32.toValue(14n),
                                                                                              alignment: _descriptor_32.alignment() }).encode() } },
                                       { push: { storage: true,
                                                 value: __compactRuntime.StateValue.newMap(
                                                          new __compactRuntime.StateMap()
                                                        ).encode() } },
                                       { ins: { cached: false, n: 1 } },
                                       { ins: { cached: true, n: 1 } }]);
    const tmp_0 = this._regulatorPublicKey_0(this._regulatorSecretKey_0(context,
                                                                        partialProofData));
    __compactRuntime.queryLedgerState(context,
                                      partialProofData,
                                      [
                                       { idx: { cached: false,
                                                pushPath: true,
                                                path: [
                                                       { tag: 'value',
                                                         value: { value: _descriptor_32.toValue(0n),
                                                                  alignment: _descriptor_32.alignment() } }] } },
                                       { push: { storage: false,
                                                 value: __compactRuntime.StateValue.newCell({ value: _descriptor_32.toValue(0n),
                                                                                              alignment: _descriptor_32.alignment() }).encode() } },
                                       { push: { storage: true,
                                                 value: __compactRuntime.StateValue.newCell({ value: _descriptor_0.toValue(tmp_0),
                                                                                              alignment: _descriptor_0.alignment() }).encode() } },
                                       { ins: { cached: false, n: 1 } },
                                       { ins: { cached: true, n: 1 } }]);
    const tmp_1 = this._regulatorPublicKey_0(this._regulatorSecretKey_0(context,
                                                                        partialProofData));
    __compactRuntime.queryLedgerState(context,
                                      partialProofData,
                                      [
                                       { idx: { cached: false,
                                                pushPath: true,
                                                path: [
                                                       { tag: 'value',
                                                         value: { value: _descriptor_32.toValue(0n),
                                                                  alignment: _descriptor_32.alignment() } }] } },
                                       { push: { storage: false,
                                                 value: __compactRuntime.StateValue.newCell({ value: _descriptor_32.toValue(1n),
                                                                                              alignment: _descriptor_32.alignment() }).encode() } },
                                       { push: { storage: true,
                                                 value: __compactRuntime.StateValue.newCell({ value: _descriptor_0.toValue(tmp_1),
                                                                                              alignment: _descriptor_0.alignment() }).encode() } },
                                       { ins: { cached: false, n: 1 } },
                                       { ins: { cached: true, n: 1 } }]);
    __compactRuntime.queryLedgerState(context,
                                      partialProofData,
                                      [
                                       { idx: { cached: false,
                                                pushPath: true,
                                                path: [
                                                       { tag: 'value',
                                                         value: { value: _descriptor_32.toValue(0n),
                                                                  alignment: _descriptor_32.alignment() } }] } },
                                       { push: { storage: false,
                                                 value: __compactRuntime.StateValue.newCell({ value: _descriptor_32.toValue(2n),
                                                                                              alignment: _descriptor_32.alignment() }).encode() } },
                                       { push: { storage: true,
                                                 value: __compactRuntime.StateValue.newCell({ value: _descriptor_4.toValue(false),
                                                                                              alignment: _descriptor_4.alignment() }).encode() } },
                                       { ins: { cached: false, n: 1 } },
                                       { ins: { cached: true, n: 1 } }]);
    __compactRuntime.queryLedgerState(context,
                                      partialProofData,
                                      [
                                       { idx: { cached: false,
                                                pushPath: true,
                                                path: [
                                                       { tag: 'value',
                                                         value: { value: _descriptor_32.toValue(1n),
                                                                  alignment: _descriptor_32.alignment() } }] } },
                                       { push: { storage: false,
                                                 value: __compactRuntime.StateValue.newCell({ value: _descriptor_32.toValue(0n),
                                                                                              alignment: _descriptor_32.alignment() }).encode() } },
                                       { push: { storage: true,
                                                 value: __compactRuntime.StateValue.newCell({ value: _descriptor_5.toValue(maxExcursion_0),
                                                                                              alignment: _descriptor_5.alignment() }).encode() } },
                                       { ins: { cached: false, n: 1 } },
                                       { ins: { cached: true, n: 1 } }]);
    __compactRuntime.queryLedgerState(context,
                                      partialProofData,
                                      [
                                       { idx: { cached: false,
                                                pushPath: true,
                                                path: [
                                                       { tag: 'value',
                                                         value: { value: _descriptor_32.toValue(1n),
                                                                  alignment: _descriptor_32.alignment() } }] } },
                                       { push: { storage: false,
                                                 value: __compactRuntime.StateValue.newCell({ value: _descriptor_32.toValue(1n),
                                                                                              alignment: _descriptor_32.alignment() }).encode() } },
                                       { push: { storage: true,
                                                 value: __compactRuntime.StateValue.newCell({ value: _descriptor_5.toValue(maxDefect_0),
                                                                                              alignment: _descriptor_5.alignment() }).encode() } },
                                       { ins: { cached: false, n: 1 } },
                                       { ins: { cached: true, n: 1 } }]);
    __compactRuntime.queryLedgerState(context,
                                      partialProofData,
                                      [
                                       { idx: { cached: false,
                                                pushPath: true,
                                                path: [
                                                       { tag: 'value',
                                                         value: { value: _descriptor_32.toValue(1n),
                                                                  alignment: _descriptor_32.alignment() } }] } },
                                       { push: { storage: false,
                                                 value: __compactRuntime.StateValue.newCell({ value: _descriptor_32.toValue(2n),
                                                                                              alignment: _descriptor_32.alignment() }).encode() } },
                                       { push: { storage: true,
                                                 value: __compactRuntime.StateValue.newCell({ value: _descriptor_5.toValue(minTemp_0),
                                                                                              alignment: _descriptor_5.alignment() }).encode() } },
                                       { ins: { cached: false, n: 1 } },
                                       { ins: { cached: true, n: 1 } }]);
    __compactRuntime.queryLedgerState(context,
                                      partialProofData,
                                      [
                                       { idx: { cached: false,
                                                pushPath: true,
                                                path: [
                                                       { tag: 'value',
                                                         value: { value: _descriptor_32.toValue(1n),
                                                                  alignment: _descriptor_32.alignment() } }] } },
                                       { push: { storage: false,
                                                 value: __compactRuntime.StateValue.newCell({ value: _descriptor_32.toValue(3n),
                                                                                              alignment: _descriptor_32.alignment() }).encode() } },
                                       { push: { storage: true,
                                                 value: __compactRuntime.StateValue.newCell({ value: _descriptor_5.toValue(maxTemp_0),
                                                                                              alignment: _descriptor_5.alignment() }).encode() } },
                                       { ins: { cached: false, n: 1 } },
                                       { ins: { cached: true, n: 1 } }]);
    __compactRuntime.queryLedgerState(context,
                                      partialProofData,
                                      [
                                       { idx: { cached: false,
                                                pushPath: true,
                                                path: [
                                                       { tag: 'value',
                                                         value: { value: _descriptor_32.toValue(1n),
                                                                  alignment: _descriptor_32.alignment() } }] } },
                                       { push: { storage: false,
                                                 value: __compactRuntime.StateValue.newCell({ value: _descriptor_32.toValue(4n),
                                                                                              alignment: _descriptor_32.alignment() }).encode() } },
                                       { push: { storage: true,
                                                 value: __compactRuntime.StateValue.newCell({ value: _descriptor_5.toValue(minSupplierSet_0),
                                                                                              alignment: _descriptor_5.alignment() }).encode() } },
                                       { ins: { cached: false, n: 1 } },
                                       { ins: { cached: true, n: 1 } }]);
    const tmp_2 = 1n;
    __compactRuntime.queryLedgerState(context,
                                      partialProofData,
                                      [
                                       { idx: { cached: false,
                                                pushPath: true,
                                                path: [
                                                       { tag: 'value',
                                                         value: { value: _descriptor_32.toValue(1n),
                                                                  alignment: _descriptor_32.alignment() } }] } },
                                       { push: { storage: false,
                                                 value: __compactRuntime.StateValue.newCell({ value: _descriptor_32.toValue(7n),
                                                                                              alignment: _descriptor_32.alignment() }).encode() } },
                                       { push: { storage: true,
                                                 value: __compactRuntime.StateValue.newCell({ value: _descriptor_1.toValue(tmp_2),
                                                                                              alignment: _descriptor_1.alignment() }).encode() } },
                                       { ins: { cached: false, n: 1 } },
                                       { ins: { cached: true, n: 1 } }]);
    const tmp_3 = 1n;
    __compactRuntime.queryLedgerState(context,
                                      partialProofData,
                                      [
                                       { idx: { cached: false,
                                                pushPath: true,
                                                path: [
                                                       { tag: 'value',
                                                         value: { value: _descriptor_32.toValue(1n),
                                                                  alignment: _descriptor_32.alignment() } },
                                                       { tag: 'value',
                                                         value: { value: _descriptor_32.toValue(5n),
                                                                  alignment: _descriptor_32.alignment() } }] } },
                                       { addi: { immediate: parseInt(__compactRuntime.valueToBigInt(
                                                              { value: _descriptor_5.toValue(tmp_3),
                                                                alignment: _descriptor_5.alignment() }
                                                                .value
                                                            )) } },
                                       { ins: { cached: true, n: 2 } }]);
    const tmp_4 = 1n;
    __compactRuntime.queryLedgerState(context,
                                      partialProofData,
                                      [
                                       { idx: { cached: false,
                                                pushPath: true,
                                                path: [
                                                       { tag: 'value',
                                                         value: { value: _descriptor_32.toValue(1n),
                                                                  alignment: _descriptor_32.alignment() } },
                                                       { tag: 'value',
                                                         value: { value: _descriptor_32.toValue(6n),
                                                                  alignment: _descriptor_32.alignment() } }] } },
                                       { addi: { immediate: parseInt(__compactRuntime.valueToBigInt(
                                                              { value: _descriptor_5.toValue(tmp_4),
                                                                alignment: _descriptor_5.alignment() }
                                                                .value
                                                            )) } },
                                       { ins: { cached: true, n: 2 } }]);
    state_0.data = new __compactRuntime.ChargedState(context.callContext.currentQueryContext.state.state);
    return {
      currentContractState: state_0,
      currentPrivateState: context.callContext.currentPrivateState,
      currentZswapLocalState: context.callContext.currentZswapLocalState
    }
  }
  _merkleTreePathRoot_0(path_0) {
    return { field:
               this._folder_0((...args_0) =>
                                this._merkleTreePathEntryRoot_0(...args_0),
                              this._degradeToTransient_0(this._persistentHash_4({ domain_sep:
                                                                                    new Uint8Array([109, 100, 110, 58, 108, 104]),
                                                                                  data:
                                                                                    path_0.leaf })),
                              path_0.path) };
  }
  _merkleTreePathRoot_1(path_0) {
    return { field:
               this._folder_1((...args_0) =>
                                this._merkleTreePathEntryRoot_0(...args_0),
                              this._degradeToTransient_0(this._persistentHash_4({ domain_sep:
                                                                                    new Uint8Array([109, 100, 110, 58, 108, 104]),
                                                                                  data:
                                                                                    path_0.leaf })),
                              path_0.path) };
  }
  _merkleTreePathEntryRoot_0(recursiveDigest_0, entry_0) {
    const left_0 = entry_0.goes_left ? recursiveDigest_0 : entry_0.sibling.field;
    const right_0 = entry_0.goes_left ?
                    entry_0.sibling.field :
                    recursiveDigest_0;
    return this._transientHash_0([left_0, right_0]);
  }
  async _blockTimeLt_0(context, partialProofData, time_0) {
    return _descriptor_4.fromValue(__compactRuntime.queryLedgerState(context,
                                                                     partialProofData,
                                                                     [
                                                                      { dup: { n: 2 } },
                                                                      { idx: { cached: true,
                                                                               pushPath: false,
                                                                               path: [
                                                                                      { tag: 'value',
                                                                                        value: { value: _descriptor_32.toValue(2n),
                                                                                                 alignment: _descriptor_32.alignment() } }] } },
                                                                      { push: { storage: false,
                                                                                value: __compactRuntime.StateValue.newCell({ value: _descriptor_1.toValue(time_0),
                                                                                                                             alignment: _descriptor_1.alignment() }).encode() } },
                                                                      'lt',
                                                                      { popeq: { cached: true,
                                                                                 result: undefined } }]).value);
  }
  _reverseBytes32_0(b_0) {
    const v_0 = Array.from(b_0, BigInt);
    return Uint8Array.from([v_0[31],
                            v_0[30],
                            v_0[29],
                            v_0[28],
                            v_0[27],
                            v_0[26],
                            v_0[25],
                            v_0[24],
                            v_0[23],
                            v_0[22],
                            v_0[21],
                            v_0[20],
                            v_0[19],
                            v_0[18],
                            v_0[17],
                            v_0[16],
                            v_0[15],
                            v_0[14],
                            v_0[13],
                            v_0[12],
                            v_0[11],
                            v_0[10],
                            v_0[9],
                            v_0[8],
                            v_0[7],
                            v_0[6],
                            v_0[5],
                            v_0[4],
                            v_0[3],
                            v_0[2],
                            v_0[1],
                            v_0[0]],
                           Number);
  }
  _secp256r1EcdsaVerify_0(msgHash_0, sig_0, pk_0) {
    __compactRuntime.assert(!this._equal_0(pk_0,
                                           ({x: 0n, y: 0n, identity: true})),
                            'Secp256r1Point identity is not a permitted secp256r1EcdsaVerify verification key');
    const z_0 = __compactRuntime.convertBytesToField(115792089210356248762697446949407573529996955224135760342422259061068512044368n,
                                                     32,
                                                     this._reverseBytes32_0(msgHash_0),
                                                     'Secp256r1Scalar',
                                                     '<standard library>');
    const __compact_pattern_tmp2_0 = sig_0;
    const r_0 = __compact_pattern_tmp2_0.r;
    const s_0 = __compact_pattern_tmp2_0.s;
    const w_0 = this._inv_0(s_0);
    const u1_0 = __compactRuntime.secp256r1ScalarMul(z_0, w_0);
    const u2_0 = __compactRuntime.secp256r1ScalarMul(r_0, w_0);
    const point_0 = this._ecAdd_0(this._ecMulGenerator_0(u1_0),
                                  this._ecMul_0(pk_0, u2_0));
    return __compactRuntime.convertBytesToField(115792089210356248762697446949407573529996955224135760342422259061068512044368n,
                                                32,
                                                __compactRuntime.convertBigintToBytes(32,
                                                                                      this._secp256r1PointX_0(point_0),
                                                                                      '<standard library>'),
                                                'Secp256r1Scalar',
                                                '<standard library>')
           ===
           r_0;
  }
  _transientHash_0(value_0) {
    const result_0 = __compactRuntime.transientHash(_descriptor_25, value_0);
    return result_0;
  }
  _persistentHash_0(value_0) {
    const result_0 = __compactRuntime.persistentHash(_descriptor_11, value_0);
    return result_0;
  }
  _persistentHash_1(value_0) {
    const result_0 = __compactRuntime.persistentHash(_descriptor_23, value_0);
    return result_0;
  }
  _persistentHash_2(value_0) {
    const result_0 = __compactRuntime.persistentHash(_descriptor_24, value_0);
    return result_0;
  }
  _persistentHash_3(value_0) {
    const result_0 = __compactRuntime.persistentHash(_descriptor_20, value_0);
    return result_0;
  }
  _persistentHash_4(value_0) {
    const result_0 = __compactRuntime.persistentHash(_descriptor_22, value_0);
    return result_0;
  }
  _persistentCommit_0(value_0, rand_0) {
    const result_0 = __compactRuntime.persistentCommit(_descriptor_7,
                                                       value_0,
                                                       rand_0);
    return result_0;
  }
  _degradeToTransient_0(x_0) {
    const result_0 = __compactRuntime.degradeToTransient(x_0);
    return result_0;
  }
  _inv_0(s_0) {
    const result_0 = __compactRuntime.secp256r1ScalarInv(s_0);
    return result_0;
  }
  _secp256r1PointX_0(pt_0) {
    const result_0 = __compactRuntime.secp256r1PointX(pt_0);
    return result_0;
  }
  _ecAdd_0(a_0, b_0) {
    const result_0 = __compactRuntime.secp256r1Add(a_0, b_0);
    return result_0;
  }
  _ecMul_0(a_0, b_0) {
    const result_0 = __compactRuntime.secp256r1Mul(a_0, b_0);
    return result_0;
  }
  _ecMulGenerator_0(b_0) {
    const result_0 = __compactRuntime.secp256r1MulGenerator(b_0);
    return result_0;
  }
  _regulatorSecretKey_0(context, partialProofData) {
    const witnessContext_0 = __compactRuntime.createWitnessContext(ledger(context.callContext.currentQueryContext.state), context.callContext.currentPrivateState, context.callContext.currentQueryContext.address);
    const [nextPrivateState_0, result_0] = this.witnesses.regulatorSecretKey(witnessContext_0);
    context.callContext.currentPrivateState = nextPrivateState_0;
    if (!(result_0.buffer instanceof ArrayBuffer && result_0.BYTES_PER_ELEMENT === 1 && result_0.length === 32)) {
      __compactRuntime.typeError('regulatorSecretKey',
                                 'return value',
                                 'sourceseal.compact line 91 char 1',
                                 'Bytes<32>',
                                 result_0)
    }
    partialProofData.privateTranscriptOutputs.push({
      value: _descriptor_0.toValue(result_0),
      alignment: _descriptor_0.alignment()
    });
    return result_0;
  }
  _supplierSecretKey_0(context, partialProofData) {
    const witnessContext_0 = __compactRuntime.createWitnessContext(ledger(context.callContext.currentQueryContext.state), context.callContext.currentPrivateState, context.callContext.currentQueryContext.address);
    const [nextPrivateState_0, result_0] = this.witnesses.supplierSecretKey(witnessContext_0);
    context.callContext.currentPrivateState = nextPrivateState_0;
    if (!(result_0.buffer instanceof ArrayBuffer && result_0.BYTES_PER_ELEMENT === 1 && result_0.length === 32)) {
      __compactRuntime.typeError('supplierSecretKey',
                                 'return value',
                                 'sourceseal.compact line 92 char 1',
                                 'Bytes<32>',
                                 result_0)
    }
    partialProofData.privateTranscriptOutputs.push({
      value: _descriptor_0.toValue(result_0),
      alignment: _descriptor_0.alignment()
    });
    return result_0;
  }
  _supplierMembershipPath_0(context, partialProofData, commitment_0) {
    const witnessContext_0 = __compactRuntime.createWitnessContext(ledger(context.callContext.currentQueryContext.state), context.callContext.currentPrivateState, context.callContext.currentQueryContext.address);
    const [nextPrivateState_0, result_0] = this.witnesses.supplierMembershipPath(witnessContext_0,
                                                                                 commitment_0);
    context.callContext.currentPrivateState = nextPrivateState_0;
    if (!(typeof(result_0) === 'object' && result_0.leaf.buffer instanceof ArrayBuffer && result_0.leaf.BYTES_PER_ELEMENT === 1 && result_0.leaf.length === 32 && Array.isArray(result_0.path) && result_0.path.length === 10 && result_0.path.every((t) => typeof(t) === 'object' && typeof(t.sibling) === 'object' && typeof(t.sibling.field) === 'bigint' && t.sibling.field >= 0 && t.sibling.field <= __compactRuntime.MAX_FIELD && typeof(t.goes_left) === 'boolean'))) {
      __compactRuntime.typeError('supplierMembershipPath',
                                 'return value',
                                 'sourceseal.compact line 93 char 1',
                                 'struct MerkleTreePath<leaf: Bytes<32>, path: Vector<10, struct MerkleTreePathEntry<sibling: struct MerkleTreeDigest<field: Field>, goes_left: Boolean>>>',
                                 result_0)
    }
    partialProofData.privateTranscriptOutputs.push({
      value: _descriptor_18.toValue(result_0),
      alignment: _descriptor_18.alignment()
    });
    return result_0;
  }
  _attestorMembershipPath_0(context, partialProofData, commitment_0) {
    const witnessContext_0 = __compactRuntime.createWitnessContext(ledger(context.callContext.currentQueryContext.state), context.callContext.currentPrivateState, context.callContext.currentQueryContext.address);
    const [nextPrivateState_0, result_0] = this.witnesses.attestorMembershipPath(witnessContext_0,
                                                                                 commitment_0);
    context.callContext.currentPrivateState = nextPrivateState_0;
    if (!(typeof(result_0) === 'object' && result_0.leaf.buffer instanceof ArrayBuffer && result_0.leaf.BYTES_PER_ELEMENT === 1 && result_0.leaf.length === 32 && Array.isArray(result_0.path) && result_0.path.length === 6 && result_0.path.every((t) => typeof(t) === 'object' && typeof(t.sibling) === 'object' && typeof(t.sibling.field) === 'bigint' && t.sibling.field >= 0 && t.sibling.field <= __compactRuntime.MAX_FIELD && typeof(t.goes_left) === 'boolean'))) {
      __compactRuntime.typeError('attestorMembershipPath',
                                 'return value',
                                 'sourceseal.compact line 94 char 1',
                                 'struct MerkleTreePath<leaf: Bytes<32>, path: Vector<6, struct MerkleTreePathEntry<sibling: struct MerkleTreeDigest<field: Field>, goes_left: Boolean>>>',
                                 result_0)
    }
    partialProofData.privateTranscriptOutputs.push({
      value: _descriptor_16.toValue(result_0),
      alignment: _descriptor_16.alignment()
    });
    return result_0;
  }
  _lotReport_0(context, partialProofData, lotHash_0) {
    const witnessContext_0 = __compactRuntime.createWitnessContext(ledger(context.callContext.currentQueryContext.state), context.callContext.currentPrivateState, context.callContext.currentQueryContext.address);
    const [nextPrivateState_0, result_0] = this.witnesses.lotReport(witnessContext_0,
                                                                    lotHash_0);
    context.callContext.currentPrivateState = nextPrivateState_0;
    if (!(typeof(result_0) === 'object' && Array.isArray(result_0.readings) && result_0.readings.length === 12 && result_0.readings.every((t) => typeof(t) === 'bigint' && t >= 0n && t <= 65535n) && typeof(result_0.intervalMinutes) === 'bigint' && result_0.intervalMinutes >= 0n && result_0.intervalMinutes <= 65535n && typeof(result_0.defectBps) === 'bigint' && result_0.defectBps >= 0n && result_0.defectBps <= 65535n)) {
      __compactRuntime.typeError('lotReport',
                                 'return value',
                                 'sourceseal.compact line 95 char 1',
                                 'struct QaReport<readings: Vector<12, Uint<0..65536>>, intervalMinutes: Uint<0..65536>, defectBps: Uint<0..65536>>',
                                 result_0)
    }
    partialProofData.privateTranscriptOutputs.push({
      value: _descriptor_7.toValue(result_0),
      alignment: _descriptor_7.alignment()
    });
    return result_0;
  }
  _lotSalt_0(context, partialProofData, lotHash_0) {
    const witnessContext_0 = __compactRuntime.createWitnessContext(ledger(context.callContext.currentQueryContext.state), context.callContext.currentPrivateState, context.callContext.currentQueryContext.address);
    const [nextPrivateState_0, result_0] = this.witnesses.lotSalt(witnessContext_0,
                                                                  lotHash_0);
    context.callContext.currentPrivateState = nextPrivateState_0;
    if (!(result_0.buffer instanceof ArrayBuffer && result_0.BYTES_PER_ELEMENT === 1 && result_0.length === 32)) {
      __compactRuntime.typeError('lotSalt',
                                 'return value',
                                 'sourceseal.compact line 96 char 1',
                                 'Bytes<32>',
                                 result_0)
    }
    partialProofData.privateTranscriptOutputs.push({
      value: _descriptor_0.toValue(result_0),
      alignment: _descriptor_0.alignment()
    });
    return result_0;
  }
  _lotValidUntil_0(context, partialProofData, lotHash_0) {
    const witnessContext_0 = __compactRuntime.createWitnessContext(ledger(context.callContext.currentQueryContext.state), context.callContext.currentPrivateState, context.callContext.currentQueryContext.address);
    const [nextPrivateState_0, result_0] = this.witnesses.lotValidUntil(witnessContext_0,
                                                                        lotHash_0);
    context.callContext.currentPrivateState = nextPrivateState_0;
    if (!(typeof(result_0) === 'bigint' && result_0 >= 0n && result_0 <= 18446744073709551615n)) {
      __compactRuntime.typeError('lotValidUntil',
                                 'return value',
                                 'sourceseal.compact line 97 char 1',
                                 'Uint<0..18446744073709551616>',
                                 result_0)
    }
    partialProofData.privateTranscriptOutputs.push({
      value: _descriptor_1.toValue(result_0),
      alignment: _descriptor_1.alignment()
    });
    return result_0;
  }
  _lotAttestorKey_0(context, partialProofData, lotHash_0) {
    const witnessContext_0 = __compactRuntime.createWitnessContext(ledger(context.callContext.currentQueryContext.state), context.callContext.currentPrivateState, context.callContext.currentQueryContext.address);
    const [nextPrivateState_0, result_0] = this.witnesses.lotAttestorKey(witnessContext_0,
                                                                         lotHash_0);
    context.callContext.currentPrivateState = nextPrivateState_0;
    if (!(__compactRuntime.isValidSecp256r1Point(result_0))) {
      __compactRuntime.typeError('lotAttestorKey',
                                 'return value',
                                 'sourceseal.compact line 98 char 1',
                                 'Secp256r1Point',
                                 result_0)
    }
    partialProofData.privateTranscriptOutputs.push({
      value: _descriptor_11.toValue(result_0),
      alignment: _descriptor_11.alignment()
    });
    return result_0;
  }
  _lotAttestorSignature_0(context, partialProofData, lotHash_0) {
    const witnessContext_0 = __compactRuntime.createWitnessContext(ledger(context.callContext.currentQueryContext.state), context.callContext.currentPrivateState, context.callContext.currentQueryContext.address);
    const [nextPrivateState_0, result_0] = this.witnesses.lotAttestorSignature(witnessContext_0,
                                                                               lotHash_0);
    context.callContext.currentPrivateState = nextPrivateState_0;
    if (!(typeof(result_0) === 'object' && typeof(result_0.r) === 'bigint' && result_0.r >= 0 && result_0.r <= __compactRuntime.MAX_SECP256R1_SCALAR && typeof(result_0.s) === 'bigint' && result_0.s >= 0 && result_0.s <= __compactRuntime.MAX_SECP256R1_SCALAR)) {
      __compactRuntime.typeError('lotAttestorSignature',
                                 'return value',
                                 'sourceseal.compact line 99 char 1',
                                 'struct Secp256r1EcdsaSignature<r: Secp256r1Scalar, s: Secp256r1Scalar>',
                                 result_0)
    }
    partialProofData.privateTranscriptOutputs.push({
      value: _descriptor_13.toValue(result_0),
      alignment: _descriptor_13.alignment()
    });
    return result_0;
  }
  _newRegulatorSecretKey_0(context, partialProofData) {
    const witnessContext_0 = __compactRuntime.createWitnessContext(ledger(context.callContext.currentQueryContext.state), context.callContext.currentPrivateState, context.callContext.currentQueryContext.address);
    const [nextPrivateState_0, result_0] = this.witnesses.newRegulatorSecretKey(witnessContext_0);
    context.callContext.currentPrivateState = nextPrivateState_0;
    if (!(result_0.buffer instanceof ArrayBuffer && result_0.BYTES_PER_ELEMENT === 1 && result_0.length === 32)) {
      __compactRuntime.typeError('newRegulatorSecretKey',
                                 'return value',
                                 'sourceseal.compact line 100 char 1',
                                 'Bytes<32>',
                                 result_0)
    }
    partialProofData.privateTranscriptOutputs.push({
      value: _descriptor_0.toValue(result_0),
      alignment: _descriptor_0.alignment()
    });
    return result_0;
  }
  _regulatorPublicKey_0(sk_0) {
    return this._persistentHash_1([new Uint8Array([115, 111, 117, 114, 99, 101, 115, 101, 97, 108, 58, 114, 101, 103, 117, 108, 97, 116, 111, 114, 58, 112, 107, 0, 0, 0, 0, 0, 0, 0, 0, 0]),
                                   sk_0]);
  }
  _supplierCommitment_0(sk_0) {
    return this._persistentHash_1([new Uint8Array([115, 111, 117, 114, 99, 101, 115, 101, 97, 108, 58, 115, 117, 112, 112, 108, 105, 101, 114, 58, 99, 109, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0]),
                                   sk_0]);
  }
  _attestorCommitment_0(pk_0) { return this._persistentHash_0(pk_0); }
  _lotHashOf_0(batchRef_0) {
    return this._persistentHash_1([new Uint8Array([115, 111, 117, 114, 99, 101, 115, 101, 97, 108, 58, 108, 111, 116, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0]),
                                   batchRef_0]);
  }
  _ownerTag_0(sk_0, lotHash_0) {
    return this._persistentHash_2([new Uint8Array([115, 111, 117, 114, 99, 101, 115, 101, 97, 108, 58, 111, 119, 110, 101, 114, 58, 116, 97, 103, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0]),
                                   sk_0,
                                   lotHash_0]);
  }
  _qaCommitment_0(report_0, salt_0) {
    return this._persistentCommit_0(report_0, salt_0);
  }
  _attestationDigest_0(lotHash_0, supplier_0, validUntil_0, report_0) {
    return this._persistentHash_3({ domain:
                                      new Uint8Array([115, 111, 117, 114, 99, 101, 115, 101, 97, 108, 58, 97, 116, 116, 101, 115, 116, 97, 116, 105, 111, 110, 58, 118, 50, 0, 0, 0, 0, 0, 0, 0]),
                                    lotHash: lotHash_0,
                                    supplier: supplier_0,
                                    validUntil: validUntil_0,
                                    report: report_0 });
  }
  _outside_0(r_0, lo_0, hi_0) { return r_0 < lo_0 || r_0 > hi_0 ? 1n : 0n; }
  _excursionMinutes_0(report_0, lo_0, hi_0) {
    const r_0 = report_0.readings;
    const n_0 = this._outside_0(r_0[0], lo_0, hi_0)
                +
                this._outside_0(r_0[1], lo_0, hi_0)
                +
                this._outside_0(r_0[2], lo_0, hi_0)
                +
                this._outside_0(r_0[3], lo_0, hi_0)
                +
                this._outside_0(r_0[4], lo_0, hi_0)
                +
                this._outside_0(r_0[5], lo_0, hi_0)
                +
                this._outside_0(r_0[6], lo_0, hi_0)
                +
                this._outside_0(r_0[7], lo_0, hi_0)
                +
                this._outside_0(r_0[8], lo_0, hi_0)
                +
                this._outside_0(r_0[9], lo_0, hi_0)
                +
                this._outside_0(r_0[10], lo_0, hi_0)
                +
                this._outside_0(r_0[11], lo_0, hi_0);
    return ((t1) => {
             if (t1 > 4294967295n) {
               throw new __compactRuntime.CompactError('sourceseal.compact line 179 char 10: cast from Field or Uint value to smaller Uint value failed: ' + t1 + ' is greater than 4294967295');
             }
             return t1;
           })(n_0 * report_0.intervalMinutes);
  }
  async _assertRegulator_0(context, partialProofData) {
    __compactRuntime.assert(this._equal_1(_descriptor_0.fromValue(__compactRuntime.queryLedgerState(context,
                                                                                                    partialProofData,
                                                                                                    [
                                                                                                     { dup: { n: 0 } },
                                                                                                     { idx: { cached: false,
                                                                                                              pushPath: false,
                                                                                                              path: [
                                                                                                                     { tag: 'value',
                                                                                                                       value: { value: _descriptor_32.toValue(0n),
                                                                                                                                alignment: _descriptor_32.alignment() } },
                                                                                                                     { tag: 'value',
                                                                                                                       value: { value: _descriptor_32.toValue(0n),
                                                                                                                                alignment: _descriptor_32.alignment() } }] } },
                                                                                                     { popeq: { cached: false,
                                                                                                                result: undefined } }]).value),
                                          this._regulatorPublicKey_0(this._regulatorSecretKey_0(context,
                                                                                                partialProofData))),
                            'SourceSeal: caller is not the regulator');
    return [];
  }
  async _approveSupplier_0(context, partialProofData, commitment_0) {
    await this._assertRegulator_0(context, partialProofData);
    __compactRuntime.queryLedgerState(context,
                                      partialProofData,
                                      [
                                       { idx: { cached: false,
                                                pushPath: true,
                                                path: [
                                                       { tag: 'value',
                                                         value: { value: _descriptor_32.toValue(1n),
                                                                  alignment: _descriptor_32.alignment() } },
                                                       { tag: 'value',
                                                         value: { value: _descriptor_32.toValue(8n),
                                                                  alignment: _descriptor_32.alignment() } }] } },
                                       { idx: { cached: false,
                                                pushPath: true,
                                                path: [
                                                       { tag: 'value',
                                                         value: { value: _descriptor_32.toValue(0n),
                                                                  alignment: _descriptor_32.alignment() } }] } },
                                       { dup: { n: 2 } },
                                       { idx: { cached: false,
                                                pushPath: false,
                                                path: [
                                                       { tag: 'value',
                                                         value: { value: _descriptor_32.toValue(1n),
                                                                  alignment: _descriptor_32.alignment() } }] } },
                                       { push: { storage: true,
                                                 value: __compactRuntime.StateValue.newCell(__compactRuntime.leafHash(
                                                                                              { value: _descriptor_0.toValue(commitment_0),
                                                                                                alignment: _descriptor_0.alignment() }
                                                                                            )).encode() } },
                                       { ins: { cached: false, n: 1 } },
                                       { ins: { cached: true, n: 1 } },
                                       { idx: { cached: false,
                                                pushPath: true,
                                                path: [
                                                       { tag: 'value',
                                                         value: { value: _descriptor_32.toValue(1n),
                                                                  alignment: _descriptor_32.alignment() } }] } },
                                       { addi: { immediate: 1 } },
                                       { ins: { cached: true, n: 1 } },
                                       { idx: { cached: false,
                                                pushPath: true,
                                                path: [
                                                       { tag: 'value',
                                                         value: { value: _descriptor_32.toValue(2n),
                                                                  alignment: _descriptor_32.alignment() } }] } },
                                       { dup: { n: 2 } },
                                       { idx: { cached: false,
                                                pushPath: false,
                                                path: [
                                                       { tag: 'value',
                                                         value: { value: _descriptor_32.toValue(0n),
                                                                  alignment: _descriptor_32.alignment() } }] } },
                                       'root',
                                       { push: { storage: true,
                                                 value: __compactRuntime.StateValue.newNull().encode() } },
                                       { ins: { cached: false, n: 1 } },
                                       { ins: { cached: true, n: 3 } }]);
    const tmp_0 = 1n;
    __compactRuntime.queryLedgerState(context,
                                      partialProofData,
                                      [
                                       { idx: { cached: false,
                                                pushPath: true,
                                                path: [
                                                       { tag: 'value',
                                                         value: { value: _descriptor_32.toValue(1n),
                                                                  alignment: _descriptor_32.alignment() } },
                                                       { tag: 'value',
                                                         value: { value: _descriptor_32.toValue(9n),
                                                                  alignment: _descriptor_32.alignment() } }] } },
                                       { addi: { immediate: parseInt(__compactRuntime.valueToBigInt(
                                                              { value: _descriptor_5.toValue(tmp_0),
                                                                alignment: _descriptor_5.alignment() }
                                                                .value
                                                            )) } },
                                       { ins: { cached: true, n: 2 } }]);
    return [];
  }
  async _approveAttestor_0(context, partialProofData, commitment_0) {
    await this._assertRegulator_0(context, partialProofData);
    __compactRuntime.queryLedgerState(context,
                                      partialProofData,
                                      [
                                       { idx: { cached: false,
                                                pushPath: true,
                                                path: [
                                                       { tag: 'value',
                                                         value: { value: _descriptor_32.toValue(1n),
                                                                  alignment: _descriptor_32.alignment() } },
                                                       { tag: 'value',
                                                         value: { value: _descriptor_32.toValue(10n),
                                                                  alignment: _descriptor_32.alignment() } }] } },
                                       { idx: { cached: false,
                                                pushPath: true,
                                                path: [
                                                       { tag: 'value',
                                                         value: { value: _descriptor_32.toValue(0n),
                                                                  alignment: _descriptor_32.alignment() } }] } },
                                       { dup: { n: 2 } },
                                       { idx: { cached: false,
                                                pushPath: false,
                                                path: [
                                                       { tag: 'value',
                                                         value: { value: _descriptor_32.toValue(1n),
                                                                  alignment: _descriptor_32.alignment() } }] } },
                                       { push: { storage: true,
                                                 value: __compactRuntime.StateValue.newCell(__compactRuntime.leafHash(
                                                                                              { value: _descriptor_0.toValue(commitment_0),
                                                                                                alignment: _descriptor_0.alignment() }
                                                                                            )).encode() } },
                                       { ins: { cached: false, n: 1 } },
                                       { ins: { cached: true, n: 1 } },
                                       { idx: { cached: false,
                                                pushPath: true,
                                                path: [
                                                       { tag: 'value',
                                                         value: { value: _descriptor_32.toValue(1n),
                                                                  alignment: _descriptor_32.alignment() } }] } },
                                       { addi: { immediate: 1 } },
                                       { ins: { cached: true, n: 1 } },
                                       { idx: { cached: false,
                                                pushPath: true,
                                                path: [
                                                       { tag: 'value',
                                                         value: { value: _descriptor_32.toValue(2n),
                                                                  alignment: _descriptor_32.alignment() } }] } },
                                       { dup: { n: 2 } },
                                       { idx: { cached: false,
                                                pushPath: false,
                                                path: [
                                                       { tag: 'value',
                                                         value: { value: _descriptor_32.toValue(0n),
                                                                  alignment: _descriptor_32.alignment() } }] } },
                                       'root',
                                       { push: { storage: true,
                                                 value: __compactRuntime.StateValue.newNull().encode() } },
                                       { ins: { cached: false, n: 1 } },
                                       { ins: { cached: true, n: 3 } }]);
    const tmp_0 = 1n;
    __compactRuntime.queryLedgerState(context,
                                      partialProofData,
                                      [
                                       { idx: { cached: false,
                                                pushPath: true,
                                                path: [
                                                       { tag: 'value',
                                                         value: { value: _descriptor_32.toValue(1n),
                                                                  alignment: _descriptor_32.alignment() } },
                                                       { tag: 'value',
                                                         value: { value: _descriptor_32.toValue(11n),
                                                                  alignment: _descriptor_32.alignment() } }] } },
                                       { addi: { immediate: parseInt(__compactRuntime.valueToBigInt(
                                                              { value: _descriptor_5.toValue(tmp_0),
                                                                alignment: _descriptor_5.alignment() }
                                                                .value
                                                            )) } },
                                       { ins: { cached: true, n: 2 } }]);
    return [];
  }
  async _updatePolicy_0(context,
                        partialProofData,
                        maxExcursion_0,
                        maxDefect_0,
                        minTemp_0,
                        maxTemp_0,
                        minSupplierSet_0)
  {
    await this._assertRegulator_0(context, partialProofData);
    let t_0;
    __compactRuntime.assert((t_0 = minTemp_0, t_0 <= maxTemp_0),
                            'SourceSeal: temperature band is empty');
    __compactRuntime.queryLedgerState(context,
                                      partialProofData,
                                      [
                                       { idx: { cached: false,
                                                pushPath: true,
                                                path: [
                                                       { tag: 'value',
                                                         value: { value: _descriptor_32.toValue(1n),
                                                                  alignment: _descriptor_32.alignment() } }] } },
                                       { push: { storage: false,
                                                 value: __compactRuntime.StateValue.newCell({ value: _descriptor_32.toValue(0n),
                                                                                              alignment: _descriptor_32.alignment() }).encode() } },
                                       { push: { storage: true,
                                                 value: __compactRuntime.StateValue.newCell({ value: _descriptor_5.toValue(maxExcursion_0),
                                                                                              alignment: _descriptor_5.alignment() }).encode() } },
                                       { ins: { cached: false, n: 1 } },
                                       { ins: { cached: true, n: 1 } }]);
    __compactRuntime.queryLedgerState(context,
                                      partialProofData,
                                      [
                                       { idx: { cached: false,
                                                pushPath: true,
                                                path: [
                                                       { tag: 'value',
                                                         value: { value: _descriptor_32.toValue(1n),
                                                                  alignment: _descriptor_32.alignment() } }] } },
                                       { push: { storage: false,
                                                 value: __compactRuntime.StateValue.newCell({ value: _descriptor_32.toValue(1n),
                                                                                              alignment: _descriptor_32.alignment() }).encode() } },
                                       { push: { storage: true,
                                                 value: __compactRuntime.StateValue.newCell({ value: _descriptor_5.toValue(maxDefect_0),
                                                                                              alignment: _descriptor_5.alignment() }).encode() } },
                                       { ins: { cached: false, n: 1 } },
                                       { ins: { cached: true, n: 1 } }]);
    __compactRuntime.queryLedgerState(context,
                                      partialProofData,
                                      [
                                       { idx: { cached: false,
                                                pushPath: true,
                                                path: [
                                                       { tag: 'value',
                                                         value: { value: _descriptor_32.toValue(1n),
                                                                  alignment: _descriptor_32.alignment() } }] } },
                                       { push: { storage: false,
                                                 value: __compactRuntime.StateValue.newCell({ value: _descriptor_32.toValue(2n),
                                                                                              alignment: _descriptor_32.alignment() }).encode() } },
                                       { push: { storage: true,
                                                 value: __compactRuntime.StateValue.newCell({ value: _descriptor_5.toValue(minTemp_0),
                                                                                              alignment: _descriptor_5.alignment() }).encode() } },
                                       { ins: { cached: false, n: 1 } },
                                       { ins: { cached: true, n: 1 } }]);
    __compactRuntime.queryLedgerState(context,
                                      partialProofData,
                                      [
                                       { idx: { cached: false,
                                                pushPath: true,
                                                path: [
                                                       { tag: 'value',
                                                         value: { value: _descriptor_32.toValue(1n),
                                                                  alignment: _descriptor_32.alignment() } }] } },
                                       { push: { storage: false,
                                                 value: __compactRuntime.StateValue.newCell({ value: _descriptor_32.toValue(3n),
                                                                                              alignment: _descriptor_32.alignment() }).encode() } },
                                       { push: { storage: true,
                                                 value: __compactRuntime.StateValue.newCell({ value: _descriptor_5.toValue(maxTemp_0),
                                                                                              alignment: _descriptor_5.alignment() }).encode() } },
                                       { ins: { cached: false, n: 1 } },
                                       { ins: { cached: true, n: 1 } }]);
    __compactRuntime.queryLedgerState(context,
                                      partialProofData,
                                      [
                                       { idx: { cached: false,
                                                pushPath: true,
                                                path: [
                                                       { tag: 'value',
                                                         value: { value: _descriptor_32.toValue(1n),
                                                                  alignment: _descriptor_32.alignment() } }] } },
                                       { push: { storage: false,
                                                 value: __compactRuntime.StateValue.newCell({ value: _descriptor_32.toValue(4n),
                                                                                              alignment: _descriptor_32.alignment() }).encode() } },
                                       { push: { storage: true,
                                                 value: __compactRuntime.StateValue.newCell({ value: _descriptor_5.toValue(minSupplierSet_0),
                                                                                              alignment: _descriptor_5.alignment() }).encode() } },
                                       { ins: { cached: false, n: 1 } },
                                       { ins: { cached: true, n: 1 } }]);
    const tmp_0 = 1n;
    __compactRuntime.queryLedgerState(context,
                                      partialProofData,
                                      [
                                       { idx: { cached: false,
                                                pushPath: true,
                                                path: [
                                                       { tag: 'value',
                                                         value: { value: _descriptor_32.toValue(1n),
                                                                  alignment: _descriptor_32.alignment() } },
                                                       { tag: 'value',
                                                         value: { value: _descriptor_32.toValue(5n),
                                                                  alignment: _descriptor_32.alignment() } }] } },
                                       { addi: { immediate: parseInt(__compactRuntime.valueToBigInt(
                                                              { value: _descriptor_5.toValue(tmp_0),
                                                                alignment: _descriptor_5.alignment() }
                                                                .value
                                                            )) } },
                                       { ins: { cached: true, n: 2 } }]);
    return [];
  }
  async _rotateSupplierSet_0(context, partialProofData, invalidatePast_0) {
    await this._assertRegulator_0(context, partialProofData);
    __compactRuntime.queryLedgerState(context,
                                      partialProofData,
                                      [
                                       { idx: { cached: false,
                                                pushPath: true,
                                                path: [
                                                       { tag: 'value',
                                                         value: { value: _descriptor_32.toValue(1n),
                                                                  alignment: _descriptor_32.alignment() } }] } },
                                       { push: { storage: false,
                                                 value: __compactRuntime.StateValue.newCell({ value: _descriptor_32.toValue(8n),
                                                                                              alignment: _descriptor_32.alignment() }).encode() } },
                                       { push: { storage: true,
                                                 value: __compactRuntime.StateValue.newArray()
                                                          .arrayPush(__compactRuntime.StateValue.newBoundedMerkleTree(
                                                                       new __compactRuntime.StateBoundedMerkleTree(10)
                                                                     )).arrayPush(__compactRuntime.StateValue.newCell({ value: _descriptor_1.toValue(0n),
                                                                                                                        alignment: _descriptor_1.alignment() })).arrayPush(__compactRuntime.StateValue.newMap(
                                                                                                                                                                             new __compactRuntime.StateMap()
                                                                                                                                                                           ))
                                                          .encode() } },
                                       { idx: { cached: false,
                                                pushPath: true,
                                                path: [
                                                       { tag: 'value',
                                                         value: { value: _descriptor_32.toValue(2n),
                                                                  alignment: _descriptor_32.alignment() } }] } },
                                       { dup: { n: 2 } },
                                       { idx: { cached: false,
                                                pushPath: false,
                                                path: [
                                                       { tag: 'value',
                                                         value: { value: _descriptor_32.toValue(0n),
                                                                  alignment: _descriptor_32.alignment() } }] } },
                                       'root',
                                       { push: { storage: true,
                                                 value: __compactRuntime.StateValue.newNull().encode() } },
                                       { ins: { cached: true, n: 2 } },
                                       { ins: { cached: false, n: 1 } },
                                       { ins: { cached: true, n: 1 } }]);
    __compactRuntime.queryLedgerState(context,
                                      partialProofData,
                                      [
                                       { idx: { cached: false,
                                                pushPath: true,
                                                path: [
                                                       { tag: 'value',
                                                         value: { value: _descriptor_32.toValue(1n),
                                                                  alignment: _descriptor_32.alignment() } }] } },
                                       { push: { storage: false,
                                                 value: __compactRuntime.StateValue.newCell({ value: _descriptor_32.toValue(9n),
                                                                                              alignment: _descriptor_32.alignment() }).encode() } },
                                       { push: { storage: true,
                                                 value: __compactRuntime.StateValue.newCell({ value: _descriptor_1.toValue(0n),
                                                                                              alignment: _descriptor_1.alignment() }).encode() } },
                                       { ins: { cached: false, n: 1 } },
                                       { ins: { cached: true, n: 1 } }]);
    const tmp_0 = 1n;
    __compactRuntime.queryLedgerState(context,
                                      partialProofData,
                                      [
                                       { idx: { cached: false,
                                                pushPath: true,
                                                path: [
                                                       { tag: 'value',
                                                         value: { value: _descriptor_32.toValue(1n),
                                                                  alignment: _descriptor_32.alignment() } },
                                                       { tag: 'value',
                                                         value: { value: _descriptor_32.toValue(6n),
                                                                  alignment: _descriptor_32.alignment() } }] } },
                                       { addi: { immediate: parseInt(__compactRuntime.valueToBigInt(
                                                              { value: _descriptor_5.toValue(tmp_0),
                                                                alignment: _descriptor_5.alignment() }
                                                                .value
                                                            )) } },
                                       { ins: { cached: true, n: 2 } }]);
    if (invalidatePast_0) {
      const tmp_1 = _descriptor_1.fromValue(__compactRuntime.queryLedgerState(context,
                                                                              partialProofData,
                                                                              [
                                                                               { dup: { n: 0 } },
                                                                               { idx: { cached: false,
                                                                                        pushPath: false,
                                                                                        path: [
                                                                                               { tag: 'value',
                                                                                                 value: { value: _descriptor_32.toValue(1n),
                                                                                                          alignment: _descriptor_32.alignment() } },
                                                                                               { tag: 'value',
                                                                                                 value: { value: _descriptor_32.toValue(6n),
                                                                                                          alignment: _descriptor_32.alignment() } }] } },
                                                                               { popeq: { cached: true,
                                                                                          result: undefined } }]).value);
      __compactRuntime.queryLedgerState(context,
                                        partialProofData,
                                        [
                                         { idx: { cached: false,
                                                  pushPath: true,
                                                  path: [
                                                         { tag: 'value',
                                                           value: { value: _descriptor_32.toValue(1n),
                                                                    alignment: _descriptor_32.alignment() } }] } },
                                         { push: { storage: false,
                                                   value: __compactRuntime.StateValue.newCell({ value: _descriptor_32.toValue(7n),
                                                                                                alignment: _descriptor_32.alignment() }).encode() } },
                                         { push: { storage: true,
                                                   value: __compactRuntime.StateValue.newCell({ value: _descriptor_1.toValue(tmp_1),
                                                                                                alignment: _descriptor_1.alignment() }).encode() } },
                                         { ins: { cached: false, n: 1 } },
                                         { ins: { cached: true, n: 1 } }]);
    }
    return [];
  }
  async _rotateAttestorSet_0(context, partialProofData, invalidatePast_0) {
    await this._assertRegulator_0(context, partialProofData);
    __compactRuntime.queryLedgerState(context,
                                      partialProofData,
                                      [
                                       { idx: { cached: false,
                                                pushPath: true,
                                                path: [
                                                       { tag: 'value',
                                                         value: { value: _descriptor_32.toValue(1n),
                                                                  alignment: _descriptor_32.alignment() } }] } },
                                       { push: { storage: false,
                                                 value: __compactRuntime.StateValue.newCell({ value: _descriptor_32.toValue(10n),
                                                                                              alignment: _descriptor_32.alignment() }).encode() } },
                                       { push: { storage: true,
                                                 value: __compactRuntime.StateValue.newArray()
                                                          .arrayPush(__compactRuntime.StateValue.newBoundedMerkleTree(
                                                                       new __compactRuntime.StateBoundedMerkleTree(6)
                                                                     )).arrayPush(__compactRuntime.StateValue.newCell({ value: _descriptor_1.toValue(0n),
                                                                                                                        alignment: _descriptor_1.alignment() })).arrayPush(__compactRuntime.StateValue.newMap(
                                                                                                                                                                             new __compactRuntime.StateMap()
                                                                                                                                                                           ))
                                                          .encode() } },
                                       { idx: { cached: false,
                                                pushPath: true,
                                                path: [
                                                       { tag: 'value',
                                                         value: { value: _descriptor_32.toValue(2n),
                                                                  alignment: _descriptor_32.alignment() } }] } },
                                       { dup: { n: 2 } },
                                       { idx: { cached: false,
                                                pushPath: false,
                                                path: [
                                                       { tag: 'value',
                                                         value: { value: _descriptor_32.toValue(0n),
                                                                  alignment: _descriptor_32.alignment() } }] } },
                                       'root',
                                       { push: { storage: true,
                                                 value: __compactRuntime.StateValue.newNull().encode() } },
                                       { ins: { cached: true, n: 2 } },
                                       { ins: { cached: false, n: 1 } },
                                       { ins: { cached: true, n: 1 } }]);
    __compactRuntime.queryLedgerState(context,
                                      partialProofData,
                                      [
                                       { idx: { cached: false,
                                                pushPath: true,
                                                path: [
                                                       { tag: 'value',
                                                         value: { value: _descriptor_32.toValue(1n),
                                                                  alignment: _descriptor_32.alignment() } }] } },
                                       { push: { storage: false,
                                                 value: __compactRuntime.StateValue.newCell({ value: _descriptor_32.toValue(11n),
                                                                                              alignment: _descriptor_32.alignment() }).encode() } },
                                       { push: { storage: true,
                                                 value: __compactRuntime.StateValue.newCell({ value: _descriptor_1.toValue(0n),
                                                                                              alignment: _descriptor_1.alignment() }).encode() } },
                                       { ins: { cached: false, n: 1 } },
                                       { ins: { cached: true, n: 1 } }]);
    const tmp_0 = 1n;
    __compactRuntime.queryLedgerState(context,
                                      partialProofData,
                                      [
                                       { idx: { cached: false,
                                                pushPath: true,
                                                path: [
                                                       { tag: 'value',
                                                         value: { value: _descriptor_32.toValue(1n),
                                                                  alignment: _descriptor_32.alignment() } },
                                                       { tag: 'value',
                                                         value: { value: _descriptor_32.toValue(6n),
                                                                  alignment: _descriptor_32.alignment() } }] } },
                                       { addi: { immediate: parseInt(__compactRuntime.valueToBigInt(
                                                              { value: _descriptor_5.toValue(tmp_0),
                                                                alignment: _descriptor_5.alignment() }
                                                                .value
                                                            )) } },
                                       { ins: { cached: true, n: 2 } }]);
    if (invalidatePast_0) {
      const tmp_1 = _descriptor_1.fromValue(__compactRuntime.queryLedgerState(context,
                                                                              partialProofData,
                                                                              [
                                                                               { dup: { n: 0 } },
                                                                               { idx: { cached: false,
                                                                                        pushPath: false,
                                                                                        path: [
                                                                                               { tag: 'value',
                                                                                                 value: { value: _descriptor_32.toValue(1n),
                                                                                                          alignment: _descriptor_32.alignment() } },
                                                                                               { tag: 'value',
                                                                                                 value: { value: _descriptor_32.toValue(6n),
                                                                                                          alignment: _descriptor_32.alignment() } }] } },
                                                                               { popeq: { cached: true,
                                                                                          result: undefined } }]).value);
      __compactRuntime.queryLedgerState(context,
                                        partialProofData,
                                        [
                                         { idx: { cached: false,
                                                  pushPath: true,
                                                  path: [
                                                         { tag: 'value',
                                                           value: { value: _descriptor_32.toValue(1n),
                                                                    alignment: _descriptor_32.alignment() } }] } },
                                         { push: { storage: false,
                                                   value: __compactRuntime.StateValue.newCell({ value: _descriptor_32.toValue(7n),
                                                                                                alignment: _descriptor_32.alignment() }).encode() } },
                                         { push: { storage: true,
                                                   value: __compactRuntime.StateValue.newCell({ value: _descriptor_1.toValue(tmp_1),
                                                                                                alignment: _descriptor_1.alignment() }).encode() } },
                                         { ins: { cached: false, n: 1 } },
                                         { ins: { cached: true, n: 1 } }]);
    }
    return [];
  }
  async _proposeRegulator_0(context, partialProofData) {
    await this._assertRegulator_0(context, partialProofData);
    const tmp_0 = this._regulatorPublicKey_0(this._newRegulatorSecretKey_0(context,
                                                                           partialProofData));
    __compactRuntime.queryLedgerState(context,
                                      partialProofData,
                                      [
                                       { idx: { cached: false,
                                                pushPath: true,
                                                path: [
                                                       { tag: 'value',
                                                         value: { value: _descriptor_32.toValue(0n),
                                                                  alignment: _descriptor_32.alignment() } }] } },
                                       { push: { storage: false,
                                                 value: __compactRuntime.StateValue.newCell({ value: _descriptor_32.toValue(1n),
                                                                                              alignment: _descriptor_32.alignment() }).encode() } },
                                       { push: { storage: true,
                                                 value: __compactRuntime.StateValue.newCell({ value: _descriptor_0.toValue(tmp_0),
                                                                                              alignment: _descriptor_0.alignment() }).encode() } },
                                       { ins: { cached: false, n: 1 } },
                                       { ins: { cached: true, n: 1 } }]);
    __compactRuntime.queryLedgerState(context,
                                      partialProofData,
                                      [
                                       { idx: { cached: false,
                                                pushPath: true,
                                                path: [
                                                       { tag: 'value',
                                                         value: { value: _descriptor_32.toValue(0n),
                                                                  alignment: _descriptor_32.alignment() } }] } },
                                       { push: { storage: false,
                                                 value: __compactRuntime.StateValue.newCell({ value: _descriptor_32.toValue(2n),
                                                                                              alignment: _descriptor_32.alignment() }).encode() } },
                                       { push: { storage: true,
                                                 value: __compactRuntime.StateValue.newCell({ value: _descriptor_4.toValue(true),
                                                                                              alignment: _descriptor_4.alignment() }).encode() } },
                                       { ins: { cached: false, n: 1 } },
                                       { ins: { cached: true, n: 1 } }]);
    return [];
  }
  async _acceptRegulator_0(context, partialProofData) {
    __compactRuntime.assert(_descriptor_4.fromValue(__compactRuntime.queryLedgerState(context,
                                                                                      partialProofData,
                                                                                      [
                                                                                       { dup: { n: 0 } },
                                                                                       { idx: { cached: false,
                                                                                                pushPath: false,
                                                                                                path: [
                                                                                                       { tag: 'value',
                                                                                                         value: { value: _descriptor_32.toValue(0n),
                                                                                                                  alignment: _descriptor_32.alignment() } },
                                                                                                       { tag: 'value',
                                                                                                         value: { value: _descriptor_32.toValue(2n),
                                                                                                                  alignment: _descriptor_32.alignment() } }] } },
                                                                                       { popeq: { cached: false,
                                                                                                  result: undefined } }]).value),
                            'SourceSeal: no handover in progress');
    __compactRuntime.assert(this._equal_2(_descriptor_0.fromValue(__compactRuntime.queryLedgerState(context,
                                                                                                    partialProofData,
                                                                                                    [
                                                                                                     { dup: { n: 0 } },
                                                                                                     { idx: { cached: false,
                                                                                                              pushPath: false,
                                                                                                              path: [
                                                                                                                     { tag: 'value',
                                                                                                                       value: { value: _descriptor_32.toValue(0n),
                                                                                                                                alignment: _descriptor_32.alignment() } },
                                                                                                                     { tag: 'value',
                                                                                                                       value: { value: _descriptor_32.toValue(1n),
                                                                                                                                alignment: _descriptor_32.alignment() } }] } },
                                                                                                     { popeq: { cached: false,
                                                                                                                result: undefined } }]).value),
                                          this._regulatorPublicKey_0(this._regulatorSecretKey_0(context,
                                                                                                partialProofData))),
                            'SourceSeal: caller is not the proposed regulator');
    const tmp_0 = _descriptor_0.fromValue(__compactRuntime.queryLedgerState(context,
                                                                            partialProofData,
                                                                            [
                                                                             { dup: { n: 0 } },
                                                                             { idx: { cached: false,
                                                                                      pushPath: false,
                                                                                      path: [
                                                                                             { tag: 'value',
                                                                                               value: { value: _descriptor_32.toValue(0n),
                                                                                                        alignment: _descriptor_32.alignment() } },
                                                                                             { tag: 'value',
                                                                                               value: { value: _descriptor_32.toValue(1n),
                                                                                                        alignment: _descriptor_32.alignment() } }] } },
                                                                             { popeq: { cached: false,
                                                                                        result: undefined } }]).value);
    __compactRuntime.queryLedgerState(context,
                                      partialProofData,
                                      [
                                       { idx: { cached: false,
                                                pushPath: true,
                                                path: [
                                                       { tag: 'value',
                                                         value: { value: _descriptor_32.toValue(0n),
                                                                  alignment: _descriptor_32.alignment() } }] } },
                                       { push: { storage: false,
                                                 value: __compactRuntime.StateValue.newCell({ value: _descriptor_32.toValue(0n),
                                                                                              alignment: _descriptor_32.alignment() }).encode() } },
                                       { push: { storage: true,
                                                 value: __compactRuntime.StateValue.newCell({ value: _descriptor_0.toValue(tmp_0),
                                                                                              alignment: _descriptor_0.alignment() }).encode() } },
                                       { ins: { cached: false, n: 1 } },
                                       { ins: { cached: true, n: 1 } }]);
    __compactRuntime.queryLedgerState(context,
                                      partialProofData,
                                      [
                                       { idx: { cached: false,
                                                pushPath: true,
                                                path: [
                                                       { tag: 'value',
                                                         value: { value: _descriptor_32.toValue(0n),
                                                                  alignment: _descriptor_32.alignment() } }] } },
                                       { push: { storage: false,
                                                 value: __compactRuntime.StateValue.newCell({ value: _descriptor_32.toValue(2n),
                                                                                              alignment: _descriptor_32.alignment() }).encode() } },
                                       { push: { storage: true,
                                                 value: __compactRuntime.StateValue.newCell({ value: _descriptor_4.toValue(false),
                                                                                              alignment: _descriptor_4.alignment() }).encode() } },
                                       { ins: { cached: false, n: 1 } },
                                       { ins: { cached: true, n: 1 } }]);
    return [];
  }
  async _recallBatch_0(context, partialProofData, batchRef_0) {
    await this._assertRegulator_0(context, partialProofData);
    const lot_0 = this._lotHashOf_0(batchRef_0);
    __compactRuntime.assert(_descriptor_4.fromValue(__compactRuntime.queryLedgerState(context,
                                                                                      partialProofData,
                                                                                      [
                                                                                       { dup: { n: 0 } },
                                                                                       { idx: { cached: false,
                                                                                                pushPath: false,
                                                                                                path: [
                                                                                                       { tag: 'value',
                                                                                                         value: { value: _descriptor_32.toValue(1n),
                                                                                                                  alignment: _descriptor_32.alignment() } },
                                                                                                       { tag: 'value',
                                                                                                         value: { value: _descriptor_32.toValue(12n),
                                                                                                                  alignment: _descriptor_32.alignment() } }] } },
                                                                                       { push: { storage: false,
                                                                                                 value: __compactRuntime.StateValue.newCell({ value: _descriptor_0.toValue(lot_0),
                                                                                                                                              alignment: _descriptor_0.alignment() }).encode() } },
                                                                                       'member',
                                                                                       { popeq: { cached: true,
                                                                                                  result: undefined } }]).value),
                            'SourceSeal: unknown batch');
    const cert_0 = _descriptor_3.fromValue(__compactRuntime.queryLedgerState(context,
                                                                             partialProofData,
                                                                             [
                                                                              { dup: { n: 0 } },
                                                                              { idx: { cached: false,
                                                                                       pushPath: false,
                                                                                       path: [
                                                                                              { tag: 'value',
                                                                                                value: { value: _descriptor_32.toValue(1n),
                                                                                                         alignment: _descriptor_32.alignment() } },
                                                                                              { tag: 'value',
                                                                                                value: { value: _descriptor_32.toValue(12n),
                                                                                                         alignment: _descriptor_32.alignment() } }] } },
                                                                              { idx: { cached: false,
                                                                                       pushPath: false,
                                                                                       path: [
                                                                                              { tag: 'value',
                                                                                                value: { value: _descriptor_0.toValue(lot_0),
                                                                                                         alignment: _descriptor_0.alignment() } }] } },
                                                                              { popeq: { cached: false,
                                                                                         result: undefined } }]).value);
    const tmp_0 = { qaCommitment: cert_0.qaCommitment,
                    ownerTag: cert_0.ownerTag,
                    policyVersion: cert_0.policyVersion,
                    epoch: cert_0.epoch,
                    validUntil: cert_0.validUntil,
                    status: 1 };
    __compactRuntime.queryLedgerState(context,
                                      partialProofData,
                                      [
                                       { idx: { cached: false,
                                                pushPath: true,
                                                path: [
                                                       { tag: 'value',
                                                         value: { value: _descriptor_32.toValue(1n),
                                                                  alignment: _descriptor_32.alignment() } },
                                                       { tag: 'value',
                                                         value: { value: _descriptor_32.toValue(12n),
                                                                  alignment: _descriptor_32.alignment() } }] } },
                                       { push: { storage: false,
                                                 value: __compactRuntime.StateValue.newCell({ value: _descriptor_0.toValue(lot_0),
                                                                                              alignment: _descriptor_0.alignment() }).encode() } },
                                       { push: { storage: true,
                                                 value: __compactRuntime.StateValue.newCell({ value: _descriptor_3.toValue(tmp_0),
                                                                                              alignment: _descriptor_3.alignment() }).encode() } },
                                       { ins: { cached: false, n: 1 } },
                                       { ins: { cached: true, n: 2 } }]);
    return [];
  }
  async _certifyBatch_0(context, partialProofData, batchRef_0) {
    const lot_0 = this._lotHashOf_0(batchRef_0);
    __compactRuntime.assert(!_descriptor_4.fromValue(__compactRuntime.queryLedgerState(context,
                                                                                       partialProofData,
                                                                                       [
                                                                                        { dup: { n: 0 } },
                                                                                        { idx: { cached: false,
                                                                                                 pushPath: false,
                                                                                                 path: [
                                                                                                        { tag: 'value',
                                                                                                          value: { value: _descriptor_32.toValue(1n),
                                                                                                                   alignment: _descriptor_32.alignment() } },
                                                                                                        { tag: 'value',
                                                                                                          value: { value: _descriptor_32.toValue(12n),
                                                                                                                   alignment: _descriptor_32.alignment() } }] } },
                                                                                        { push: { storage: false,
                                                                                                  value: __compactRuntime.StateValue.newCell({ value: _descriptor_0.toValue(lot_0),
                                                                                                                                               alignment: _descriptor_0.alignment() }).encode() } },
                                                                                        'member',
                                                                                        { popeq: { cached: true,
                                                                                                   result: undefined } }]).value),
                            'SourceSeal: lot already certified');
    let t_0;
    __compactRuntime.assert((t_0 = _descriptor_1.fromValue(__compactRuntime.queryLedgerState(context,
                                                                                             partialProofData,
                                                                                             [
                                                                                              { dup: { n: 0 } },
                                                                                              { idx: { cached: false,
                                                                                                       pushPath: false,
                                                                                                       path: [
                                                                                                              { tag: 'value',
                                                                                                                value: { value: _descriptor_32.toValue(1n),
                                                                                                                         alignment: _descriptor_32.alignment() } },
                                                                                                              { tag: 'value',
                                                                                                                value: { value: _descriptor_32.toValue(9n),
                                                                                                                         alignment: _descriptor_32.alignment() } }] } },
                                                                                              { popeq: { cached: true,
                                                                                                         result: undefined } }]).value),
                             t_0
                             >=
                             _descriptor_5.fromValue(__compactRuntime.queryLedgerState(context,
                                                                                       partialProofData,
                                                                                       [
                                                                                        { dup: { n: 0 } },
                                                                                        { idx: { cached: false,
                                                                                                 pushPath: false,
                                                                                                 path: [
                                                                                                        { tag: 'value',
                                                                                                          value: { value: _descriptor_32.toValue(1n),
                                                                                                                   alignment: _descriptor_32.alignment() } },
                                                                                                        { tag: 'value',
                                                                                                          value: { value: _descriptor_32.toValue(4n),
                                                                                                                   alignment: _descriptor_32.alignment() } }] } },
                                                                                        { popeq: { cached: false,
                                                                                                   result: undefined } }]).value)),
                            'SourceSeal: approved supplier set is too small to hide anyone');
    const sk_0 = this._supplierSecretKey_0(context, partialProofData);
    const cm_0 = this._supplierCommitment_0(sk_0);
    const spath_0 = this._supplierMembershipPath_0(context,
                                                   partialProofData,
                                                   cm_0);
    __compactRuntime.assert(this._equal_3(spath_0.leaf, cm_0),
                            'SourceSeal: membership path does not match supplier');
    let tmp_0;
    __compactRuntime.assert((tmp_0 = this._merkleTreePathRoot_1(spath_0),
                             _descriptor_4.fromValue(__compactRuntime.queryLedgerState(context,
                                                                                       partialProofData,
                                                                                       [
                                                                                        { dup: { n: 0 } },
                                                                                        { idx: { cached: false,
                                                                                                 pushPath: false,
                                                                                                 path: [
                                                                                                        { tag: 'value',
                                                                                                          value: { value: _descriptor_32.toValue(1n),
                                                                                                                   alignment: _descriptor_32.alignment() } },
                                                                                                        { tag: 'value',
                                                                                                          value: { value: _descriptor_32.toValue(8n),
                                                                                                                   alignment: _descriptor_32.alignment() } }] } },
                                                                                        { idx: { cached: false,
                                                                                                 pushPath: false,
                                                                                                 path: [
                                                                                                        { tag: 'value',
                                                                                                          value: { value: _descriptor_32.toValue(2n),
                                                                                                                   alignment: _descriptor_32.alignment() } }] } },
                                                                                        { push: { storage: false,
                                                                                                  value: __compactRuntime.StateValue.newCell({ value: _descriptor_9.toValue(tmp_0),
                                                                                                                                               alignment: _descriptor_9.alignment() }).encode() } },
                                                                                        'member',
                                                                                        { popeq: { cached: true,
                                                                                                   result: undefined } }]).value)),
                            'SourceSeal: supplier is not approved');
    const report_0 = this._lotReport_0(context, partialProofData, lot_0);
    const validUntil_0 = this._lotValidUntil_0(context, partialProofData, lot_0);
    const apk_0 = this._lotAttestorKey_0(context, partialProofData, lot_0);
    const acm_0 = this._attestorCommitment_0(apk_0);
    const apath_0 = this._attestorMembershipPath_0(context,
                                                   partialProofData,
                                                   acm_0);
    __compactRuntime.assert(this._equal_4(apath_0.leaf, acm_0),
                            'SourceSeal: attestor path does not match key');
    let tmp_1;
    __compactRuntime.assert((tmp_1 = this._merkleTreePathRoot_0(apath_0),
                             _descriptor_4.fromValue(__compactRuntime.queryLedgerState(context,
                                                                                       partialProofData,
                                                                                       [
                                                                                        { dup: { n: 0 } },
                                                                                        { idx: { cached: false,
                                                                                                 pushPath: false,
                                                                                                 path: [
                                                                                                        { tag: 'value',
                                                                                                          value: { value: _descriptor_32.toValue(1n),
                                                                                                                   alignment: _descriptor_32.alignment() } },
                                                                                                        { tag: 'value',
                                                                                                          value: { value: _descriptor_32.toValue(10n),
                                                                                                                   alignment: _descriptor_32.alignment() } }] } },
                                                                                        { idx: { cached: false,
                                                                                                 pushPath: false,
                                                                                                 path: [
                                                                                                        { tag: 'value',
                                                                                                          value: { value: _descriptor_32.toValue(2n),
                                                                                                                   alignment: _descriptor_32.alignment() } }] } },
                                                                                        { push: { storage: false,
                                                                                                  value: __compactRuntime.StateValue.newCell({ value: _descriptor_9.toValue(tmp_1),
                                                                                                                                               alignment: _descriptor_9.alignment() }).encode() } },
                                                                                        'member',
                                                                                        { popeq: { cached: true,
                                                                                                   result: undefined } }]).value)),
                            'SourceSeal: attestor is not approved');
    const digest_0 = this._attestationDigest_0(lot_0,
                                               cm_0,
                                               validUntil_0,
                                               report_0);
    __compactRuntime.assert(this._secp256r1EcdsaVerify_0(digest_0,
                                                         this._lotAttestorSignature_0(context,
                                                                                      partialProofData,
                                                                                      lot_0),
                                                         apk_0),
                            'SourceSeal: attestor signature is invalid');
    __compactRuntime.assert(await this._blockTimeLt_0(context,
                                                      partialProofData,
                                                      validUntil_0),
                            'SourceSeal: attestation has expired');
    let t_1;
    __compactRuntime.assert((t_1 = this._excursionMinutes_0(report_0,
                                                            _descriptor_5.fromValue(__compactRuntime.queryLedgerState(context,
                                                                                                                      partialProofData,
                                                                                                                      [
                                                                                                                       { dup: { n: 0 } },
                                                                                                                       { idx: { cached: false,
                                                                                                                                pushPath: false,
                                                                                                                                path: [
                                                                                                                                       { tag: 'value',
                                                                                                                                         value: { value: _descriptor_32.toValue(1n),
                                                                                                                                                  alignment: _descriptor_32.alignment() } },
                                                                                                                                       { tag: 'value',
                                                                                                                                         value: { value: _descriptor_32.toValue(2n),
                                                                                                                                                  alignment: _descriptor_32.alignment() } }] } },
                                                                                                                       { popeq: { cached: false,
                                                                                                                                  result: undefined } }]).value),
                                                            _descriptor_5.fromValue(__compactRuntime.queryLedgerState(context,
                                                                                                                      partialProofData,
                                                                                                                      [
                                                                                                                       { dup: { n: 0 } },
                                                                                                                       { idx: { cached: false,
                                                                                                                                pushPath: false,
                                                                                                                                path: [
                                                                                                                                       { tag: 'value',
                                                                                                                                         value: { value: _descriptor_32.toValue(1n),
                                                                                                                                                  alignment: _descriptor_32.alignment() } },
                                                                                                                                       { tag: 'value',
                                                                                                                                         value: { value: _descriptor_32.toValue(3n),
                                                                                                                                                  alignment: _descriptor_32.alignment() } }] } },
                                                                                                                       { popeq: { cached: false,
                                                                                                                                  result: undefined } }]).value)),
                             t_1
                             <=
                             _descriptor_5.fromValue(__compactRuntime.queryLedgerState(context,
                                                                                       partialProofData,
                                                                                       [
                                                                                        { dup: { n: 0 } },
                                                                                        { idx: { cached: false,
                                                                                                 pushPath: false,
                                                                                                 path: [
                                                                                                        { tag: 'value',
                                                                                                          value: { value: _descriptor_32.toValue(1n),
                                                                                                                   alignment: _descriptor_32.alignment() } },
                                                                                                        { tag: 'value',
                                                                                                          value: { value: _descriptor_32.toValue(0n),
                                                                                                                   alignment: _descriptor_32.alignment() } }] } },
                                                                                        { popeq: { cached: false,
                                                                                                   result: undefined } }]).value)),
                            'SourceSeal: cold-chain excursion exceeds policy');
    let t_2;
    __compactRuntime.assert((t_2 = report_0.defectBps,
                             t_2
                             <=
                             _descriptor_5.fromValue(__compactRuntime.queryLedgerState(context,
                                                                                       partialProofData,
                                                                                       [
                                                                                        { dup: { n: 0 } },
                                                                                        { idx: { cached: false,
                                                                                                 pushPath: false,
                                                                                                 path: [
                                                                                                        { tag: 'value',
                                                                                                          value: { value: _descriptor_32.toValue(1n),
                                                                                                                   alignment: _descriptor_32.alignment() } },
                                                                                                        { tag: 'value',
                                                                                                          value: { value: _descriptor_32.toValue(1n),
                                                                                                                   alignment: _descriptor_32.alignment() } }] } },
                                                                                        { popeq: { cached: false,
                                                                                                   result: undefined } }]).value)),
                            'SourceSeal: defect rate exceeds policy');
    const tmp_2 = { qaCommitment:
                      this._qaCommitment_0(report_0,
                                           this._lotSalt_0(context,
                                                           partialProofData,
                                                           lot_0)),
                    ownerTag: this._ownerTag_0(sk_0, lot_0),
                    policyVersion:
                      _descriptor_1.fromValue(__compactRuntime.queryLedgerState(context,
                                                                                partialProofData,
                                                                                [
                                                                                 { dup: { n: 0 } },
                                                                                 { idx: { cached: false,
                                                                                          pushPath: false,
                                                                                          path: [
                                                                                                 { tag: 'value',
                                                                                                   value: { value: _descriptor_32.toValue(1n),
                                                                                                            alignment: _descriptor_32.alignment() } },
                                                                                                 { tag: 'value',
                                                                                                   value: { value: _descriptor_32.toValue(5n),
                                                                                                            alignment: _descriptor_32.alignment() } }] } },
                                                                                 { popeq: { cached: true,
                                                                                            result: undefined } }]).value),
                    epoch:
                      _descriptor_1.fromValue(__compactRuntime.queryLedgerState(context,
                                                                                partialProofData,
                                                                                [
                                                                                 { dup: { n: 0 } },
                                                                                 { idx: { cached: false,
                                                                                          pushPath: false,
                                                                                          path: [
                                                                                                 { tag: 'value',
                                                                                                   value: { value: _descriptor_32.toValue(1n),
                                                                                                            alignment: _descriptor_32.alignment() } },
                                                                                                 { tag: 'value',
                                                                                                   value: { value: _descriptor_32.toValue(6n),
                                                                                                            alignment: _descriptor_32.alignment() } }] } },
                                                                                 { popeq: { cached: true,
                                                                                            result: undefined } }]).value),
                    validUntil: validUntil_0,
                    status: 0 };
    __compactRuntime.queryLedgerState(context,
                                      partialProofData,
                                      [
                                       { idx: { cached: false,
                                                pushPath: true,
                                                path: [
                                                       { tag: 'value',
                                                         value: { value: _descriptor_32.toValue(1n),
                                                                  alignment: _descriptor_32.alignment() } },
                                                       { tag: 'value',
                                                         value: { value: _descriptor_32.toValue(12n),
                                                                  alignment: _descriptor_32.alignment() } }] } },
                                       { push: { storage: false,
                                                 value: __compactRuntime.StateValue.newCell({ value: _descriptor_0.toValue(lot_0),
                                                                                              alignment: _descriptor_0.alignment() }).encode() } },
                                       { push: { storage: true,
                                                 value: __compactRuntime.StateValue.newCell({ value: _descriptor_3.toValue(tmp_2),
                                                                                              alignment: _descriptor_3.alignment() }).encode() } },
                                       { ins: { cached: false, n: 1 } },
                                       { ins: { cached: true, n: 2 } }]);
    const tmp_3 = 1n;
    __compactRuntime.queryLedgerState(context,
                                      partialProofData,
                                      [
                                       { idx: { cached: false,
                                                pushPath: true,
                                                path: [
                                                       { tag: 'value',
                                                         value: { value: _descriptor_32.toValue(1n),
                                                                  alignment: _descriptor_32.alignment() } },
                                                       { tag: 'value',
                                                         value: { value: _descriptor_32.toValue(13n),
                                                                  alignment: _descriptor_32.alignment() } }] } },
                                       { addi: { immediate: parseInt(__compactRuntime.valueToBigInt(
                                                              { value: _descriptor_5.toValue(tmp_3),
                                                                alignment: _descriptor_5.alignment() }
                                                                .value
                                                            )) } },
                                       { ins: { cached: true, n: 2 } }]);
    return [];
  }
  async _discloseBatchReport_0(context, partialProofData, batchRef_0) {
    const lot_0 = this._lotHashOf_0(batchRef_0);
    __compactRuntime.assert(_descriptor_4.fromValue(__compactRuntime.queryLedgerState(context,
                                                                                      partialProofData,
                                                                                      [
                                                                                       { dup: { n: 0 } },
                                                                                       { idx: { cached: false,
                                                                                                pushPath: false,
                                                                                                path: [
                                                                                                       { tag: 'value',
                                                                                                         value: { value: _descriptor_32.toValue(1n),
                                                                                                                  alignment: _descriptor_32.alignment() } },
                                                                                                       { tag: 'value',
                                                                                                         value: { value: _descriptor_32.toValue(12n),
                                                                                                                  alignment: _descriptor_32.alignment() } }] } },
                                                                                       { push: { storage: false,
                                                                                                 value: __compactRuntime.StateValue.newCell({ value: _descriptor_0.toValue(lot_0),
                                                                                                                                              alignment: _descriptor_0.alignment() }).encode() } },
                                                                                       'member',
                                                                                       { popeq: { cached: true,
                                                                                                  result: undefined } }]).value),
                            'SourceSeal: unknown batch');
    const cert_0 = _descriptor_3.fromValue(__compactRuntime.queryLedgerState(context,
                                                                             partialProofData,
                                                                             [
                                                                              { dup: { n: 0 } },
                                                                              { idx: { cached: false,
                                                                                       pushPath: false,
                                                                                       path: [
                                                                                              { tag: 'value',
                                                                                                value: { value: _descriptor_32.toValue(1n),
                                                                                                         alignment: _descriptor_32.alignment() } },
                                                                                              { tag: 'value',
                                                                                                value: { value: _descriptor_32.toValue(12n),
                                                                                                         alignment: _descriptor_32.alignment() } }] } },
                                                                              { idx: { cached: false,
                                                                                       pushPath: false,
                                                                                       path: [
                                                                                              { tag: 'value',
                                                                                                value: { value: _descriptor_0.toValue(lot_0),
                                                                                                         alignment: _descriptor_0.alignment() } }] } },
                                                                              { popeq: { cached: false,
                                                                                         result: undefined } }]).value);
    const sk_0 = this._supplierSecretKey_0(context, partialProofData);
    __compactRuntime.assert(this._equal_5(cert_0.ownerTag,
                                          this._ownerTag_0(sk_0, lot_0)),
                            'SourceSeal: caller did not certify this batch');
    const report_0 = this._lotReport_0(context, partialProofData, lot_0);
    __compactRuntime.assert(this._equal_6(cert_0.qaCommitment,
                                          this._qaCommitment_0(report_0,
                                                               this._lotSalt_0(context,
                                                                               partialProofData,
                                                                               lot_0))),
                            'SourceSeal: report does not match commitment');
    __compactRuntime.queryLedgerState(context,
                                      partialProofData,
                                      [
                                       { idx: { cached: false,
                                                pushPath: true,
                                                path: [
                                                       { tag: 'value',
                                                         value: { value: _descriptor_32.toValue(1n),
                                                                  alignment: _descriptor_32.alignment() } },
                                                       { tag: 'value',
                                                         value: { value: _descriptor_32.toValue(14n),
                                                                  alignment: _descriptor_32.alignment() } }] } },
                                       { push: { storage: false,
                                                 value: __compactRuntime.StateValue.newCell({ value: _descriptor_0.toValue(lot_0),
                                                                                              alignment: _descriptor_0.alignment() }).encode() } },
                                       { push: { storage: true,
                                                 value: __compactRuntime.StateValue.newCell({ value: _descriptor_7.toValue(report_0),
                                                                                              alignment: _descriptor_7.alignment() }).encode() } },
                                       { ins: { cached: false, n: 1 } },
                                       { ins: { cached: true, n: 2 } }]);
    return [];
  }
  async _isCertified_0(context, partialProofData, batchRef_0) {
    const lot_0 = this._lotHashOf_0(batchRef_0);
    if (!_descriptor_4.fromValue(__compactRuntime.queryLedgerState(context,
                                                                   partialProofData,
                                                                   [
                                                                    { dup: { n: 0 } },
                                                                    { idx: { cached: false,
                                                                             pushPath: false,
                                                                             path: [
                                                                                    { tag: 'value',
                                                                                      value: { value: _descriptor_32.toValue(1n),
                                                                                               alignment: _descriptor_32.alignment() } },
                                                                                    { tag: 'value',
                                                                                      value: { value: _descriptor_32.toValue(12n),
                                                                                               alignment: _descriptor_32.alignment() } }] } },
                                                                    { push: { storage: false,
                                                                              value: __compactRuntime.StateValue.newCell({ value: _descriptor_0.toValue(lot_0),
                                                                                                                           alignment: _descriptor_0.alignment() }).encode() } },
                                                                    'member',
                                                                    { popeq: { cached: true,
                                                                               result: undefined } }]).value))
    {
      return false;
    } else {
      const cert_0 = _descriptor_3.fromValue(__compactRuntime.queryLedgerState(context,
                                                                               partialProofData,
                                                                               [
                                                                                { dup: { n: 0 } },
                                                                                { idx: { cached: false,
                                                                                         pushPath: false,
                                                                                         path: [
                                                                                                { tag: 'value',
                                                                                                  value: { value: _descriptor_32.toValue(1n),
                                                                                                           alignment: _descriptor_32.alignment() } },
                                                                                                { tag: 'value',
                                                                                                  value: { value: _descriptor_32.toValue(12n),
                                                                                                           alignment: _descriptor_32.alignment() } }] } },
                                                                                { idx: { cached: false,
                                                                                         pushPath: false,
                                                                                         path: [
                                                                                                { tag: 'value',
                                                                                                  value: { value: _descriptor_0.toValue(lot_0),
                                                                                                           alignment: _descriptor_0.alignment() } }] } },
                                                                                { popeq: { cached: false,
                                                                                           result: undefined } }]).value);
      if (cert_0.status !== 0) {
        return false;
      } else {
        let t_0;
        if (t_0 = cert_0.epoch,
            t_0
            <
            _descriptor_1.fromValue(__compactRuntime.queryLedgerState(context,
                                                                      partialProofData,
                                                                      [
                                                                       { dup: { n: 0 } },
                                                                       { idx: { cached: false,
                                                                                pushPath: false,
                                                                                path: [
                                                                                       { tag: 'value',
                                                                                         value: { value: _descriptor_32.toValue(1n),
                                                                                                  alignment: _descriptor_32.alignment() } },
                                                                                       { tag: 'value',
                                                                                         value: { value: _descriptor_32.toValue(7n),
                                                                                                  alignment: _descriptor_32.alignment() } }] } },
                                                                       { popeq: { cached: false,
                                                                                  result: undefined } }]).value))
        {
          return false;
        } else {
          return await this._blockTimeLt_0(context,
                                           partialProofData,
                                           cert_0.validUntil);
        }
      }
    }
  }
  _folder_0(f, x, a0) {
    for (let i = 0; i < 6; i++) { x = f(x, a0[i]); }
    return x;
  }
  _folder_1(f, x, a0) {
    for (let i = 0; i < 10; i++) { x = f(x, a0[i]); }
    return x;
  }
  _equal_0(x0, y0) {
    if (x0.identity) { return y0.identity; }
    if (y0.identity || x0.x != y0.x || x0.y != y0.y) {
      return false;
    }
    return true;
  }
  _equal_1(x0, y0) {
    if (!x0.every((x, i) => y0[i] === x)) { return false; }
    return true;
  }
  _equal_2(x0, y0) {
    if (!x0.every((x, i) => y0[i] === x)) { return false; }
    return true;
  }
  _equal_3(x0, y0) {
    if (!x0.every((x, i) => y0[i] === x)) { return false; }
    return true;
  }
  _equal_4(x0, y0) {
    if (!x0.every((x, i) => y0[i] === x)) { return false; }
    return true;
  }
  _equal_5(x0, y0) {
    if (!x0.every((x, i) => y0[i] === x)) { return false; }
    return true;
  }
  _equal_6(x0, y0) {
    if (!x0.every((x, i) => y0[i] === x)) { return false; }
    return true;
  }
}
export function ledger(stateOrChargedState) {
  const state = stateOrChargedState instanceof __compactRuntime.StateValue ? stateOrChargedState : stateOrChargedState.state;
  const chargedState = stateOrChargedState instanceof __compactRuntime.StateValue ? new __compactRuntime.ChargedState(stateOrChargedState) : stateOrChargedState;
  const context = {
    callContext: { currentQueryContext: new __compactRuntime.QueryContext(chargedState, __compactRuntime.dummyContractAddress()), currentGasCost: __compactRuntime.emptyRunningCost() },
    costModel: __compactRuntime.CostModel.initialCostModel()
  };
  const partialProofData = {
    input: { value: [], alignment: [] },
    output: undefined,
    publicTranscript: [],
    privateTranscriptOutputs: []
  };
  return {
    get regulator() {
      return _descriptor_0.fromValue(__compactRuntime.queryLedgerState(context,
                                                                       partialProofData,
                                                                       [
                                                                        { dup: { n: 0 } },
                                                                        { idx: { cached: false,
                                                                                 pushPath: false,
                                                                                 path: [
                                                                                        { tag: 'value',
                                                                                          value: { value: _descriptor_32.toValue(0n),
                                                                                                   alignment: _descriptor_32.alignment() } },
                                                                                        { tag: 'value',
                                                                                          value: { value: _descriptor_32.toValue(0n),
                                                                                                   alignment: _descriptor_32.alignment() } }] } },
                                                                        { popeq: { cached: false,
                                                                                   result: undefined } }]).value);
    },
    get pendingRegulator() {
      return _descriptor_0.fromValue(__compactRuntime.queryLedgerState(context,
                                                                       partialProofData,
                                                                       [
                                                                        { dup: { n: 0 } },
                                                                        { idx: { cached: false,
                                                                                 pushPath: false,
                                                                                 path: [
                                                                                        { tag: 'value',
                                                                                          value: { value: _descriptor_32.toValue(0n),
                                                                                                   alignment: _descriptor_32.alignment() } },
                                                                                        { tag: 'value',
                                                                                          value: { value: _descriptor_32.toValue(1n),
                                                                                                   alignment: _descriptor_32.alignment() } }] } },
                                                                        { popeq: { cached: false,
                                                                                   result: undefined } }]).value);
    },
    get handoverOpen() {
      return _descriptor_4.fromValue(__compactRuntime.queryLedgerState(context,
                                                                       partialProofData,
                                                                       [
                                                                        { dup: { n: 0 } },
                                                                        { idx: { cached: false,
                                                                                 pushPath: false,
                                                                                 path: [
                                                                                        { tag: 'value',
                                                                                          value: { value: _descriptor_32.toValue(0n),
                                                                                                   alignment: _descriptor_32.alignment() } },
                                                                                        { tag: 'value',
                                                                                          value: { value: _descriptor_32.toValue(2n),
                                                                                                   alignment: _descriptor_32.alignment() } }] } },
                                                                        { popeq: { cached: false,
                                                                                   result: undefined } }]).value);
    },
    get maxExcursionMinutes() {
      return _descriptor_5.fromValue(__compactRuntime.queryLedgerState(context,
                                                                       partialProofData,
                                                                       [
                                                                        { dup: { n: 0 } },
                                                                        { idx: { cached: false,
                                                                                 pushPath: false,
                                                                                 path: [
                                                                                        { tag: 'value',
                                                                                          value: { value: _descriptor_32.toValue(1n),
                                                                                                   alignment: _descriptor_32.alignment() } },
                                                                                        { tag: 'value',
                                                                                          value: { value: _descriptor_32.toValue(0n),
                                                                                                   alignment: _descriptor_32.alignment() } }] } },
                                                                        { popeq: { cached: false,
                                                                                   result: undefined } }]).value);
    },
    get maxDefectBps() {
      return _descriptor_5.fromValue(__compactRuntime.queryLedgerState(context,
                                                                       partialProofData,
                                                                       [
                                                                        { dup: { n: 0 } },
                                                                        { idx: { cached: false,
                                                                                 pushPath: false,
                                                                                 path: [
                                                                                        { tag: 'value',
                                                                                          value: { value: _descriptor_32.toValue(1n),
                                                                                                   alignment: _descriptor_32.alignment() } },
                                                                                        { tag: 'value',
                                                                                          value: { value: _descriptor_32.toValue(1n),
                                                                                                   alignment: _descriptor_32.alignment() } }] } },
                                                                        { popeq: { cached: false,
                                                                                   result: undefined } }]).value);
    },
    get minTempDeci() {
      return _descriptor_5.fromValue(__compactRuntime.queryLedgerState(context,
                                                                       partialProofData,
                                                                       [
                                                                        { dup: { n: 0 } },
                                                                        { idx: { cached: false,
                                                                                 pushPath: false,
                                                                                 path: [
                                                                                        { tag: 'value',
                                                                                          value: { value: _descriptor_32.toValue(1n),
                                                                                                   alignment: _descriptor_32.alignment() } },
                                                                                        { tag: 'value',
                                                                                          value: { value: _descriptor_32.toValue(2n),
                                                                                                   alignment: _descriptor_32.alignment() } }] } },
                                                                        { popeq: { cached: false,
                                                                                   result: undefined } }]).value);
    },
    get maxTempDeci() {
      return _descriptor_5.fromValue(__compactRuntime.queryLedgerState(context,
                                                                       partialProofData,
                                                                       [
                                                                        { dup: { n: 0 } },
                                                                        { idx: { cached: false,
                                                                                 pushPath: false,
                                                                                 path: [
                                                                                        { tag: 'value',
                                                                                          value: { value: _descriptor_32.toValue(1n),
                                                                                                   alignment: _descriptor_32.alignment() } },
                                                                                        { tag: 'value',
                                                                                          value: { value: _descriptor_32.toValue(3n),
                                                                                                   alignment: _descriptor_32.alignment() } }] } },
                                                                        { popeq: { cached: false,
                                                                                   result: undefined } }]).value);
    },
    get minSuppliers() {
      return _descriptor_5.fromValue(__compactRuntime.queryLedgerState(context,
                                                                       partialProofData,
                                                                       [
                                                                        { dup: { n: 0 } },
                                                                        { idx: { cached: false,
                                                                                 pushPath: false,
                                                                                 path: [
                                                                                        { tag: 'value',
                                                                                          value: { value: _descriptor_32.toValue(1n),
                                                                                                   alignment: _descriptor_32.alignment() } },
                                                                                        { tag: 'value',
                                                                                          value: { value: _descriptor_32.toValue(4n),
                                                                                                   alignment: _descriptor_32.alignment() } }] } },
                                                                        { popeq: { cached: false,
                                                                                   result: undefined } }]).value);
    },
    get policyVersion() {
      return _descriptor_1.fromValue(__compactRuntime.queryLedgerState(context,
                                                                       partialProofData,
                                                                       [
                                                                        { dup: { n: 0 } },
                                                                        { idx: { cached: false,
                                                                                 pushPath: false,
                                                                                 path: [
                                                                                        { tag: 'value',
                                                                                          value: { value: _descriptor_32.toValue(1n),
                                                                                                   alignment: _descriptor_32.alignment() } },
                                                                                        { tag: 'value',
                                                                                          value: { value: _descriptor_32.toValue(5n),
                                                                                                   alignment: _descriptor_32.alignment() } }] } },
                                                                        { popeq: { cached: true,
                                                                                   result: undefined } }]).value);
    },
    get epoch() {
      return _descriptor_1.fromValue(__compactRuntime.queryLedgerState(context,
                                                                       partialProofData,
                                                                       [
                                                                        { dup: { n: 0 } },
                                                                        { idx: { cached: false,
                                                                                 pushPath: false,
                                                                                 path: [
                                                                                        { tag: 'value',
                                                                                          value: { value: _descriptor_32.toValue(1n),
                                                                                                   alignment: _descriptor_32.alignment() } },
                                                                                        { tag: 'value',
                                                                                          value: { value: _descriptor_32.toValue(6n),
                                                                                                   alignment: _descriptor_32.alignment() } }] } },
                                                                        { popeq: { cached: true,
                                                                                   result: undefined } }]).value);
    },
    get minAcceptedEpoch() {
      return _descriptor_1.fromValue(__compactRuntime.queryLedgerState(context,
                                                                       partialProofData,
                                                                       [
                                                                        { dup: { n: 0 } },
                                                                        { idx: { cached: false,
                                                                                 pushPath: false,
                                                                                 path: [
                                                                                        { tag: 'value',
                                                                                          value: { value: _descriptor_32.toValue(1n),
                                                                                                   alignment: _descriptor_32.alignment() } },
                                                                                        { tag: 'value',
                                                                                          value: { value: _descriptor_32.toValue(7n),
                                                                                                   alignment: _descriptor_32.alignment() } }] } },
                                                                        { popeq: { cached: false,
                                                                                   result: undefined } }]).value);
    },
    approvedSuppliers: {
      isFull(...args_0) {
        if (args_0.length !== 0) {
          throw new __compactRuntime.CompactError(`isFull: expected 0 arguments, received ${args_0.length}`);
        }
        return _descriptor_4.fromValue(__compactRuntime.queryLedgerState(context,
                                                                         partialProofData,
                                                                         [
                                                                          { dup: { n: 0 } },
                                                                          { idx: { cached: false,
                                                                                   pushPath: false,
                                                                                   path: [
                                                                                          { tag: 'value',
                                                                                            value: { value: _descriptor_32.toValue(1n),
                                                                                                     alignment: _descriptor_32.alignment() } },
                                                                                          { tag: 'value',
                                                                                            value: { value: _descriptor_32.toValue(8n),
                                                                                                     alignment: _descriptor_32.alignment() } }] } },
                                                                          { idx: { cached: false,
                                                                                   pushPath: false,
                                                                                   path: [
                                                                                          { tag: 'value',
                                                                                            value: { value: _descriptor_32.toValue(1n),
                                                                                                     alignment: _descriptor_32.alignment() } }] } },
                                                                          { push: { storage: false,
                                                                                    value: __compactRuntime.StateValue.newCell({ value: _descriptor_1.toValue(1024n),
                                                                                                                                 alignment: _descriptor_1.alignment() }).encode() } },
                                                                          'lt',
                                                                          'neg',
                                                                          { popeq: { cached: true,
                                                                                     result: undefined } }]).value);
      },
      checkRoot(...args_0) {
        if (args_0.length !== 1) {
          throw new __compactRuntime.CompactError(`checkRoot: expected 1 argument, received ${args_0.length}`);
        }
        const rt_0 = args_0[0];
        if (!(typeof(rt_0) === 'object' && typeof(rt_0.field) === 'bigint' && rt_0.field >= 0 && rt_0.field <= __compactRuntime.MAX_FIELD)) {
          __compactRuntime.typeError('checkRoot',
                                     'argument 1',
                                     'sourceseal.compact line 80 char 1',
                                     'struct MerkleTreeDigest<field: Field>',
                                     rt_0)
        }
        return _descriptor_4.fromValue(__compactRuntime.queryLedgerState(context,
                                                                         partialProofData,
                                                                         [
                                                                          { dup: { n: 0 } },
                                                                          { idx: { cached: false,
                                                                                   pushPath: false,
                                                                                   path: [
                                                                                          { tag: 'value',
                                                                                            value: { value: _descriptor_32.toValue(1n),
                                                                                                     alignment: _descriptor_32.alignment() } },
                                                                                          { tag: 'value',
                                                                                            value: { value: _descriptor_32.toValue(8n),
                                                                                                     alignment: _descriptor_32.alignment() } }] } },
                                                                          { idx: { cached: false,
                                                                                   pushPath: false,
                                                                                   path: [
                                                                                          { tag: 'value',
                                                                                            value: { value: _descriptor_32.toValue(2n),
                                                                                                     alignment: _descriptor_32.alignment() } }] } },
                                                                          { push: { storage: false,
                                                                                    value: __compactRuntime.StateValue.newCell({ value: _descriptor_9.toValue(rt_0),
                                                                                                                                 alignment: _descriptor_9.alignment() }).encode() } },
                                                                          'member',
                                                                          { popeq: { cached: true,
                                                                                     result: undefined } }]).value);
      },
      root(...args_0) {
        if (args_0.length !== 0) {
          throw new __compactRuntime.CompactError(`root: expected 0 arguments, received ${args_0.length}`);
        }
        const self_0 = state.asArray()[1].asArray()[8];
        return ((result) => result             ? __compactRuntime.CompactTypeMerkleTreeDigest.fromValue(result)             : undefined)(self_0.asArray()[0].asBoundedMerkleTree().rehash().root()?.value);
      },
      firstFree(...args_0) {
        if (args_0.length !== 0) {
          throw new __compactRuntime.CompactError(`first_free: expected 0 arguments, received ${args_0.length}`);
        }
        const self_0 = state.asArray()[1].asArray()[8];
        return __compactRuntime.CompactTypeField.fromValue(self_0.asArray()[1].asCell().value);
      },
      pathForLeaf(...args_0) {
        if (args_0.length !== 2) {
          throw new __compactRuntime.CompactError(`path_for_leaf: expected 2 arguments, received ${args_0.length}`);
        }
        const index_0 = args_0[0];
        const leaf_0 = args_0[1];
        if (!(typeof(index_0) === 'bigint' && index_0 >= 0 && index_0 <= __compactRuntime.MAX_FIELD)) {
          __compactRuntime.typeError('path_for_leaf',
                                     'argument 1',
                                     'sourceseal.compact line 80 char 1',
                                     'Field',
                                     index_0)
        }
        if (!(leaf_0.buffer instanceof ArrayBuffer && leaf_0.BYTES_PER_ELEMENT === 1 && leaf_0.length === 32)) {
          __compactRuntime.typeError('path_for_leaf',
                                     'argument 2',
                                     'sourceseal.compact line 80 char 1',
                                     'Bytes<32>',
                                     leaf_0)
        }
        const self_0 = state.asArray()[1].asArray()[8];
        return ((result) => result             ? new __compactRuntime.CompactTypeMerkleTreePath(10, _descriptor_0).fromValue(result)             : undefined)(  self_0.asArray()[0].asBoundedMerkleTree().rehash().pathForLeaf(    index_0,    {      value: _descriptor_0.toValue(leaf_0),      alignment: _descriptor_0.alignment()    }  )?.value);
      },
      findPathForLeaf(...args_0) {
        if (args_0.length !== 1) {
          throw new __compactRuntime.CompactError(`find_path_for_leaf: expected 1 argument, received ${args_0.length}`);
        }
        const leaf_0 = args_0[0];
        if (!(leaf_0.buffer instanceof ArrayBuffer && leaf_0.BYTES_PER_ELEMENT === 1 && leaf_0.length === 32)) {
          __compactRuntime.typeError('find_path_for_leaf',
                                     'argument 1',
                                     'sourceseal.compact line 80 char 1',
                                     'Bytes<32>',
                                     leaf_0)
        }
        const self_0 = state.asArray()[1].asArray()[8];
        return ((result) => result             ? new __compactRuntime.CompactTypeMerkleTreePath(10, _descriptor_0).fromValue(result)             : undefined)(  self_0.asArray()[0].asBoundedMerkleTree().rehash().findPathForLeaf(    {      value: _descriptor_0.toValue(leaf_0),      alignment: _descriptor_0.alignment()    }  )?.value);
      },
      history(...args_0) {
        if (args_0.length !== 0) {
          throw new __compactRuntime.CompactError(`history: expected 0 arguments, received ${args_0.length}`);
        }
        const self_0 = state.asArray()[1].asArray()[8];
        return self_0.asArray()[2].asMap().keys().map(  (elem) => __compactRuntime.CompactTypeMerkleTreeDigest.fromValue(elem.value))[Symbol.iterator]();
      }
    },
    get supplierCount() {
      return _descriptor_1.fromValue(__compactRuntime.queryLedgerState(context,
                                                                       partialProofData,
                                                                       [
                                                                        { dup: { n: 0 } },
                                                                        { idx: { cached: false,
                                                                                 pushPath: false,
                                                                                 path: [
                                                                                        { tag: 'value',
                                                                                          value: { value: _descriptor_32.toValue(1n),
                                                                                                   alignment: _descriptor_32.alignment() } },
                                                                                        { tag: 'value',
                                                                                          value: { value: _descriptor_32.toValue(9n),
                                                                                                   alignment: _descriptor_32.alignment() } }] } },
                                                                        { popeq: { cached: true,
                                                                                   result: undefined } }]).value);
    },
    approvedAttestors: {
      isFull(...args_0) {
        if (args_0.length !== 0) {
          throw new __compactRuntime.CompactError(`isFull: expected 0 arguments, received ${args_0.length}`);
        }
        return _descriptor_4.fromValue(__compactRuntime.queryLedgerState(context,
                                                                         partialProofData,
                                                                         [
                                                                          { dup: { n: 0 } },
                                                                          { idx: { cached: false,
                                                                                   pushPath: false,
                                                                                   path: [
                                                                                          { tag: 'value',
                                                                                            value: { value: _descriptor_32.toValue(1n),
                                                                                                     alignment: _descriptor_32.alignment() } },
                                                                                          { tag: 'value',
                                                                                            value: { value: _descriptor_32.toValue(10n),
                                                                                                     alignment: _descriptor_32.alignment() } }] } },
                                                                          { idx: { cached: false,
                                                                                   pushPath: false,
                                                                                   path: [
                                                                                          { tag: 'value',
                                                                                            value: { value: _descriptor_32.toValue(1n),
                                                                                                     alignment: _descriptor_32.alignment() } }] } },
                                                                          { push: { storage: false,
                                                                                    value: __compactRuntime.StateValue.newCell({ value: _descriptor_1.toValue(64n),
                                                                                                                                 alignment: _descriptor_1.alignment() }).encode() } },
                                                                          'lt',
                                                                          'neg',
                                                                          { popeq: { cached: true,
                                                                                     result: undefined } }]).value);
      },
      checkRoot(...args_0) {
        if (args_0.length !== 1) {
          throw new __compactRuntime.CompactError(`checkRoot: expected 1 argument, received ${args_0.length}`);
        }
        const rt_0 = args_0[0];
        if (!(typeof(rt_0) === 'object' && typeof(rt_0.field) === 'bigint' && rt_0.field >= 0 && rt_0.field <= __compactRuntime.MAX_FIELD)) {
          __compactRuntime.typeError('checkRoot',
                                     'argument 1',
                                     'sourceseal.compact line 82 char 1',
                                     'struct MerkleTreeDigest<field: Field>',
                                     rt_0)
        }
        return _descriptor_4.fromValue(__compactRuntime.queryLedgerState(context,
                                                                         partialProofData,
                                                                         [
                                                                          { dup: { n: 0 } },
                                                                          { idx: { cached: false,
                                                                                   pushPath: false,
                                                                                   path: [
                                                                                          { tag: 'value',
                                                                                            value: { value: _descriptor_32.toValue(1n),
                                                                                                     alignment: _descriptor_32.alignment() } },
                                                                                          { tag: 'value',
                                                                                            value: { value: _descriptor_32.toValue(10n),
                                                                                                     alignment: _descriptor_32.alignment() } }] } },
                                                                          { idx: { cached: false,
                                                                                   pushPath: false,
                                                                                   path: [
                                                                                          { tag: 'value',
                                                                                            value: { value: _descriptor_32.toValue(2n),
                                                                                                     alignment: _descriptor_32.alignment() } }] } },
                                                                          { push: { storage: false,
                                                                                    value: __compactRuntime.StateValue.newCell({ value: _descriptor_9.toValue(rt_0),
                                                                                                                                 alignment: _descriptor_9.alignment() }).encode() } },
                                                                          'member',
                                                                          { popeq: { cached: true,
                                                                                     result: undefined } }]).value);
      },
      root(...args_0) {
        if (args_0.length !== 0) {
          throw new __compactRuntime.CompactError(`root: expected 0 arguments, received ${args_0.length}`);
        }
        const self_0 = state.asArray()[1].asArray()[10];
        return ((result) => result             ? __compactRuntime.CompactTypeMerkleTreeDigest.fromValue(result)             : undefined)(self_0.asArray()[0].asBoundedMerkleTree().rehash().root()?.value);
      },
      firstFree(...args_0) {
        if (args_0.length !== 0) {
          throw new __compactRuntime.CompactError(`first_free: expected 0 arguments, received ${args_0.length}`);
        }
        const self_0 = state.asArray()[1].asArray()[10];
        return __compactRuntime.CompactTypeField.fromValue(self_0.asArray()[1].asCell().value);
      },
      pathForLeaf(...args_0) {
        if (args_0.length !== 2) {
          throw new __compactRuntime.CompactError(`path_for_leaf: expected 2 arguments, received ${args_0.length}`);
        }
        const index_0 = args_0[0];
        const leaf_0 = args_0[1];
        if (!(typeof(index_0) === 'bigint' && index_0 >= 0 && index_0 <= __compactRuntime.MAX_FIELD)) {
          __compactRuntime.typeError('path_for_leaf',
                                     'argument 1',
                                     'sourceseal.compact line 82 char 1',
                                     'Field',
                                     index_0)
        }
        if (!(leaf_0.buffer instanceof ArrayBuffer && leaf_0.BYTES_PER_ELEMENT === 1 && leaf_0.length === 32)) {
          __compactRuntime.typeError('path_for_leaf',
                                     'argument 2',
                                     'sourceseal.compact line 82 char 1',
                                     'Bytes<32>',
                                     leaf_0)
        }
        const self_0 = state.asArray()[1].asArray()[10];
        return ((result) => result             ? new __compactRuntime.CompactTypeMerkleTreePath(6, _descriptor_0).fromValue(result)             : undefined)(  self_0.asArray()[0].asBoundedMerkleTree().rehash().pathForLeaf(    index_0,    {      value: _descriptor_0.toValue(leaf_0),      alignment: _descriptor_0.alignment()    }  )?.value);
      },
      findPathForLeaf(...args_0) {
        if (args_0.length !== 1) {
          throw new __compactRuntime.CompactError(`find_path_for_leaf: expected 1 argument, received ${args_0.length}`);
        }
        const leaf_0 = args_0[0];
        if (!(leaf_0.buffer instanceof ArrayBuffer && leaf_0.BYTES_PER_ELEMENT === 1 && leaf_0.length === 32)) {
          __compactRuntime.typeError('find_path_for_leaf',
                                     'argument 1',
                                     'sourceseal.compact line 82 char 1',
                                     'Bytes<32>',
                                     leaf_0)
        }
        const self_0 = state.asArray()[1].asArray()[10];
        return ((result) => result             ? new __compactRuntime.CompactTypeMerkleTreePath(6, _descriptor_0).fromValue(result)             : undefined)(  self_0.asArray()[0].asBoundedMerkleTree().rehash().findPathForLeaf(    {      value: _descriptor_0.toValue(leaf_0),      alignment: _descriptor_0.alignment()    }  )?.value);
      },
      history(...args_0) {
        if (args_0.length !== 0) {
          throw new __compactRuntime.CompactError(`history: expected 0 arguments, received ${args_0.length}`);
        }
        const self_0 = state.asArray()[1].asArray()[10];
        return self_0.asArray()[2].asMap().keys().map(  (elem) => __compactRuntime.CompactTypeMerkleTreeDigest.fromValue(elem.value))[Symbol.iterator]();
      }
    },
    get attestorCount() {
      return _descriptor_1.fromValue(__compactRuntime.queryLedgerState(context,
                                                                       partialProofData,
                                                                       [
                                                                        { dup: { n: 0 } },
                                                                        { idx: { cached: false,
                                                                                 pushPath: false,
                                                                                 path: [
                                                                                        { tag: 'value',
                                                                                          value: { value: _descriptor_32.toValue(1n),
                                                                                                   alignment: _descriptor_32.alignment() } },
                                                                                        { tag: 'value',
                                                                                          value: { value: _descriptor_32.toValue(11n),
                                                                                                   alignment: _descriptor_32.alignment() } }] } },
                                                                        { popeq: { cached: true,
                                                                                   result: undefined } }]).value);
    },
    certificates: {
      isEmpty(...args_0) {
        if (args_0.length !== 0) {
          throw new __compactRuntime.CompactError(`isEmpty: expected 0 arguments, received ${args_0.length}`);
        }
        return _descriptor_4.fromValue(__compactRuntime.queryLedgerState(context,
                                                                         partialProofData,
                                                                         [
                                                                          { dup: { n: 0 } },
                                                                          { idx: { cached: false,
                                                                                   pushPath: false,
                                                                                   path: [
                                                                                          { tag: 'value',
                                                                                            value: { value: _descriptor_32.toValue(1n),
                                                                                                     alignment: _descriptor_32.alignment() } },
                                                                                          { tag: 'value',
                                                                                            value: { value: _descriptor_32.toValue(12n),
                                                                                                     alignment: _descriptor_32.alignment() } }] } },
                                                                          'size',
                                                                          { push: { storage: false,
                                                                                    value: __compactRuntime.StateValue.newCell({ value: _descriptor_1.toValue(0n),
                                                                                                                                 alignment: _descriptor_1.alignment() }).encode() } },
                                                                          'eq',
                                                                          { popeq: { cached: true,
                                                                                     result: undefined } }]).value);
      },
      size(...args_0) {
        if (args_0.length !== 0) {
          throw new __compactRuntime.CompactError(`size: expected 0 arguments, received ${args_0.length}`);
        }
        return _descriptor_1.fromValue(__compactRuntime.queryLedgerState(context,
                                                                         partialProofData,
                                                                         [
                                                                          { dup: { n: 0 } },
                                                                          { idx: { cached: false,
                                                                                   pushPath: false,
                                                                                   path: [
                                                                                          { tag: 'value',
                                                                                            value: { value: _descriptor_32.toValue(1n),
                                                                                                     alignment: _descriptor_32.alignment() } },
                                                                                          { tag: 'value',
                                                                                            value: { value: _descriptor_32.toValue(12n),
                                                                                                     alignment: _descriptor_32.alignment() } }] } },
                                                                          'size',
                                                                          { popeq: { cached: true,
                                                                                     result: undefined } }]).value);
      },
      member(...args_0) {
        if (args_0.length !== 1) {
          throw new __compactRuntime.CompactError(`member: expected 1 argument, received ${args_0.length}`);
        }
        const key_0 = args_0[0];
        if (!(key_0.buffer instanceof ArrayBuffer && key_0.BYTES_PER_ELEMENT === 1 && key_0.length === 32)) {
          __compactRuntime.typeError('member',
                                     'argument 1',
                                     'sourceseal.compact line 85 char 1',
                                     'Bytes<32>',
                                     key_0)
        }
        return _descriptor_4.fromValue(__compactRuntime.queryLedgerState(context,
                                                                         partialProofData,
                                                                         [
                                                                          { dup: { n: 0 } },
                                                                          { idx: { cached: false,
                                                                                   pushPath: false,
                                                                                   path: [
                                                                                          { tag: 'value',
                                                                                            value: { value: _descriptor_32.toValue(1n),
                                                                                                     alignment: _descriptor_32.alignment() } },
                                                                                          { tag: 'value',
                                                                                            value: { value: _descriptor_32.toValue(12n),
                                                                                                     alignment: _descriptor_32.alignment() } }] } },
                                                                          { push: { storage: false,
                                                                                    value: __compactRuntime.StateValue.newCell({ value: _descriptor_0.toValue(key_0),
                                                                                                                                 alignment: _descriptor_0.alignment() }).encode() } },
                                                                          'member',
                                                                          { popeq: { cached: true,
                                                                                     result: undefined } }]).value);
      },
      lookup(...args_0) {
        if (args_0.length !== 1) {
          throw new __compactRuntime.CompactError(`lookup: expected 1 argument, received ${args_0.length}`);
        }
        const key_0 = args_0[0];
        if (!(key_0.buffer instanceof ArrayBuffer && key_0.BYTES_PER_ELEMENT === 1 && key_0.length === 32)) {
          __compactRuntime.typeError('lookup',
                                     'argument 1',
                                     'sourceseal.compact line 85 char 1',
                                     'Bytes<32>',
                                     key_0)
        }
        return _descriptor_3.fromValue(__compactRuntime.queryLedgerState(context,
                                                                         partialProofData,
                                                                         [
                                                                          { dup: { n: 0 } },
                                                                          { idx: { cached: false,
                                                                                   pushPath: false,
                                                                                   path: [
                                                                                          { tag: 'value',
                                                                                            value: { value: _descriptor_32.toValue(1n),
                                                                                                     alignment: _descriptor_32.alignment() } },
                                                                                          { tag: 'value',
                                                                                            value: { value: _descriptor_32.toValue(12n),
                                                                                                     alignment: _descriptor_32.alignment() } }] } },
                                                                          { idx: { cached: false,
                                                                                   pushPath: false,
                                                                                   path: [
                                                                                          { tag: 'value',
                                                                                            value: { value: _descriptor_0.toValue(key_0),
                                                                                                     alignment: _descriptor_0.alignment() } }] } },
                                                                          { popeq: { cached: false,
                                                                                     result: undefined } }]).value);
      },
      [Symbol.iterator](...args_0) {
        if (args_0.length !== 0) {
          throw new __compactRuntime.CompactError(`iter: expected 0 arguments, received ${args_0.length}`);
        }
        const self_0 = state.asArray()[1].asArray()[12];
        return self_0.asMap().keys().map(  (key) => {    const value = self_0.asMap().get(key).asCell();    return [      _descriptor_0.fromValue(key.value),      _descriptor_3.fromValue(value.value)    ];  })[Symbol.iterator]();
      }
    },
    get certifiedCount() {
      return _descriptor_1.fromValue(__compactRuntime.queryLedgerState(context,
                                                                       partialProofData,
                                                                       [
                                                                        { dup: { n: 0 } },
                                                                        { idx: { cached: false,
                                                                                 pushPath: false,
                                                                                 path: [
                                                                                        { tag: 'value',
                                                                                          value: { value: _descriptor_32.toValue(1n),
                                                                                                   alignment: _descriptor_32.alignment() } },
                                                                                        { tag: 'value',
                                                                                          value: { value: _descriptor_32.toValue(13n),
                                                                                                   alignment: _descriptor_32.alignment() } }] } },
                                                                        { popeq: { cached: true,
                                                                                   result: undefined } }]).value);
    },
    disclosedReports: {
      isEmpty(...args_0) {
        if (args_0.length !== 0) {
          throw new __compactRuntime.CompactError(`isEmpty: expected 0 arguments, received ${args_0.length}`);
        }
        return _descriptor_4.fromValue(__compactRuntime.queryLedgerState(context,
                                                                         partialProofData,
                                                                         [
                                                                          { dup: { n: 0 } },
                                                                          { idx: { cached: false,
                                                                                   pushPath: false,
                                                                                   path: [
                                                                                          { tag: 'value',
                                                                                            value: { value: _descriptor_32.toValue(1n),
                                                                                                     alignment: _descriptor_32.alignment() } },
                                                                                          { tag: 'value',
                                                                                            value: { value: _descriptor_32.toValue(14n),
                                                                                                     alignment: _descriptor_32.alignment() } }] } },
                                                                          'size',
                                                                          { push: { storage: false,
                                                                                    value: __compactRuntime.StateValue.newCell({ value: _descriptor_1.toValue(0n),
                                                                                                                                 alignment: _descriptor_1.alignment() }).encode() } },
                                                                          'eq',
                                                                          { popeq: { cached: true,
                                                                                     result: undefined } }]).value);
      },
      size(...args_0) {
        if (args_0.length !== 0) {
          throw new __compactRuntime.CompactError(`size: expected 0 arguments, received ${args_0.length}`);
        }
        return _descriptor_1.fromValue(__compactRuntime.queryLedgerState(context,
                                                                         partialProofData,
                                                                         [
                                                                          { dup: { n: 0 } },
                                                                          { idx: { cached: false,
                                                                                   pushPath: false,
                                                                                   path: [
                                                                                          { tag: 'value',
                                                                                            value: { value: _descriptor_32.toValue(1n),
                                                                                                     alignment: _descriptor_32.alignment() } },
                                                                                          { tag: 'value',
                                                                                            value: { value: _descriptor_32.toValue(14n),
                                                                                                     alignment: _descriptor_32.alignment() } }] } },
                                                                          'size',
                                                                          { popeq: { cached: true,
                                                                                     result: undefined } }]).value);
      },
      member(...args_0) {
        if (args_0.length !== 1) {
          throw new __compactRuntime.CompactError(`member: expected 1 argument, received ${args_0.length}`);
        }
        const key_0 = args_0[0];
        if (!(key_0.buffer instanceof ArrayBuffer && key_0.BYTES_PER_ELEMENT === 1 && key_0.length === 32)) {
          __compactRuntime.typeError('member',
                                     'argument 1',
                                     'sourceseal.compact line 87 char 1',
                                     'Bytes<32>',
                                     key_0)
        }
        return _descriptor_4.fromValue(__compactRuntime.queryLedgerState(context,
                                                                         partialProofData,
                                                                         [
                                                                          { dup: { n: 0 } },
                                                                          { idx: { cached: false,
                                                                                   pushPath: false,
                                                                                   path: [
                                                                                          { tag: 'value',
                                                                                            value: { value: _descriptor_32.toValue(1n),
                                                                                                     alignment: _descriptor_32.alignment() } },
                                                                                          { tag: 'value',
                                                                                            value: { value: _descriptor_32.toValue(14n),
                                                                                                     alignment: _descriptor_32.alignment() } }] } },
                                                                          { push: { storage: false,
                                                                                    value: __compactRuntime.StateValue.newCell({ value: _descriptor_0.toValue(key_0),
                                                                                                                                 alignment: _descriptor_0.alignment() }).encode() } },
                                                                          'member',
                                                                          { popeq: { cached: true,
                                                                                     result: undefined } }]).value);
      },
      lookup(...args_0) {
        if (args_0.length !== 1) {
          throw new __compactRuntime.CompactError(`lookup: expected 1 argument, received ${args_0.length}`);
        }
        const key_0 = args_0[0];
        if (!(key_0.buffer instanceof ArrayBuffer && key_0.BYTES_PER_ELEMENT === 1 && key_0.length === 32)) {
          __compactRuntime.typeError('lookup',
                                     'argument 1',
                                     'sourceseal.compact line 87 char 1',
                                     'Bytes<32>',
                                     key_0)
        }
        return _descriptor_7.fromValue(__compactRuntime.queryLedgerState(context,
                                                                         partialProofData,
                                                                         [
                                                                          { dup: { n: 0 } },
                                                                          { idx: { cached: false,
                                                                                   pushPath: false,
                                                                                   path: [
                                                                                          { tag: 'value',
                                                                                            value: { value: _descriptor_32.toValue(1n),
                                                                                                     alignment: _descriptor_32.alignment() } },
                                                                                          { tag: 'value',
                                                                                            value: { value: _descriptor_32.toValue(14n),
                                                                                                     alignment: _descriptor_32.alignment() } }] } },
                                                                          { idx: { cached: false,
                                                                                   pushPath: false,
                                                                                   path: [
                                                                                          { tag: 'value',
                                                                                            value: { value: _descriptor_0.toValue(key_0),
                                                                                                     alignment: _descriptor_0.alignment() } }] } },
                                                                          { popeq: { cached: false,
                                                                                     result: undefined } }]).value);
      },
      [Symbol.iterator](...args_0) {
        if (args_0.length !== 0) {
          throw new __compactRuntime.CompactError(`iter: expected 0 arguments, received ${args_0.length}`);
        }
        const self_0 = state.asArray()[1].asArray()[14];
        return self_0.asMap().keys().map(  (key) => {    const value = self_0.asMap().get(key).asCell();    return [      _descriptor_0.fromValue(key.value),      _descriptor_7.fromValue(value.value)    ];  })[Symbol.iterator]();
      }
    }
  };
}
const _emptyContext = {
  callContext: { currentQueryContext: new __compactRuntime.QueryContext(new __compactRuntime.ContractState().data, __compactRuntime.dummyContractAddress()), currentGasCost: __compactRuntime.emptyRunningCost() }
};
const _dummyContract = new Contract({
  regulatorSecretKey: (...args) => undefined,
  supplierSecretKey: (...args) => undefined,
  supplierMembershipPath: (...args) => undefined,
  attestorMembershipPath: (...args) => undefined,
  lotReport: (...args) => undefined,
  lotSalt: (...args) => undefined,
  lotValidUntil: (...args) => undefined,
  lotAttestorKey: (...args) => undefined,
  lotAttestorSignature: (...args) => undefined,
  newRegulatorSecretKey: (...args) => undefined
});
export const pureCircuits = {
  regulatorPublicKey: (...args_0) => {
    if (args_0.length !== 1) {
      throw new __compactRuntime.CompactError(`regulatorPublicKey: expected 1 argument (as invoked from Typescript), received ${args_0.length}`);
    }
    const sk_0 = args_0[0];
    if (!(sk_0.buffer instanceof ArrayBuffer && sk_0.BYTES_PER_ELEMENT === 1 && sk_0.length === 32)) {
      __compactRuntime.typeError('regulatorPublicKey',
                                 'argument 1',
                                 'sourceseal.compact line 126 char 1',
                                 'Bytes<32>',
                                 sk_0)
    }
    return _dummyContract._regulatorPublicKey_0(sk_0);
  },
  supplierCommitment: (...args_0) => {
    if (args_0.length !== 1) {
      throw new __compactRuntime.CompactError(`supplierCommitment: expected 1 argument (as invoked from Typescript), received ${args_0.length}`);
    }
    const sk_0 = args_0[0];
    if (!(sk_0.buffer instanceof ArrayBuffer && sk_0.BYTES_PER_ELEMENT === 1 && sk_0.length === 32)) {
      __compactRuntime.typeError('supplierCommitment',
                                 'argument 1',
                                 'sourceseal.compact line 130 char 1',
                                 'Bytes<32>',
                                 sk_0)
    }
    return _dummyContract._supplierCommitment_0(sk_0);
  },
  attestorCommitment: (...args_0) => {
    if (args_0.length !== 1) {
      throw new __compactRuntime.CompactError(`attestorCommitment: expected 1 argument (as invoked from Typescript), received ${args_0.length}`);
    }
    const pk_0 = args_0[0];
    if (!(__compactRuntime.isValidSecp256r1Point(pk_0))) {
      __compactRuntime.typeError('attestorCommitment',
                                 'argument 1',
                                 'sourceseal.compact line 134 char 1',
                                 'Secp256r1Point',
                                 pk_0)
    }
    return _dummyContract._attestorCommitment_0(pk_0);
  },
  lotHashOf: (...args_0) => {
    if (args_0.length !== 1) {
      throw new __compactRuntime.CompactError(`lotHashOf: expected 1 argument (as invoked from Typescript), received ${args_0.length}`);
    }
    const batchRef_0 = args_0[0];
    if (!(batchRef_0.buffer instanceof ArrayBuffer && batchRef_0.BYTES_PER_ELEMENT === 1 && batchRef_0.length === 32)) {
      __compactRuntime.typeError('lotHashOf',
                                 'argument 1',
                                 'sourceseal.compact line 140 char 1',
                                 'Bytes<32>',
                                 batchRef_0)
    }
    return _dummyContract._lotHashOf_0(batchRef_0);
  },
  ownerTag: (...args_0) => {
    if (args_0.length !== 2) {
      throw new __compactRuntime.CompactError(`ownerTag: expected 2 arguments (as invoked from Typescript), received ${args_0.length}`);
    }
    const sk_0 = args_0[0];
    const lotHash_0 = args_0[1];
    if (!(sk_0.buffer instanceof ArrayBuffer && sk_0.BYTES_PER_ELEMENT === 1 && sk_0.length === 32)) {
      __compactRuntime.typeError('ownerTag',
                                 'argument 1',
                                 'sourceseal.compact line 144 char 1',
                                 'Bytes<32>',
                                 sk_0)
    }
    if (!(lotHash_0.buffer instanceof ArrayBuffer && lotHash_0.BYTES_PER_ELEMENT === 1 && lotHash_0.length === 32)) {
      __compactRuntime.typeError('ownerTag',
                                 'argument 2',
                                 'sourceseal.compact line 144 char 1',
                                 'Bytes<32>',
                                 lotHash_0)
    }
    return _dummyContract._ownerTag_0(sk_0, lotHash_0);
  },
  qaCommitment: (...args_0) => {
    if (args_0.length !== 2) {
      throw new __compactRuntime.CompactError(`qaCommitment: expected 2 arguments (as invoked from Typescript), received ${args_0.length}`);
    }
    const report_0 = args_0[0];
    const salt_0 = args_0[1];
    if (!(typeof(report_0) === 'object' && Array.isArray(report_0.readings) && report_0.readings.length === 12 && report_0.readings.every((t) => typeof(t) === 'bigint' && t >= 0n && t <= 65535n) && typeof(report_0.intervalMinutes) === 'bigint' && report_0.intervalMinutes >= 0n && report_0.intervalMinutes <= 65535n && typeof(report_0.defectBps) === 'bigint' && report_0.defectBps >= 0n && report_0.defectBps <= 65535n)) {
      __compactRuntime.typeError('qaCommitment',
                                 'argument 1',
                                 'sourceseal.compact line 148 char 1',
                                 'struct QaReport<readings: Vector<12, Uint<0..65536>>, intervalMinutes: Uint<0..65536>, defectBps: Uint<0..65536>>',
                                 report_0)
    }
    if (!(salt_0.buffer instanceof ArrayBuffer && salt_0.BYTES_PER_ELEMENT === 1 && salt_0.length === 32)) {
      __compactRuntime.typeError('qaCommitment',
                                 'argument 2',
                                 'sourceseal.compact line 148 char 1',
                                 'Bytes<32>',
                                 salt_0)
    }
    return _dummyContract._qaCommitment_0(report_0, salt_0);
  },
  attestationDigest: (...args_0) => {
    if (args_0.length !== 4) {
      throw new __compactRuntime.CompactError(`attestationDigest: expected 4 arguments (as invoked from Typescript), received ${args_0.length}`);
    }
    const lotHash_0 = args_0[0];
    const supplier_0 = args_0[1];
    const validUntil_0 = args_0[2];
    const report_0 = args_0[3];
    if (!(lotHash_0.buffer instanceof ArrayBuffer && lotHash_0.BYTES_PER_ELEMENT === 1 && lotHash_0.length === 32)) {
      __compactRuntime.typeError('attestationDigest',
                                 'argument 1',
                                 'sourceseal.compact line 152 char 1',
                                 'Bytes<32>',
                                 lotHash_0)
    }
    if (!(supplier_0.buffer instanceof ArrayBuffer && supplier_0.BYTES_PER_ELEMENT === 1 && supplier_0.length === 32)) {
      __compactRuntime.typeError('attestationDigest',
                                 'argument 2',
                                 'sourceseal.compact line 152 char 1',
                                 'Bytes<32>',
                                 supplier_0)
    }
    if (!(typeof(validUntil_0) === 'bigint' && validUntil_0 >= 0n && validUntil_0 <= 18446744073709551615n)) {
      __compactRuntime.typeError('attestationDigest',
                                 'argument 3',
                                 'sourceseal.compact line 152 char 1',
                                 'Uint<0..18446744073709551616>',
                                 validUntil_0)
    }
    if (!(typeof(report_0) === 'object' && Array.isArray(report_0.readings) && report_0.readings.length === 12 && report_0.readings.every((t) => typeof(t) === 'bigint' && t >= 0n && t <= 65535n) && typeof(report_0.intervalMinutes) === 'bigint' && report_0.intervalMinutes >= 0n && report_0.intervalMinutes <= 65535n && typeof(report_0.defectBps) === 'bigint' && report_0.defectBps >= 0n && report_0.defectBps <= 65535n)) {
      __compactRuntime.typeError('attestationDigest',
                                 'argument 4',
                                 'sourceseal.compact line 152 char 1',
                                 'struct QaReport<readings: Vector<12, Uint<0..65536>>, intervalMinutes: Uint<0..65536>, defectBps: Uint<0..65536>>',
                                 report_0)
    }
    return _dummyContract._attestationDigest_0(lotHash_0,
                                               supplier_0,
                                               validUntil_0,
                                               report_0);
  },
  excursionMinutes: (...args_0) => {
    if (args_0.length !== 3) {
      throw new __compactRuntime.CompactError(`excursionMinutes: expected 3 arguments (as invoked from Typescript), received ${args_0.length}`);
    }
    const report_0 = args_0[0];
    const lo_0 = args_0[1];
    const hi_0 = args_0[2];
    if (!(typeof(report_0) === 'object' && Array.isArray(report_0.readings) && report_0.readings.length === 12 && report_0.readings.every((t) => typeof(t) === 'bigint' && t >= 0n && t <= 65535n) && typeof(report_0.intervalMinutes) === 'bigint' && report_0.intervalMinutes >= 0n && report_0.intervalMinutes <= 65535n && typeof(report_0.defectBps) === 'bigint' && report_0.defectBps >= 0n && report_0.defectBps <= 65535n)) {
      __compactRuntime.typeError('excursionMinutes',
                                 'argument 1',
                                 'sourceseal.compact line 173 char 1',
                                 'struct QaReport<readings: Vector<12, Uint<0..65536>>, intervalMinutes: Uint<0..65536>, defectBps: Uint<0..65536>>',
                                 report_0)
    }
    if (!(typeof(lo_0) === 'bigint' && lo_0 >= 0n && lo_0 <= 65535n)) {
      __compactRuntime.typeError('excursionMinutes',
                                 'argument 2',
                                 'sourceseal.compact line 173 char 1',
                                 'Uint<0..65536>',
                                 lo_0)
    }
    if (!(typeof(hi_0) === 'bigint' && hi_0 >= 0n && hi_0 <= 65535n)) {
      __compactRuntime.typeError('excursionMinutes',
                                 'argument 3',
                                 'sourceseal.compact line 173 char 1',
                                 'Uint<0..65536>',
                                 hi_0)
    }
    return _dummyContract._excursionMinutes_0(report_0, lo_0, hi_0);
  }
};
export const expectedVk = {
  'acceptRegulator': '2251bc21c6a6519b5e320f6028732b408e47a7e257284831efbed7461eaceb0b',
  'approveAttestor': 'fb8823c21a303ea72fc915ff01f6485d1d2badf0a317123bc3444d6832230916',
  'approveSupplier': '04839bbf03a2f8b642f00d58633a3a751916b74b338375b1c44c44fe620324c9',
  'certifyBatch': 'eecf00d3a368651aaa16ed7a34ea4959aa2b2eb4fdec3b8676d5424191baaa62',
  'discloseBatchReport': '1c76c75f36ee75a56b9878ec69de81c3faac19c3b5d897d4f05e8243ae505fae',
  'isCertified': 'ea3cbea1c3c7aca7e0284d86239681e9d2850ba4bec866a2082fd795cea6c163',
  'proposeRegulator': '7622684608ff52df622481a1604e4d2eb8ac07687183807288b37dc25cc0ea79',
  'recallBatch': '19bfb6189f95cfafb4568f0e8d138d66a9b1476e1fcb7fd4a4cda550229c35eb',
  'rotateAttestorSet': 'aae609e0616323f3ee23884e1ceca6f8935f8f125ad0e6f3dd692284e6bed02c',
  'rotateSupplierSet': '0b677d3f383870b1929d9f22f1a3ac92f897263e8919f83c3e870f93d4e831da',
  'updatePolicy': '1cb60ed3241a71ea609576b8d2a73570ee75e2e47ebe4fa1b6a9b8925f562d57',
};

export const circuitSignatures = {
  'regulatorPublicKey': {pure: true, provable: false, argumentTypes: [{tag: 'Bytes', length: 32}], resultType: {tag: 'Bytes', length: 32}},
  'supplierCommitment': {pure: true, provable: false, argumentTypes: [{tag: 'Bytes', length: 32}], resultType: {tag: 'Bytes', length: 32}},
  'attestorCommitment': {pure: true, provable: false, argumentTypes: [{tag: 'Secp256r1Point'}], resultType: {tag: 'Bytes', length: 32}},
  'lotHashOf': {pure: true, provable: false, argumentTypes: [{tag: 'Bytes', length: 32}], resultType: {tag: 'Bytes', length: 32}},
  'ownerTag': {pure: true, provable: false, argumentTypes: [{tag: 'Bytes', length: 32}, {tag: 'Bytes', length: 32}], resultType: {tag: 'Bytes', length: 32}},
  'qaCommitment': {pure: true, provable: false, argumentTypes: [{tag: 'Struct', name: 'QaReport', elements: [{name: 'readings', type: {tag: 'Vector', length: 12, type: {tag: 'Uint', maxval: '65535'}}}, {name: 'intervalMinutes', type: {tag: 'Uint', maxval: '65535'}}, {name: 'defectBps', type: {tag: 'Uint', maxval: '65535'}}]}, {tag: 'Bytes', length: 32}], resultType: {tag: 'Bytes', length: 32}},
  'attestationDigest': {pure: true, provable: false, argumentTypes: [{tag: 'Bytes', length: 32}, {tag: 'Bytes', length: 32}, {tag: 'Uint', maxval: '18446744073709551615'}, {tag: 'Struct', name: 'QaReport', elements: [{name: 'readings', type: {tag: 'Vector', length: 12, type: {tag: 'Uint', maxval: '65535'}}}, {name: 'intervalMinutes', type: {tag: 'Uint', maxval: '65535'}}, {name: 'defectBps', type: {tag: 'Uint', maxval: '65535'}}]}], resultType: {tag: 'Bytes', length: 32}},
  'excursionMinutes': {pure: true, provable: false, argumentTypes: [{tag: 'Struct', name: 'QaReport', elements: [{name: 'readings', type: {tag: 'Vector', length: 12, type: {tag: 'Uint', maxval: '65535'}}}, {name: 'intervalMinutes', type: {tag: 'Uint', maxval: '65535'}}, {name: 'defectBps', type: {tag: 'Uint', maxval: '65535'}}]}, {tag: 'Uint', maxval: '65535'}, {tag: 'Uint', maxval: '65535'}], resultType: {tag: 'Uint', maxval: '4294967295'}},
  'approveSupplier': {pure: false, provable: true, argumentTypes: [{tag: 'Bytes', length: 32}], resultType: {tag: 'Tuple', types: []}},
  'approveAttestor': {pure: false, provable: true, argumentTypes: [{tag: 'Bytes', length: 32}], resultType: {tag: 'Tuple', types: []}},
  'updatePolicy': {pure: false, provable: true, argumentTypes: [{tag: 'Uint', maxval: '65535'}, {tag: 'Uint', maxval: '65535'}, {tag: 'Uint', maxval: '65535'}, {tag: 'Uint', maxval: '65535'}, {tag: 'Uint', maxval: '65535'}], resultType: {tag: 'Tuple', types: []}},
  'rotateSupplierSet': {pure: false, provable: true, argumentTypes: [{tag: 'Boolean'}], resultType: {tag: 'Tuple', types: []}},
  'rotateAttestorSet': {pure: false, provable: true, argumentTypes: [{tag: 'Boolean'}], resultType: {tag: 'Tuple', types: []}},
  'proposeRegulator': {pure: false, provable: true, argumentTypes: [], resultType: {tag: 'Tuple', types: []}},
  'acceptRegulator': {pure: false, provable: true, argumentTypes: [], resultType: {tag: 'Tuple', types: []}},
  'recallBatch': {pure: false, provable: true, argumentTypes: [{tag: 'Bytes', length: 32}], resultType: {tag: 'Tuple', types: []}},
  'certifyBatch': {pure: false, provable: true, argumentTypes: [{tag: 'Bytes', length: 32}], resultType: {tag: 'Tuple', types: []}},
  'discloseBatchReport': {pure: false, provable: true, argumentTypes: [{tag: 'Bytes', length: 32}], resultType: {tag: 'Tuple', types: []}},
  'isCertified': {pure: false, provable: true, argumentTypes: [{tag: 'Bytes', length: 32}], resultType: {tag: 'Boolean'}},
};

export const declaredInterfaces = {};

//# sourceMappingURL=index.js.map
