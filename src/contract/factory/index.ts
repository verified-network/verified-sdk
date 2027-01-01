// SPDX-License-Identifier: BUSL-1.1
// @ts-nocheck

import { VerifiedContract, DATATYPES, Options } from "../index";
import { VerifiedWallet } from "../../wallet";
import { abi } from "../../abi/payments/Factory.json";

enum FUNCTIONS {
  GETTOKENCOUNT = "getTokenCount",
  GETTOKEN = "getToken",
  GETNAMEANDTYPE = "getNameAndType",
  GETTOKENBYNAMETYPE = "getTokenByNameType",
  GETISSUER = "getIssuer",
  GETADDRESSTYPE = "getAddressAndType",
  GETPAYOUTURL = "getFiatPayoutUrl",
  SETPAYOUTURL = "setFiatPayoutUrl",
  SETCRYPTODATAURL = "setCryptoDataURL",
  SUPPORTTOKENS = "supportTokens",
  TOKENCREATED = "TokenCreated",
  SETBONDTERM = "setBondTerm",
  GETBONDTERM = "getBondTerm",
  SETCLIENT = "setClientAddress",
  SETRATEFEED = "setRateFeed",
  GETRATEFEED = "getRateFeed",
  LOCKBONDTERM = "lockBondTerm",
  ISBONDTERMLOCKED = "isBondTermLocked",
  UPDATESUPPORTEDTOKEN = "updateSupportedToken",
  REMOVESUPPORTEDTOKEN = "removeSupportedToken",
  RATEFEEDSET = "RateFeedSet",
  SUPPORTTOKENUPDATED = "SupportTokenUpdated",
  SUPPORTTOKENREMOVED = "SupportTokenRemoved",
}

export default class Factory extends VerifiedContract {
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

  /**
   * Get number of tokens [callable by client]
   * @param
   * @returns returns number of tokens
   */
  public async getTokenCount(): any {
    return this.callContract(FUNCTIONS.GETTOKENCOUNT);
  }

  /**
   * Get address of token by index [callable by client].
   * @param (uint256 n)
   * @returns boolean
   */
  public async getToken(_n: string, options?: Options): any {
    await this.validateInput(DATATYPES.NUMBER, _n);
    return this.callContract(FUNCTIONS.GETTOKEN, _n, options);
  }

  /**
   * Get name and type of token by its address callable by client
   * @param (address _viaAddress)
   * @returns boolean
   * returns name and type of token by its address passed as parameter.
   */
  public async getNameAndType(_viaAddress: string, options?: Options): any {
    await this.validateInput(DATATYPES.ADDRESS, _viaAddress);
    return this.callContract(FUNCTIONS.GETNAMEANDTYPE, _viaAddress, options);
  }

  public async setClient(_clientAddress: string, options?: Options): any {
    await this.validateInput(DATATYPES.ADDRESS, _clientAddress);
    return this.callContract(FUNCTIONS.SETCLIENT, _clientAddress, options);
  }

  /*
        Watches and notifies event (TokenCreated) that is emitted when the factory creates a bond token.
    */
  public notifyTokenCreated(callback: any): object {
    this.getEvent(FUNCTIONS.TOKENCREATED, callback);
  }

  public async getTokenByNameType(
    tokenName: string,
    tokenType: string,
    options?: Options,
  ): any {
    await this.validateInput(DATATYPES.STRING, tokenName);
    await this.validateInput(DATATYPES.STRING, tokenType);
    return this.callContract(
      FUNCTIONS.GETTOKENBYNAMETYPE,
      this.sanitiseInput(DATATYPES.BYTE32, tokenName),
      this.sanitiseInput(DATATYPES.BYTE32, tokenType),
      options,
    );
  }

  public async getIssuer(
    tokenName: string,
    tokenType: string,
    options?: Options,
  ): any {
    await this.validateInput(DATATYPES.STRING, tokenName);
    await this.validateInput(DATATYPES.STRING, tokenType);
    return this.callContract(
      FUNCTIONS.GETISSUER,
      this.sanitiseInput(DATATYPES.BYTE32, tokenName),
      this.sanitiseInput(DATATYPES.BYTE32, tokenType),
      options,
    );
  }

  public async getAddressAndType(tokenName: string, options?: Options): any {
    await this.validateInput(DATATYPES.STRING, tokenName);
    return this.callContract(
      FUNCTIONS.GETADDRESSTYPE,
      this.sanitiseInput(DATATYPES.BYTE32, tokenName),
      options,
    );
  }

  public async setFiatPayoutUrl(_url: string, options?: Options): any {
    await this.validateInput(DATATYPES.STRING, _url);
    return this.callContract(FUNCTIONS.SETPAYOUTURL, _url, options);
  }

  public async getFiatPayoutUrl(options?: Options): any {
    return this.callContract(FUNCTIONS.GETPAYOUTURL, options);
  }

  public async setCryptoDataURL(
    _url: string,
    _fromCurrency: string,
    _toCurrency: string,
    options?: Options,
  ): any {
    await this.validateInput(DATATYPES.STRING, _url);
    await this.validateInput(DATATYPES.STRING, _fromCurrency);
    await this.validateInput(DATATYPES.STRING, _toCurrency);
    return this.callContract(
      FUNCTIONS.SETCRYPTODATAURL,
      _url,
      this.sanitiseInput(DATATYPES.BYTE32, _fromCurrency),
      this.sanitiseInput(DATATYPES.BYTE32, _toCurrency),
      options,
    );
  }

