
/**
 * Note: The original script has been commented out, due to the large number of changes in the script, there may be missing in the conversion, you need to convert it manually
 */
import { ExternalFun } from "../../../../Script/External/ExternalFun";
import { GameEventManager } from "../DataManager/SlotsGameEventManager";
import { GameDataManager } from "../DataManager/SlotsGameDataManager";
import { EventConst, WindowConst } from "../Config/SlotsCMD_GAME";
import MainLayer from "./SlotsMainLayer";
import RuleLayer from "./SlotsRuleLayer";
import { HttpMgr } from "../../../../Script/Net/HttpMgr";
// import { tagRechargeConfig } from "../../../Hall/script/Head/CMD_HallFrame";
import { HallHttpDataMgr } from "../../../Hall/script/External/HallDataMgr";
import PrizeLayer from "./SlotsPrizeLayer";
import WinLayer from "./SlotsWinLayer";
import FreeLayer from "./SlotsFreeLayer";
import { Component, Prefab, _decorator, instantiate,Node, Tween, tween, log, v3 } from "cc";
import { MyEvent } from "../../../../Script/Model/EventTargetManager";

const {ccclass, property} = _decorator;

@ccclass("SlotsContent")
export default class SlotsContent extends Component {
    @property(Prefab)
    MainLayerPrefab:Prefab = null;
    @property(Prefab)
    RuleLayerPrefab:Prefab = null;
    @property(Prefab)
    prizeLayerPrefab:Prefab = null;
    @property(Prefab)
    winLayerPrefab:Prefab = null;
    @property(Prefab)
    freeLayerPrefab:Prefab = null;
    // @property(Prefab)
    // shopLayerPrefab:Prefab = null;
    

    mainLayer:Node = null;
    ruleLayer:Node = null;
    prizeLayer:Node = null;
    winLayer:Node = null;
    freeLayer:Node = null;
    onLoad () {
        this.createPrefabe();
        this.initPrefabe();
        this.addEvents();

        GameDataManager.instance.clearData();
        this.clearContentScene();
    }

    start () {
        GameDataManager.playBgMusic(WindowConst.SOUND_SLOT_BACKGROUND);
    }

    addEvents(){
        GameEventManager.instance.registerMsg(EventConst.OPEN_RULE, this.onOpenRule, this);
        GameEventManager.instance.registerMsg(EventConst.PLAY_MUSIC, this.onPlayMusic, this);
        GameEventManager.instance.registerMsg(EventConst.SET_PRIZE, this.onSetPrize, this);
        GameEventManager.instance.registerMsg(EventConst.SET_WIN, this.onSetWin, this);
        GameEventManager.instance.registerMsg(EventConst.SET_FREE, this.onSetFree, this);
        GameEventManager.instance.registerMsg(EventConst.HIDE_RULE, this.onHideRule, this);
        // ExternalFun.getEventCenter().on("MSG_UPDATE_WEATH", this.onUpdataWeath, this);
    }

    onDisable(){
		ExternalFun.getEventCenter().targetOff(this);
	}
  
    private createPrefabe(){
        // 主界面
        this.mainLayer = instantiate(this.MainLayerPrefab);
        this.node.addChild(this.mainLayer);
        this.mainLayer.active = false;

        // 奖励层
        this.prizeLayer = instantiate(this.prizeLayerPrefab);
        this.node.addChild(this.prizeLayer);
        this.prizeLayer.active = false;

        // 胜利层
        this.winLayer = instantiate(this.winLayerPrefab);
        this.node.addChild(this.winLayer);
        this.winLayer.active = false;

        // 免费次数层
        this.freeLayer = instantiate(this.freeLayerPrefab);
        this.node.addChild(this.freeLayer);
        this.freeLayer.active = false;

        // 规则层
        this.ruleLayer = instantiate(this.RuleLayerPrefab);
        this.node.addChild(this.ruleLayer);
        this.ruleLayer.active = false;
        
    }

    public mainLayerSp:MainLayer= null;
    public ruleLayerSp:RuleLayer = null;
    public prizeLayerSp:PrizeLayer = null;
    public winLayerSp:WinLayer = null;
    public freeLayerSp:FreeLayer = null;
    initPrefabe(){
        this.mainLayerSp = this.mainLayer.getComponent(MainLayer);
        this.ruleLayerSp = this.ruleLayer.getComponent(RuleLayer);
        this.prizeLayerSp = this.prizeLayer.getComponent(PrizeLayer);
        this.winLayerSp = this.winLayer.getComponent(WinLayer);
        this.freeLayerSp = this.freeLayer.getComponent(FreeLayer);
    }

    clearContentScene(){
        // this.node.stopAllActions();
        Tween.stopAllByTarget(this.node)
        tween(this.node).stop()

    }

    ///////////////////////////////////////////
    // 打开规则界面
    onOpenRule()
    {
        this.ruleLayer.active = true;
    }

    onPlayMusic(data:MyEvent)
    {
        let name = data.detail;
        GameDataManager.playBgMusic(name);
    }

    // 设置奖励
    onSetPrize(data:MyEvent)
    {
        if (data.detail)
        {
            let bShow = data.detail[0];
            let prizeData = data.detail[1];
            this.prizeLayer.active = bShow;
            if (prizeData)
            {
                this.prizeLayerSp.setPrize(prizeData);
            }
        }
        
    }

    // 设置胜利
    onSetWin(data:MyEvent)
    {
        log("[SlotsContent]onSetWin", data)
        if (data.detail)
        {
            let bShow = data.detail[0];
            this.winLayer.active = bShow;
            if (bShow)
            {
                let winData = data.detail[1];
                this.winLayerSp.setWinData(winData);
            }
        }
    }

    // 设置免费次数
    onSetFree(data:MyEvent)
    {
        if (data.detail)
        {
            let bShow = data.detail[0];
            this.freeLayer.active = bShow;
            if (bShow)
            {
                let freeCount = data.detail[1];
                this.freeLayerSp.setShow(freeCount);
            }
        }
    }

    // 关闭规则界面
    onHideRule(data:MyEvent)
    {
        this.ruleLayer.active = false;
    }

    //更新金币
    onUpdataWeath(){
        // 刷新金币
        this.mainLayerSp.setGoldNum();
    }

    // 商城操作
	// addAddCashLayer() {
	// 	let self = this;
	// 	let callBack = function(err, pInfo)
	// 	{
	// 		log("[addAddCashLayer]", pInfo)
	// 		if (pInfo.code == 200) {
	// 			HallHttpDataMgr.getInstance().shopConfList = pInfo.data;
				
    //             // 显示商城
	// 			var layer = instantiate(self.shopLayerPrefab);
	// 			self.node.insertChild(layer, 100);
	// 			layer.setPosition(v3(0));

	// 		} else {// 提示错误信息
	// 			ExternalFun.getToastLayer().showToast(2, pInfo.msg);
	// 		}
	// 	}

	// 	// 请求商城信息
	// 	HttpMgr.getInstance().getShopInfo(callBack);
	// }
}
