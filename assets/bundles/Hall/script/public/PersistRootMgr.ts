
/**
 * Note: The original script has been commented out, due to the large number of changes in the script, there may be missing in the conversion, you need to convert it manually
 */
import { assetManager, Canvas, director, instantiate, Node, RenderRoot2D } from "cc";
import { AudioPlay } from "../../../../Script/External/AudioPlay";
import { ExternalFun } from "../../../../Script/External/ExternalFun";
import { LogonInfo } from "../../../../Script/Model/GlobalUserItem";
import { PublicDefine } from "../../../../Script/Model/PublicDefine";
import { PersistRootLayer } from "./PersistRootLayer";
export enum HUITYPE{
    LAYER_ADDCASH = 1,
    LAYER_REWARD = 2,
    LAYER_ADDCOIN_TIPS = 3,
    LAYER_ADDCOIN_GAIN = 4,
    LAYER_WITHOUT_100 = 5,
    LAYER_WKVP = 6,
    // new 2024-3-8
    GET_CASH = 7,
    LAYER_FIRST_RECHARGE = 8,
    LAYER_BANKRUPTCY_ACTIVITY = 9, 
    LAYER_SHOP_MODIFY = 10,
}
export class PersistRootMgr{
    private static instance: PersistRootMgr;
    //作为全局 安卓调用
    public static getInstance(): PersistRootMgr {
        if (!this.instance) {
            this.instance = new PersistRootMgr();
            this.instance.initPre();
        }
        return this.instance;
    }

    initPre(){
        let bundle = assetManager.getBundle('Hall');
        var PersistPre = instantiate(ExternalFun.getBundlePrefabNode1(bundle,"Client/Hall/pref/persistRootNode"));
        // director.addPersistRootNode(PersistPre);
        director.getScene().getChildByName("Root2D").insertChild(PersistPre, 99999)
    }
    
    addCash(){
		// if(LogonInfo.logonType == PublicDefine.PlatformID_VISITOR){
        //     // this.visitorTipsLogic();
        // }else{
        //     AudioPlay.getInstance().playWindowSound(2);
        //     this.addLayer(HUITYPE.LAYER_ADDCASH);
        // }
        AudioPlay.getInstance().playWindowSound(2);
        this.addLayer(HUITYPE.LAYER_ADDCASH);
    }
    // addfirstRecharge(){
    //     AudioPlay.getInstance().playWindowSound(2);
    //     this.addLayer(HUITYPE.LAYER_FIRST_RECHARGE);  
    // }
    // addBankrUptcyActivity(){
    //     AudioPlay.getInstance().playWindowSound(2);
    //     this.addLayer(HUITYPE.LAYER_BANKRUPTCY_ACTIVITY);
    // }
    addCoinTips(){
        var layer = this.addLayer(HUITYPE.LAYER_ADDCOIN_TIPS);
        return layer;
    }
    removeCoinTips(){
        this.removeLayer(HUITYPE.LAYER_ADDCOIN_TIPS);
    }
    removeAddCash(){
        this.removeLayer(HUITYPE.LAYER_ADDCASH);
    }
    // removefirstRecharge(){
    //     this.removeLayer(HUITYPE.LAYER_FIRST_RECHARGE);
    // }
    // removeBankrUptcyActivity(){
    //     this.removeLayer(HUITYPE.LAYER_BANKRUPTCY_ACTIVITY);
    // }
    addRwardListPre():Node{
        var layer:Node = null;
        // if(LogonInfo.logonType == PublicDefine.PlatformID_VISITOR){
        //     // this.visitorTipsLogic();
        // }else{
        //     AudioPlay.getInstance().playWindowSound(2);
        //     layer = this.addLayer(HUITYPE.LAYER_REWARD);
        // }
        AudioPlay.getInstance().playWindowSound(2);
        layer = this.addLayer(HUITYPE.LAYER_REWARD);
        return layer;
    }

    addCoinGain(){
        AudioPlay.getInstance().playWindowSound(2);
        var layer:Node = null;
        layer = this.addLayer(HUITYPE.LAYER_ADDCOIN_GAIN);
        return layer;
    }
    removeCoinGain(){
        this.removeLayer(HUITYPE.LAYER_ADDCOIN_GAIN);
    }