  public async supportTokens(
    _currency: string,
    _address: string,
    options?: Options,
  ): any {
    await this.validateInput(DATATYPES.STRING, _currency);
    await this.validateInput(DATATYPES.ADDRESS, _address);
    return this.callContract(
      FUNCTIONS.SUPPORTTOKENS,
      this.sanitiseInput(DATATYPES.BYTE32, _currency),
      _address,
      options,
    );
  }

  public async setBondTerm(
    bondToken: string,
    term: string,
    options?: Options,
  ): any {
    await this.validateInput(DATATYPES.ADDRESS, bondToken);
    await this.validateInput(DATATYPES.NUMBER, term);
    return this.callContract(FUNCTIONS.SETBONDTERM, bondToken, term, options);
  }

  public async getBondTerm(bondToken: string, options?: Options): any {
    await this.validateInput(DATATYPES.ADDRESS, bondToken);
    return this.callContract(FUNCTIONS.GETBONDTERM, bondToken, options);
  }

  /*
    Sets the feed for an exchange rate ("er") or interest rate ("ir") between two currencies, whose rate is used for up to maxAge seconds
    after its last update (0 for the oracle's default). maxAge should be at least the feed's heartbeat.
  */
  public async setRateFeed(
    feed: string,
    fromCurrency: string,
    toCurrency: string,
    rateType: string,
    maxAge: string,
    options?: Options,
  ): any {
    await this.validateInput(DATATYPES.ADDRESS, feed);
    await this.validateInput(DATATYPES.STRING, fromCurrency);
    await this.validateInput(DATATYPES.STRING, toCurrency);
    await this.validateInput(DATATYPES.STRING, rateType);
    await this.validateInput(DATATYPES.NUMBER, maxAge);
    return this.callContract(
      FUNCTIONS.SETRATEFEED,
      feed,
      this.sanitiseInput(DATATYPES.BYTE32, fromCurrency),
      this.sanitiseInput(DATATYPES.BYTE32, toCurrency),
      this.sanitiseInput(DATATYPES.BYTE32, rateType),
      maxAge,
      options,
    );
  }

  /*
    Returns the feed for an exchange rate ("er") or interest rate ("ir") between two currencies, and the longest time since its last update for which its rate is used
  */
  public async getRateFeed(
    fromCurrency: string,
    toCurrency: string,
    rateType: string,
    options?: Options,
  ): any {
    await this.validateInput(DATATYPES.STRING, fromCurrency);
    await this.validateInput(DATATYPES.STRING, toCurrency);
    await this.validateInput(DATATYPES.STRING, rateType);
    return this.callContract(
      FUNCTIONS.GETRATEFEED,
      this.sanitiseInput(DATATYPES.BYTE32, fromCurrency),
      this.sanitiseInput(DATATYPES.BYTE32, toCurrency),
      this.sanitiseInput(DATATYPES.BYTE32, rateType),
      options,
    );
  }

  /*
    Fixes the term of a bond token, which is done by the bond contract when it sells bonds
  */
  public async lockBondTerm(bondToken: string, options?: Options): any {
    await this.validateInput(DATATYPES.ADDRESS, bondToken);
    return this.callContract(FUNCTIONS.LOCKBONDTERM, bondToken, options);
  }

  /*
    Whether the term of a bond token is fixed, after which the issuer can not change it
  */
  public async isBondTermLocked(bondToken: string, options?: Options): any {
    await this.validateInput(DATATYPES.ADDRESS, bondToken);
    return this.callContract(FUNCTIONS.ISBONDTERMLOCKED, bondToken, options);
  }

  /*
    Changes the address of a supported token, only to correct it before anything is held in the token
  */
  public async updateSupportedToken(
    currency: string,
    address: string,
    options?: Options,
  ): any {
    await this.validateInput(DATATYPES.STRING, currency);
    await this.validateInput(DATATYPES.ADDRESS, address);
    return this.callContract(
      FUNCTIONS.UPDATESUPPORTEDTOKEN,
      this.sanitiseInput(DATATYPES.BYTE32, currency),
      address,
      options,
    );
  }

  /*
    Stops a supported token from being paid in, while what was paid in with it can still be paid out
  */
  public async removeSupportedToken(currency: string, options?: Options): any {
    await this.validateInput(DATATYPES.STRING, currency);
    return this.callContract(
      FUNCTIONS.REMOVESUPPORTEDTOKEN,
      this.sanitiseInput(DATATYPES.BYTE32, currency),
      options,
    );
  }

  /*
    Watches and notifies event (RateFeedSet) emitted when a rate feed is set
  */
  public notifyRateFeedSet(callback: any): object {
    this.getEvent(FUNCTIONS.RATEFEEDSET, callback);
  }

  /*
    Watches and notifies event (SupportTokenUpdated) emitted when the address of a supported token is changed
  */
  public notifySupportTokenUpdated(callback: any): object {
    this.getEvent(FUNCTIONS.SUPPORTTOKENUPDATED, callback);
  }

  /*
    Watches and notifies event (SupportTokenRemoved) emitted when a supported token is removed
  */
  public notifySupportTokenRemoved(callback: any): object {
    this.getEvent(FUNCTIONS.SUPPORTTOKENREMOVED, callback);
  }
}
