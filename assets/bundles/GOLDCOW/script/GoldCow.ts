import { _decorator, Component, Node, Prefab, size, Size,screen, log, instantiate, v3 } from 'cc';
import { ExternalFun } from '../../../Script/External/ExternalFun';
import { GameFrameEngine } from '../../../Script/Model/GameFrameEngine';
import { SceneConst } from '../../../Script/Model/SceneConst';
import SceneManager from '../../../Script/Model/SceneManager';
import { GlobalUserItem } from '../../../Script/Model/GlobalUserItem';
import { tagMobileUserInfoHead } from '../../../Script/Head/CMD_GameServer';
import { GoldCowSocketManager } from './manager/GoldCowSocketManager';
import { GoldCowEventManager } from './manager/GoldCowEventManager';
import { GoldCowGameSence } from './GoldCowGameSence';
import { CMD_GC_GameConfig } from './GoldCowGameProtocol';
import { HallHttpDataMgr } from '../../Hall/script/External/HallDataMgr';
import { HttpMgr } from '../../../Script/Net/HttpMgr';
import GameTool from '../../../Script/Game/GameTool';
import { LBGameBase1 } from '../../Hall/script/Game/LB/LBGameBase1';
const { ccclass, property } = _decorator;

@ccclass('GoldCow')
export class GoldCow extends LBGameBase1 {
    @property(Node)
    content:Node = null;

    @property(Prefab)
    goldCowGameScenePre:Prefab = null;

    @property(Prefab)
    goldCowShop:Prefab = null;

    private m_lan:Size = size(1624, 750);
    private m_pro:Size = size(750, 1624);

    public gameSocketMgr:GoldCowSocketManager = null;
    public gameSceneCript:GoldCowGameSence = null;
    protected onLoad(): void {
        this.gameSocketMgr = GoldCowSocketManager.instance;
        GameFrameEngine.getInstance().setViewFrame(this)
        SceneManager.getInstance().currGameSceneScript = this;

        let gc = instantiate(this.goldCowGameScenePre)
        gc.position = v3(0,0,0)
        this.content.addChild(gc)
        this.gameSceneCript = gc.getComponent(GoldCowGameSence);
        GameFrameEngine.getInstance().SendGameOption();
        ExternalFun.ScreenResize1(this.m_pro, this.m_lan);
        ExternalFun.reqFullScreen();
    }
    start() {

        GoldCowEventManager.instance.registerMsg("GOLDCOW_SHOW_SHOP", this.showShopLayer, this)
    }

    // showShop(){
    //     let self = this;
	// 	let callBack = function(err, pInfo)
	// 	{
	// 		log("[addAddCashLayer]", pInfo)
	// 		if (pInfo.code == 200) {
	// 			HallHttpDataMgr.getInstance().shopConfList = pInfo.data;
				
    //             // 显示商城
	// 			var layer = instantiate(self.goldCowShop);
    //             layer.setPosition(v3(0));
	// 			self.content.insertChild(layer, 100);
				

	// 		} else {// 提示错误信息
	// 			ExternalFun.getToastLayer().showToast(2, pInfo.msg);
	// 		}
	// 	}

	// 	// 请求商城信息
	// 	HttpMgr.getInstance().getShopInfo(callBack);
    // }
    protected onEnable(): void {
        screen.on("window-resize", this.pResize, this)
		screen.on("orientation-change", this.pResize, this)
		screen.on("fullscreen-change", this.pResize, this)
    }

    protected onDisable(): void {
        screen.off("window-resize", this.pResize, this)
		screen.off("orientation-change", this.pResize, this)
		screen.off("fullscreen-change", this.pResize, this)

        GoldCowSocketManager.releaseSelf();
        GoldCowEventManager.releaseSelf();
    }

    pResize(){
        ExternalFun.ScreenResize1(this.m_pro, this.m_lan);
    }

    onEventUserScore(item:tagMobileUserInfoHead){
        log("[Olympus] onEventUserScore", item)
        // GoldCowEventManager.instance.postMsg("GOLDCOW_EVENT_UPDATE_SCORE", item)
        this.gameSceneCript.upPlayerInfo(GameTool.getScoreFmt(item.lScore))
    }

    // 游戏场景
    onEventGameScene(gameStatus: number, cmdData: any){
        log("[Olympus] onEventGameScene", gameStatus)
        let gConfig:CMD_GC_GameConfig = new CMD_GC_GameConfig().read(cmdData);
        // log("[onEventGameScene] gConfig", gConfig)

        GoldCowEventManager.instance.postMsg("GOLD_COW_CONFIG", gConfig);
    }

}


