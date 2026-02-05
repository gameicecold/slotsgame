import { _decorator, Component, instantiate, log, Node, Prefab, size, Size, screen, v3 } from 'cc';
import { GameFrameEngine } from '../../../Script/Model/GameFrameEngine';
import { OlympusSocketManager } from './manager/OlympusSocketManager';
import SceneManager from '../../../Script/Model/SceneManager';
import { SceneConst } from '../../../Script/Model/SceneConst';
import { GlobalUserItem } from '../../../Script/Model/GlobalUserItem';
import { tagMobileUserInfoHead } from '../../../Script/Head/CMD_GameServer';
import { ExternalFun } from '../../../Script/External/ExternalFun';
import { OlympusEventManager } from './manager/OlympusEventManager';
import { HallHttpDataMgr } from '../../Hall/script/External/HallDataMgr';
import { HttpMgr } from '../../../Script/Net/HttpMgr';
import { CMD_O_GameConfig, OLYMPUS_EVENT_CONFIG } from './OlympusGameConfig';
import { AudioPlay } from '../../../Script/External/AudioPlay';
import { LBGameBase1 } from '../../Hall/script/Game/LB/LBGameBase1';
const { ccclass, property } = _decorator;

@ccclass('Olympus')
export class Olympus extends LBGameBase1 {

    @property(Node)
    content:Node = null;

    @property(Node)
    content1:Node = null;

    @property(Prefab)
    olympusPre:Prefab = null;

    // @property(Prefab)
    // shopPre:Prefab = null;

    public gameSocketMgr:OlympusSocketManager = null;

    private m_lan:Size = size(1624, 750);
    private m_pro:Size = size(750, 1624);
    protected onLoad(): void {

        this.gameSocketMgr = OlympusSocketManager.instance;

        GameFrameEngine.getInstance().setViewFrame(this)
        SceneManager.getInstance().currGameSceneScript = this;

        let oly = instantiate(this.olympusPre);
        oly.position = v3(0,0,0)
        oly.active = true
        this.content.addChild(oly);

        GameFrameEngine.getInstance().SendGameOption();

        ExternalFun.ScreenResize1(this.m_pro, this.m_lan);
        ExternalFun.reqFullScreen();

        OlympusEventManager.instance.registerMsg("OLYMPUS_SHOW_SHOP", this.showShopLayer, this)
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

        OlympusSocketManager.releaseSelf()
        OlympusEventManager.releaseSelf();
    }

    pResize(){
        ExternalFun.ScreenResize1(this.m_pro, this.m_lan);
    }

    start() {

    }

    onShow(){
        AudioPlay.getInstance().resumeMusic();
    }

    update(deltaTime: number) {
        
    }

    onEventUserScore(item:tagMobileUserInfoHead){
        log("[Olympus] onEventUserScore", item)
        OlympusEventManager.instance.postMsg(OLYMPUS_EVENT_CONFIG.EVENT_UPDATE_SCORE, item)
    }

    // 游戏场景
    onEventGameScene(gameStatus: number, cmdData: any){
        log("[Olympus] onEventGameScene", gameStatus)
        let gConfig:CMD_O_GameConfig = new CMD_O_GameConfig().read(cmdData);
        log("[onEventGameScene] gConfig", gConfig)

        OlympusEventManager.instance.postMsg(OLYMPUS_EVENT_CONFIG.EVENT_GAME_SCENE_CONFIG, gConfig);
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
	// 			self.content1.insertChild(layer, 100);
				

	// 		} else {// 提示错误信息
	// 			ExternalFun.getToastLayer().showToast(2, pInfo.msg);
	// 		}
	// 	}

	// 	// 请求商城信息
	// 	HttpMgr.getInstance().getShopInfo(callBack);
    // }
}


