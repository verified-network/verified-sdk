// SPDX-License-Identifier: BUSL-1.1
// @ts-nocheck

import { VerifiedContract, DATATYPES, Options } from "../../index";
import { VerifiedWallet } from "../../../wallet";
import {
  abi,
  networks,
} from "../../../abi/assetmanager/balancer/MarginIssueManager.json";

enum FUNCTIONS {
  ISSUEPRODUCT = "issueProduct",
  CLOSE = "close",
  OFFERCOLLATERAL = "offerCollateral",
  SENDCOLLATERAL = "sendCollateral",
  GETCOLLATERAL = "getCollateral",
  GETUSERCOLLATERAL = "getUserCollateral",
  ONMATCH = "onMatch",
  ONTRADE = "onTrade",
  ONSETTLE = "onSettle",
  WITHDRAW = "withdraw",
  GETPOOL = "getPool",
  RETURNCOLLATERAL = "returnCollateral",
  RELEASEMARGIN = "releaseMargin",
  ISPOSITIONCLOSED = "isPositionClosed",
  COLLECTOWED = "collectOwed",
  GETOWED = "getOwed",
  COLLATERALOWED = "collateralOwed",
  MARGINRELEASED = "marginReleased",
}

export default class MarginIssueManager extends VerifiedContract {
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

  public async issueProduct(
    security: string,
    securityType: string,
    currency: string,
    cficode: string,
    securityAmount: string,
    minOrderSize: string,
    currencyAmount: string,
    margin: string,
    collateral: string,
    tradeFee: string,
    options?: Options,
  ): any {
    await this.validateInput(DATATYPES.ADDRESS, security);
    await this.validateInput(DATATYPES.STRING, securityType);
    await this.validateInput(DATATYPES.ADDRESS, currency);
    await this.validateInput(DATATYPES.STRING, cficode);
    await this.validateInput(DATATYPES.NUMBER, securityAmount);
    await this.validateInput(DATATYPES.NUMBER, minOrderSize);
    await this.validateInput(DATATYPES.NUMBER, currencyAmount);
    await this.validateInput(DATATYPES.NUMBER, margin);
    await this.validateInput(DATATYPES.NUMBER, collateral);
    await this.validateInput(DATATYPES.NUMBER, tradeFee);
    return this.callContract(
      FUNCTIONS.ISSUEPRODUCT,
      security,
      this.sanitiseInput(DATATYPES.BYTE32, securityType),
      currency,
      this.sanitiseInput(DATATYPES.BYTE32, cficode),
      securityAmount,
      minOrderSize,
      currencyAmount,
      margin,
      collateral,
      tradeFee,
      options,
    );
  }

  public async close(
    security: string,
    currency: string,
    options?: Options,
  ): any {
    await this.validateInput(DATATYPES.ADDRESS, security);
    await this.validateInput(DATATYPES.ADDRESS, currency);
    return this.callContract(FUNCTIONS.CLOSE, security, currency, options);
  }

  public async offerCollateral(
    currency: string,
    amount: string,
    security: string,
    options?: Options,
  ): any {
    await this.validateInput(DATATYPES.ADDRESS, currency);
    await this.validateInput(DATATYPES.NUMBER, amount);
    await this.validateInput(DATATYPES.ADDRESS, security);
    return this.callContract(
      FUNCTIONS.OFFERCOLLATERAL,
      currency,
      amount,
      security,
      options,
    );
  }

  public async sendCollateral(
    currency: string,
    amount: string,
    security: string,
    options?: Options,
  ): any {
    await this.validateInput(DATATYPES.ADDRESS, currency);
    await this.validateInput(DATATYPES.NUMBER, amount);
    await this.validateInput(DATATYPES.ADDRESS, security);
    return this.callContract(
      FUNCTIONS.SENDCOLLATERAL,
      currency,
      amount,
      security,
      options,
    );
  }

  public async getCollateral(
    poolId: string,
    currency: string,
    options?: Options,
  ): any {
    await this.validateInput(DATATYPES.ADDRESS, currency);
    await this.validateInput(DATATYPES.STRING, poolId);
    return this.callContract(
      FUNCTIONS.GETCOLLATERAL,
      poolId,
      currency,
      options,
    );
  }

