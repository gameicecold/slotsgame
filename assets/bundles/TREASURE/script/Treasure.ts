import { _decorator, Component, instantiate, log, Node, Prefab, size, Size, screen, v3 } from 'cc';
import { GameFrameEngine } from '../../../Script/Model/GameFrameEngine';
import { TreasureSocketManager } from './manager/TreasureSocketManager';
import SceneManager from '../../../Script/Model/SceneManager';
import { SceneConst } from '../../../Script/Model/SceneConst';
import { GlobalUserItem } from '../../../Script/Model/GlobalUserItem';
import { tagMobileUserInfoHead } from '../../../Script/Head/CMD_GameServer';
import { ExternalFun } from '../../../Script/External/ExternalFun';
import { TreasureEventManager } from './manager/TreasureEventManager';
import { HallHttpDataMgr } from '../../Hall/script/External/HallDataMgr';
import { HttpMgr } from '../../../Script/Net/HttpMgr';
import { TreasureGameSence } from './TreasureGameSence';
import { CMD_GC_GameConfig , TREASURE_EVENT_CONFIG} from './TreasureGameProtocol';
import { LBGameBase1 } from '../../Hall/script/Game/LB/LBGameBase1';

import GameTool from '../../../Script/Game/GameTool';
const { ccclass, property } = _decorator;

@ccclass('Treasure')
export class Treasure extends LBGameBase1 {//Component

    @property(Node)
    content:Node = null;
    
    @property(Node)
    content1:Node = null;

    @property(Prefab)
    treasureGameSencePre:Prefab = null;

    // @property(Prefab)
    // shopPre:Prefab = null;

    public gameSocketMgr:TreasureSocketManager = null;
    public gameSceneCript:TreasureGameSence = null;
    private m_lan:Size = size(1624, 750);
    private m_pro:Size = size(750, 1624);

    

    start() {

    }
    protected onLoad(): void {

        this.gameSocketMgr = TreasureSocketManager.instance;

        GameFrameEngine.getInstance().setViewFrame(this)
        SceneManager.getInstance().currGameSceneScript = this;

        let gc = instantiate(this.treasureGameSencePre)
        gc.position = v3(0,0,0)
        this.content.addChild(gc)
        this.gameSceneCript = gc.getComponent(TreasureGameSence);

        GameFrameEngine.getInstance().SendGameOption();

        ExternalFun.ScreenResize1(this.m_pro, this.m_lan);
        ExternalFun.reqFullScreen();

        
        TreasureEventManager.instance.registerMsg(TREASURE_EVENT_CONFIG.EVENT_GAME_SHOW_GET_MONEY,this.showShopLayer, this)     
    }

    protected onEnable(): void {
        screen.on("window-resize", this.pResize, this)
		screen.on("orientation-change", this.pResize, this)
		screen.on("fullscreen-change", this.pResize, this)
    }

    protected onDisable(): void {
        screen.off("window-resize", this.pResize, this)
		screen.off("orientation-change", this.pResize, this)
		screen.off("fullscreen-change", this.pResize, this)

        TreasureSocketManager.releaseSelf()
        TreasureEventManager.releaseSelf();
    }

    pResize(){
        ExternalFun.ScreenResize1(this.m_pro, this.m_lan);
    }

    onEventUserScore(item:tagMobileUserInfoHead){
        log(" FruitSL onEventUserScore", item)
        //GoldTigerEventManager.instance.postMsg(GOLDTIGER_EVENT_CONFIG.EVENT_UPDATE_SCORE, item)
        this.gameSceneCript.upPlayerInfo(GameTool.getScoreFmt(item.lScore))
    }

    // 游戏场景
    onEventGameScene(gameStatus: number, cmdData: any){
        log("[GoldTiger] onEventGameScene", gameStatus)
        let gConfig:CMD_GC_GameConfig = new CMD_GC_GameConfig().read(cmdData);

        TreasureEventManager.instance.postMsg(TREASURE_EVENT_CONFIG.EVENT_GAME_SCENE_CONFIG, gConfig);
    }
 
    //showShopLayer(){
    //     let self = this;
	// 	let callBack = function(err, pInfo)
	// 	{
	// 		log("[addAddCashLayer]", pInfo)
	// 		if (pInfo.code == 200) {
	// 			HallHttpDataMgr.getInstance().shopConfList = pInfo.data;
				
    //             // 显示商城
	// 			var layer = instantiate(self.shopPre);
    //             layer.setPosition(v3(0));
	// 			self.content1.insertChild(layer, 100);
			
	// 		} else {// 提示错误信息
	// 			ExternalFun.getToastLayer().showToast(2, pInfo.msg);
	// 		}
	// 	}

	// 	// 请求商城信息
	// 	HttpMgr.getInstance().getShopInfo(callBack);
    // }
}


