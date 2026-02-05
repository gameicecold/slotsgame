
/**
 * Note: The original script has been commented out, due to the large number of changes in the script, there may be missing in the conversion, you need to convert it manually
 */
// Learn TypeScript:
//  - https://docs.cocos.com/creator/manual/en/scripting/typescript.html
// Learn Attribute:
//  - https://docs.cocos.com/creator/manual/en/scripting/reference/attributes.html
// Learn life-cycle callbacks:
//  - https://docs.cocos.com/creator/manual/en/scripting/life-cycle-callbacks.html

import { Component, Prefab,_decorator, instantiate, log ,Node} from "cc";
// import { ExternalFun } from "../../../../Script/External/ExternalFun";
// import { GameFrameEngine } from "../../../../Script/Model/GameFrameEngine";
// import { GlobalUserItem } from "../../../../Script/Model/GlobalUserItem";

const {ccclass, property} = _decorator;

@ccclass("PersistRootLayer")
export class PersistRootLayer extends Component {

    @property(Prefab)
    addCashPre: Prefab = null;
    // @property(Prefab)
    // RwdLtPre: Prefab = null;
    // @property(Prefab)
    // addcoinTips: Prefab = null;
    @property(Prefab)
    getCoinGain: Prefab = null;
    // @property(Prefab)
    // withdraw100Pre: Prefab = null;
    @property(Prefab)
    wkvpPre: Prefab = null;

    @property(Prefab)
    getcashpre:Prefab = null;
    //首冲
    @property(Prefab)
    firstrechargepre:Prefab = null;
    //破除
    // @property(Prefab)
    // bankruptcyActivitypre:Prefab = null;

    //破除
    // @property(Prefab)
    // shopModifypre:Prefab = null;

    _addCashLayer:Node = null;
    _firstrechargeLayer:Node = null;
    // _bankruptcyActivityLayer:Node = null;
    // _shopModifyLayer:Node = null;
    // _RwdLtPre:Node = null;
    // _addcoinTips:Node = null;
    _getCoinGain:Node = null;
    // _withdraw100:Node = null;
    _wkNode:Node = null;

    m_getcashLayer:Node = null;
    // LIFE-CYCLE CALLBACKS:

    // onLoad () {}

    start () {

    }

    // new add
    showGetCashLayer(){
        log("[showGetCashLayer]")
        if(!this.m_getcashLayer && this.node){
            this.m_getcashLayer = instantiate(this.getcashpre);
            this.node.addChild(this.m_getcashLayer);
        } 
        return this.m_getcashLayer;
    }

    remGetCashLayer(){
        if(this.m_getcashLayer){
            this.m_getcashLayer.removeFromParent()
            this.m_getcashLayer = null;
        }
    }
    addCashLayer(){
        log("dssaewet");
        if(!this._addCashLayer||!this._addCashLayer.parent){
            // GlobalUserItem.TDOnEvent("recharge_open","type","inroom");

            // GlobalUserItem.TDOnEvent(ExternalFun.GetGameName(GameFrameEngine.getInstance()._kindID)+"_recharge_click" ,"click",GlobalUserItem.dwGameID.toString());
            this._addCashLayer = instantiate(this.addCashPre);
            this.node.addChild(this._addCashLayer);
        }
        return this._addCashLayer;
    }
    removeCashLayer(){
        if(this._addCashLayer){
            this._addCashLayer.removeFromParent();
            this._addCashLayer = null;
        }
    }