  public async getUserCollateral(
    party: string,
    currency: string,
    options?: Options,
  ): any {
    await this.validateInput(DATATYPES.ADDRESS, currency);
    await this.validateInput(DATATYPES.ADDRESS, party);
    return this.callContract(
      FUNCTIONS.GETUSERCOLLATERAL,
      party,
      currency,
      options,
    );
  }

  public async getPool(poolId: string, options?: Options): any {
    await this.validateInput(DATATYPES.STRING, poolId);
    return this.callContract(FUNCTIONS.GETPOOL, poolId, options);
  }

  public async onMatch(
    party: string,
    counterparty: string,
    orderRef: string,
    security: string,
    securityTraded: string,
    currency: string,
    cashTraded: string,
    fee: string,
    options?: Options,
  ): any {
    await this.validateInput(DATATYPES.ADDRESS, party);
    await this.validateInput(DATATYPES.ADDRESS, counterparty);
    //await this.validateInput(DATATYPES.STRING, orderRef);
    await this.validateInput(DATATYPES.ADDRESS, security);
    await this.validateInput(DATATYPES.NUMBER, securityTraded);
    await this.validateInput(DATATYPES.ADDRESS, currency);
    await this.validateInput(DATATYPES.NUMBER, cashTraded);
    await this.validateInput(DATATYPES.NUMBER, fee);
    return this.callContract(
      FUNCTIONS.ONMATCH,
      party,
      counterparty,
      orderRef,
      security,
      securityTraded,
      currency,
      cashTraded,
      fee,
      options,
    );
  }

  public async onTrade(
    ref: string,
    cref: string,
    security: string,
    securityTraded: string,
    currency: string,
    currencyTraded: string,
    executionTime: string,
    options?: Options,
  ): any {
    //await this.validateInput(DATATYPES.STRING, ref);
    //await this.validateInput(DATATYPES.STRING, cref);
    await this.validateInput(DATATYPES.ADDRESS, security);
    await this.validateInput(DATATYPES.NUMBER, securityTraded);
    await this.validateInput(DATATYPES.ADDRESS, currency);
    await this.validateInput(DATATYPES.NUMBER, currencyTraded);
    await this.validateInput(DATATYPES.NUMBER, executionTime);
    return this.callContract(
      FUNCTIONS.ONTRADE,
      ref,
      cref,
      security,
      securityTraded,
      currency,
      currencyTraded,
      executionTime,
      options,
    );
  }

  /*public async onSettle( 
        security: string, 
        currency: string,
        financingPerSec:string, 
        charge: string,
        dividendPerSec:string, 
        payout: string,
        settlementTime:string,
        options?: Options): any {
        await this.validateInput(DATATYPES.ADDRESS, security);
        await this.validateInput(DATATYPES.ADDRESS, currency);
        await this.validateInput(DATATYPES.NUMBER, financingPerSec);
        await this.validateInput(DATATYPES.BOOLEAN, charge);
        await this.validateInput(DATATYPES.NUMBER, dividendPerSec);
        await this.validateInput(DATATYPES.BOOLEAN, payout);
        await this.validateInput(DATATYPES.NUMBER, settlementTime);
        return this.callContract(FUNCTIONS.ONSETTLE, security, currency, financingPerSec, charge, dividendPerSec, payout, settlementTime, options);
    }*/

  public async onSettle(
    orderRef: string,
    security: string,
    currency: string,
    financingBid: string,
    financingOffer: string,
    dividendBid: string,
    dividendOffer: string,
    pnl: string,
    settlementTime: string,
    options?: Options,
  ): any {
    await this.validateInput(DATATYPES.ADDRESS, security);
    await this.validateInput(DATATYPES.ADDRESS, currency);
    await this.validateInput(DATATYPES.NUMBER, financingBid);
    await this.validateInput(DATATYPES.NUMBER, financingOffer);
    await this.validateInput(DATATYPES.NUMBER, dividendBid);
    await this.validateInput(DATATYPES.NUMBER, dividendOffer);
    await this.validateInput(DATATYPES.NUMBER, pnl);
    await this.validateInput(DATATYPES.NUMBER, settlementTime);
    return this.callContract(
      FUNCTIONS.ONSETTLE,
      orderRef,
      security,
      currency,
      financingBid,
      financingOffer,
      dividendBid,
      dividendOffer,
      pnl,
      settlementTime,
      options,
    );
  }

