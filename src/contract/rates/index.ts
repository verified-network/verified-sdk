// SPDX-License-Identifier: BUSL-1.1
// @ts-nocheck

import { VerifiedContract, DATATYPES, Options } from "../index";
import { VerifiedWallet } from "../../wallet";
import { abi, networks } from "../../abi/payments/Rates.json";

enum FUNCTIONS {
  SETFEETO = "setFeeTo",
  GETFEE = "getFee",
  SETFEETOSETTER = "setFeeToSetter",
  SETCUSTODIAN = "setCustodian",
  SETDISTRIBUTOR = "setDistributor",
  GETFEETOSETTER = "getFeeToSetter",
  GETCUSTODIAN = "getCustodian",
  GETDISTRIBUTOR = "getDistributor",
  SETFEEEXEMPT = "setFeeExempt",
  ISFEEEXEMPT = "isFeeExempt",
}

export default class Rates extends VerifiedContract {
  public contractAddress: string;

  constructor(signer: VerifiedWallet, contractNetworkAddress: string) {
    const address = contractNetworkAddress;
    super(address, JSON.stringify(abi), signer);

    this.contractAddress = address;
  }

  public async _getMeeQuote(
    paymentTokenAddress: string,
    functionName: string,
    args: any[],
    apiKey?: string,
    rpcUrl?: string,
    isReactNative?: boolean,
  ): Promise<{
    tokenAddress: string;
    amount: string;
    amountInWei: string;
    amouuntValue: string;
    chainId: number;
    functionName: string;
  }> {
    return await this.getQuote(
      paymentTokenAddress,
      functionName,
      args,
      rpcUrl,
      apiKey,
      isReactNative,
    );
  }

  public async setFeeTo(
    _feeTo: string,
    _fee: string,
    _feeType: string,
    options?: Options,
  ): any {
    await this.validateInput(DATATYPES.ADDRESS, _feeTo);
    await this.validateInput(DATATYPES.NUMBER, _fee);
    await this.validateInput(DATATYPES.STRING, _feeType);
    return this.callContract(
      FUNCTIONS.SETFEETO,
      _feeTo,
      _fee,
      this.sanitiseInput(DATATYPES.BYTE32, _feeType),
      options,
    );
  }

  public async setFeeToSetter(_feeToSetter: string, options?: Options): any {
    await this.validateInput(DATATYPES.ADDRESS, _feeToSetter);
    return this.callContract(FUNCTIONS.SETFEETOSETTER, _feeToSetter, options);
  }

  public async setCustodian(_custodian: string, options?: Options): any {
    await this.validateInput(DATATYPES.ADDRESS, _custodian);
    return this.callContract(FUNCTIONS.SETCUSTODIAN, _custodian, options);
  }

  public async setDistributor(_distributor: string, options?: Options): any {
    await this.validateInput(DATATYPES.ADDRESS, _distributor);
    return this.callContract(FUNCTIONS.SETCUSTODIAN, _distributor, options);
  }

  public async getFee(_feeType: string, options?: Options): any {
    await this.validateInput(DATATYPES.STRING, _feeType);
    return this.callContract(
      FUNCTIONS.GETFEE,
      this.sanitiseInput(DATATYPES.BYTE32, _feeType),
      options,
    );
  }

  public async getFeeToSetter(): any {
    return this.callContract(FUNCTIONS.GETFEETOSETTER);
  }

  public async getCustodian(): any {
    return this.callContract(FUNCTIONS.GETCUSTODIAN);
  }

  public async getDistributor(): any {
    return this.callContract(FUNCTIONS.GETDISTRIBUTOR);
  }

  /*
    Exempts an account from fees on transfers of Via tokens, or ends its exemption
  */
  public async setFeeExempt(
    account: string,
    exempt: boolean,
    options?: Options,
  ): any {
    await this.validateInput(DATATYPES.ADDRESS, account);
    await this.validateInput(DATATYPES.BOOLEAN, exempt);
    return this.callContract(FUNCTIONS.SETFEEEXEMPT, account, exempt, options);
  }

  /*
    Whether an account is exempt from fees on transfers of Via tokens
  */
  public async isFeeExempt(account: string, options?: Options): any {
    await this.validateInput(DATATYPES.ADDRESS, account);
    return this.callContract(FUNCTIONS.ISFEEEXEMPT, account, options);
  }
}