    addWithout100Tips(){
        var layer:Node = null;
        layer = this.addLayer(HUITYPE.LAYER_WITHOUT_100);
        return layer;
    }
    removeWithout100Tips(){
        this.removeLayer(HUITYPE.LAYER_WITHOUT_100);
    }

    addWKvp(){
        var layer:Node = null;
        layer = this.addLayer(HUITYPE.LAYER_WKVP);
        return layer;
    }
    
    removeWKvp(){
        this.removeLayer(HUITYPE.LAYER_WKVP);
    }

    getLayer(type:HUITYPE){
        var node = director.getScene().getChildByName("Root2D").getChildByName("persistRootNode");
        var sp = node.getComponent(PersistRootLayer);
        var curNode:Node = null;
        switch(type){
            case HUITYPE.LAYER_ADDCASH:
                curNode = sp._addCashLayer;
                break;
            case HUITYPE.LAYER_REWARD:
                // curNode = sp._RwdLtPre;
                break;
            case HUITYPE.LAYER_ADDCOIN_TIPS:
                // curNode = sp._addcoinTips;
                break;
            case HUITYPE.LAYER_ADDCOIN_GAIN:
                curNode = sp._getCoinGain;
                break;
            case HUITYPE.LAYER_WITHOUT_100:
                // curNode = sp._withdraw100;
                break;
            case HUITYPE.LAYER_WKVP:
                curNode = sp._wkNode;
                break;
            case HUITYPE.GET_CASH:
                curNode = sp.m_getcashLayer;
                break
            case HUITYPE.LAYER_FIRST_RECHARGE:
                curNode = sp._firstrechargeLayer;
                break
        }
        return curNode;
    }
    addLayer(type:HUITYPE){
        var node = director.getScene().getChildByName("Root2D").getChildByName("persistRootNode");
        var sp = node.getComponent(PersistRootLayer);
        var layer = null;
        switch(type){
            case HUITYPE.LAYER_ADDCASH:
                layer = sp.addCashLayer();
                break;
            case HUITYPE.LAYER_REWARD:
                layer = sp.addRwdLtPre();
                break;
            case HUITYPE.LAYER_ADDCOIN_TIPS:
                layer = sp.addcoinPre();
                break;
            case HUITYPE.LAYER_ADDCOIN_GAIN:
                layer = sp.addCoinGain();
                break;
            case HUITYPE.LAYER_WITHOUT_100:
                layer = sp.addWithout100Tips();
                break;
            case HUITYPE.LAYER_WKVP:
                layer = sp.addWKvp();
                break;
            case HUITYPE.GET_CASH:
                layer = sp.showGetCashLayer();
                break
            case HUITYPE.LAYER_FIRST_RECHARGE:
                layer = sp.firstRechargeLayer();
                break
            case HUITYPE.LAYER_BANKRUPTCY_ACTIVITY:
                layer = sp.bankruptcyActivityLayer();
                break
        }
        return layer;
    }
    removeLayer(type:HUITYPE){
        var node = director.getScene().getChildByName("Root2D").getChildByName("persistRootNode");
        var sp = node.getComponent(PersistRootLayer);
        switch(type){
            case HUITYPE.LAYER_ADDCASH:
                sp.removeCashLayer();
                break;
            case HUITYPE.LAYER_REWARD:
                sp.removeRwardPre();
                break;
            case HUITYPE.LAYER_ADDCOIN_TIPS:
                sp.removeCoinPre();
                break;
            case HUITYPE.LAYER_ADDCOIN_GAIN:
                sp.removeCoinPre();
                break;
            case HUITYPE.LAYER_WITHOUT_100:
                sp.removeWithout100Tips();
                break;
            case HUITYPE.LAYER_WKVP:
                sp.removeWKvp();
                break;
            case HUITYPE.GET_CASH:
                sp.remGetCashLayer();
                break
            case HUITYPE.LAYER_FIRST_RECHARGE:
                sp.removeFirstRechargeLayer();
                break
            case HUITYPE.LAYER_SHOP_MODIFY:
                sp.removeShopModifyLayer()
                break
            case HUITYPE.LAYER_BANKRUPTCY_ACTIVITY:
                sp.removeBankruptcyActivityLayer();
                break
        }
    }
    
    
}
