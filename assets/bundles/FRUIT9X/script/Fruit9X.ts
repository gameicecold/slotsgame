import { _decorator, Component, Node, Prefab, Size, size,screen, instantiate, v3, log } from 'cc';
import { Fruit9XSocketManager } from './Manager/Fruit9XSocketManager';
import { Fruit9xEventManager } from './Manager/Fruit9xEventManager';
import { GameFrameEngine } from '../../../Script/Model/GameFrameEngine';
import SceneManager from '../../../Script/Model/SceneManager';
import { ExternalFun } from '../../../Script/External/ExternalFun';
import { SceneConst } from '../../../Script/Model/SceneConst';
import { GlobalUserItem } from '../../../Script/Model/GlobalUserItem';
import { tagMobileUserInfoHead } from '../../../Script/Head/CMD_GameServer';
import { CMD_F9_GameConfig, FRUIT9X_EVENT_CONFIG } from './Fruit9XGameProtocol';
import { HallHttpDataMgr } from '../../Hall/script/External/HallDataMgr';
import { HttpMgr } from '../../../Script/Net/HttpMgr';
import { Fruit9XGameSence } from './Fruit9XGameSence';
import GameTool from '../../../Script/Game/GameTool';
import { LBGameBase1 } from '../../Hall/script/Game/LB/LBGameBase1';
const { ccclass, property } = _decorator;

@ccclass('Fruit9X')
export class Fruit9X extends LBGameBase1 {

    @property(Node)
    content:Node = null;

    @property(Prefab)
    fruit9xPre:Prefab = null;

    // @property(Prefab)
    // shopPre:Prefab = null;
    
    
    public gameSocketMgr:Fruit9XSocketManager = null;
    public gameSceneCript:Fruit9XGameSence = null;

    protected onLoad(): void {
        this.gameSocketMgr = Fruit9XSocketManager.instance;

        GameFrameEngine.getInstance().setViewFrame(this)
        SceneManager.getInstance().currGameSceneScript = this;

        let oly = instantiate(this.fruit9xPre);
        oly.position = v3(0,0,0)
        this.content.addChild(oly);
        this.gameSceneCript = oly.getComponent(Fruit9XGameSence);

        GameFrameEngine.getInstance().SendGameOption();
        ExternalFun.ScreenResize1(this.m_pro, this.m_lan);
        ExternalFun.reqFullScreen();

        Fruit9xEventManager.instance.registerMsg(FRUIT9X_EVENT_CONFIG.EVENT_GAME_SHOW_GET_MONEY,this.showShopLayer, this)
    }

    private m_lan:Size = size(1624, 750);
    private m_pro:Size = size(750, 1624);
    protected onEnable(): void {
        screen.on("window-resize", this.pResize, this)
		screen.on("orientation-change", this.pResize, this)
		screen.on("fullscreen-change", this.pResize, this)
    }

    protected onDisable(): void {
        screen.off("window-resize", this.pResize, this)
		screen.off("orientation-change", this.pResize, this)
		screen.off("fullscreen-change", this.pResize, this)

        Fruit9XSocketManager.releaseSelf()
        Fruit9xEventManager.releaseSelf();
    }

    pResize(){
        ExternalFun.ScreenResize1(this.m_pro, this.m_lan);
    }

    onEventUserScore(item:tagMobileUserInfoHead){
        log("[Fruit9X] onEventUserScore", item)
        // Fruit9xEventManager.instance.postMsg(FRUIT9X_EVENT_CONFIG.FRUIT9X_UPDATE_USER_SCORE, item)
        this.gameSceneCript.upPlayerInfo(GameTool.getScoreFmt(item.lScore))
    }

    // 游戏场景
    onEventGameScene(gameStatus: number, cmdData: any){
        log("[Fruit9X] onEventGameScene", gameStatus)
        // todo
        let gConfig:CMD_F9_GameConfig = new CMD_F9_GameConfig().read(cmdData);
        log("[onEventGameScene] gConfig", gConfig)

        Fruit9xEventManager.instance.postMsg(FRUIT9X_EVENT_CONFIG.EVENT_GAME_SCENE_CONFIG, gConfig);
    }

    start() {

    }

    update(deltaTime: number) {
        
    }

    // showShopLayer(){
    //     let self = this;
	// 	let callBack = function(err, pInfo)
	// 	{
	// 		log("[addAddCashLayer]", pInfo)
	// 		if (pInfo.code == 200) {
	// 			HallHttpDataMgr.getInstance().shopConfList = pInfo.data;
				
    //             // 显示商城
	// 			var layer = instantiate(self.shopPre);
    //             layer.setPosition(v3(0));
	// 			self.content.insertChild(layer, 100);
				

	// 		} else {// 提示错误信息
	// 			ExternalFun.getToastLayer().showToast(2, pInfo.msg);
	// 		}
	// 	}

	// 	// 请求商城信息
	// 	HttpMgr.getInstance().getShopInfo(callBack);
    // }
}