    firstRechargeLayer(){
        log("firstRechargeLayer");
        if(!this._firstrechargeLayer||!this._firstrechargeLayer.parent){
            this._firstrechargeLayer = instantiate(this.firstrechargepre);
            this.node.insertChild(this._firstrechargeLayer,10);
        }
        return this._addCashLayer;
    }
    // shopModifyLayer(){
    //     log("_shopModifyLayer");
    //     // if(!this._shopModifyLayer||!this._shopModifyLayer.parent){
    //     //     this._shopModifyLayer = instantiate(this.shopModifypre);
    //     //     this.node.insertChild(this._shopModifyLayer,10);
    //     // }
    //     return this._shopModifyLayer;
    // }
    removeFirstRechargeLayer(){
        if(this._firstrechargeLayer){
            this._firstrechargeLayer.removeFromParent();
            this._firstrechargeLayer = null;
        }
    }
    removeShopModifyLayer(){
        // if(this._shopModifyLayer){
        //     this._shopModifyLayer.removeFromParent();
        //     this._shopModifyLayer = null;
        // }
    }
    bankruptcyActivityLayer(){
        log("firstRechargeLayer");
        // if(!this._bankruptcyActivityLayer||!this._bankruptcyActivityLayer.parent){
        //     this._bankruptcyActivityLayer = instantiate(this.bankruptcyActivitypre);
        //     this.node.addChild(this._bankruptcyActivityLayer);
        // }
        // return this._bankruptcyActivityLayer;
    }
    removeBankruptcyActivityLayer(){
        // if(this._bankruptcyActivityLayer){
        //     this._bankruptcyActivityLayer.removeFromParent();
        //     this._bankruptcyActivityLayer = null;
        // }
    }

    addRwdLtPre(){
        log("addRwdLtPre");
        // if(!this._RwdLtPre||!this._RwdLtPre.parent){
        //     // GlobalUserItem.TDOnEvent("recharge_open","type","inroom");

        //     // GlobalUserItem.TDOnEvent(ExternalFun.GetGameName(GameFrameEngine.getInstance()._kindID)+"_recharge_click" ,"click",GlobalUserItem.dwGameID.toString());
        //     this._RwdLtPre = instantiate(this.RwdLtPre);
        //     this.node.addChild(this._RwdLtPre);
        // }
        // return this._RwdLtPre;
    }

    removeRwardPre(){
        // if(this._RwdLtPre){
        //     this._RwdLtPre.removeFromParent();
        //     this._RwdLtPre = null;
        // }
    }

    addcoinPre(){
        // if(!this._addcoinTips||!this._addcoinTips.parent){
        //     // GlobalUserItem.TDOnEvent("recharge_open","type","inroom");

        //     // GlobalUserItem.TDOnEvent(ExternalFun.GetGameName(GameFrameEngine.getInstance()._kindID)+"_recharge_click" ,"click",GlobalUserItem.dwGameID.toString());
        //     this._addcoinTips = instantiate(this.addcoinTips);
        //     this.node.addChild(this._addcoinTips);
        // }
        // return this._addcoinTips;
    }
    removeCoinPre(){
        // if(this._addcoinTips){
        //     this._addcoinTips.removeFromParent();
        //     this._addcoinTips = null;
        // }
    }

    addCoinGain(){
        if(!this._getCoinGain||!this._getCoinGain.parent){
            // GlobalUserItem.TDOnEvent("recharge_open","type","inroom");

            // GlobalUserItem.TDOnEvent(ExternalFun.GetGameName(GameFrameEngine.getInstance()._kindID)+"_recharge_click" ,"click",GlobalUserItem.dwGameID.toString());
            this._getCoinGain = instantiate(this.getCoinGain);
            this.node.addChild(this._getCoinGain);
        }
        return this._getCoinGain;
        
    }
    removeCoinGain(){
        if(this._getCoinGain){
            this._getCoinGain.removeFromParent();
            this._getCoinGain = null;
        }
    }

    addWithout100Tips(){
        // if(!this._withdraw100||!this._withdraw100.parent){
        //     // GlobalUserItem.TDOnEvent("recharge_open","type","inroom");

        //     // GlobalUserItem.TDOnEvent(ExternalFun.GetGameName(GameFrameEngine.getInstance()._kindID)+"_recharge_click" ,"click",GlobalUserItem.dwGameID.toString());
        //     this._withdraw100 = instantiate(this.withdraw100Pre);
        //     this.node.addChild(this._withdraw100);
        // }
        // return this._withdraw100;
    }
    removeWithout100Tips(){
        // if(this._withdraw100){
        //     this._withdraw100.removeFromParent();
        //     this._withdraw100 = null;
        // }
    }

    addWKvp(){
        if(!this._wkNode||!this._wkNode.parent){
            this._wkNode = instantiate(this.wkvpPre);
            this.node.addChild(this._wkNode);
        }
        return this.wkvpPre;
        
    }
    removeWKvp(){
        if(this._wkNode){
            this._wkNode.removeFromParent();
            this._wkNode = null;
        }
    }

    // update (dt) {}
}