  public async withdraw(
    orderRef: string,
    security: string,
    currency: string,
    amount: string,
    options?: Options,
  ): any {
    await this.validateInput(DATATYPES.ADDRESS, security);
    await this.validateInput(DATATYPES.ADDRESS, currency);
    await this.validateInput(DATATYPES.NUMBER, amount);
    return this.callContract(
      FUNCTIONS.WITHDRAW,
      orderRef,
      security,
      currency,
      amount,
      options,
    );
  }

  /*
    Returns collateral sent to the issuer for matched trades to the security's collateral pot (DP only)
  */
  public async returnCollateral(
    currency: string,
    amount: string,
    security: string,
    options?: Options,
  ): any {
    await this.validateInput(DATATYPES.ADDRESS, currency);
    await this.validateInput(DATATYPES.NUMBER, amount);
    await this.validateInput(DATATYPES.ADDRESS, security);
    return this.callContract(
      FUNCTIONS.RETURNCOLLATERAL,
      currency,
      amount,
      security,
      options,
    );
  }

  /*
    Closes a settled position and returns its margin to the trader: fromPool of it out of the collateral pot,
    and the rest owed to the trader by the counterparty (the brokerage holding the position)
  */
  public async releaseMargin(
    orderRef: string,
    security: string,
    currency: string,
    fromPool: string,
    options?: Options,
  ): any {
    await this.validateInput(DATATYPES.ADDRESS, security);
    await this.validateInput(DATATYPES.ADDRESS, currency);
    await this.validateInput(DATATYPES.NUMBER, fromPool);
    return this.callContract(
      FUNCTIONS.RELEASEMARGIN,
      orderRef,
      security,
      currency,
      fromPool,
      options,
    );
  }

  /*
    Whether a position has been closed and its margin released
  */
  public async isPositionClosed(orderRef: string, options?: Options): any {
    return this.callContract(FUNCTIONS.ISPOSITIONCLOSED, orderRef, options);
  }

  /*
    Pays a creditor what a debtor owes it in a currency, as far as the debtor's collateral covers it. Anyone can call it.
  */
  public async collectOwed(
    debtor: string,
    creditor: string,
    currency: string,
    options?: Options,
  ): any {
    await this.validateInput(DATATYPES.ADDRESS, debtor);
    await this.validateInput(DATATYPES.ADDRESS, creditor);
    await this.validateInput(DATATYPES.ADDRESS, currency);
    return this.callContract(
      FUNCTIONS.COLLECTOWED,
      debtor,
      creditor,
      currency,
      options,
    );
  }

  /*
    What a debtor owes a creditor in a currency
  */
  public async getOwed(
    debtor: string,
    creditor: string,
    currency: string,
    options?: Options,
  ): any {
    await this.validateInput(DATATYPES.ADDRESS, debtor);
    await this.validateInput(DATATYPES.ADDRESS, creditor);
    await this.validateInput(DATATYPES.ADDRESS, currency);
    return this.callContract(
      FUNCTIONS.GETOWED,
      debtor,
      creditor,
      currency,
      options,
    );
  }

  /*
    Watches and notifies event (collateralOwed) emitted when a party can not pay what it owes for a position
  */
  public notifyCollateralOwed(callback: any): object {
    this.getEvent(FUNCTIONS.COLLATERALOWED, callback);
  }

  /*
    Watches and notifies event (marginReleased) emitted when a position is closed and its margin returned to the trader
  */
  public notifyMarginReleased(callback: any): object {
    this.getEvent(FUNCTIONS.MARGINRELEASED, callback);
  }
}
