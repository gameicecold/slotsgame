import { _decorator, Component, instantiate, Node, Prefab, size, Size, v3,screen, log } from 'cc';
import { HalloweenSocketManager } from './manager/HalloweenSocketManager';
import { GameFrameEngine } from '../../../Script/Model/GameFrameEngine';
import SceneManager from '../../../Script/Model/SceneManager';
import { ExternalFun } from '../../../Script/External/ExternalFun';
import { HalloweenEventManager } from './manager/HalloweenEventManager';
import { HallHttpDataMgr } from '../../Hall/script/External/HallDataMgr';
import { HttpMgr } from '../../../Script/Net/HttpMgr';
import { SceneConst } from '../../../Script/Model/SceneConst';
import { GlobalUserItem } from '../../../Script/Model/GlobalUserItem';
import { tagMobileUserInfoHead } from '../../../Script/Head/CMD_GameServer';
import { CMD_HW_GameConfig,CMD_S_User_Rechange_Success, HALLOWEEN_GAME_EVENT } from './HalloweenGameProtocol';
import { LBGameBase1 } from '../../Hall/script/Game/LB/LBGameBase1';
const { ccclass, property } = _decorator;

@ccclass('HalloweenScene')
export class HalloweenScene extends LBGameBase1 {
    @property(Node)
    content:Node = null

    @property(Prefab)
    halloweenPre:Prefab = null;

    @property(Prefab)
    shopPre:Prefab = null;

    public gameSocketMgr:HalloweenSocketManager = null;

    private m_lan:Size = size(1624, 750);
    private m_pro:Size = size(750, 1624);

    protected onLoad(): void {
        this.gameSocketMgr = HalloweenSocketManager.instance;

        GameFrameEngine.getInstance().setViewFrame(this)
        SceneManager.getInstance().currGameSceneScript = this;

        let oly = instantiate(this.halloweenPre);
        oly.position = v3(0,0,0)
        this.content.addChild(oly);

        GameFrameEngine.getInstance().SendGameOption();

        ExternalFun.ScreenResize1(this.m_pro, this.m_lan);
        ExternalFun.reqFullScreen();

        HalloweenEventManager.instance.registerMsg("HALLOWEEN_SHOW_SHOP", this.showShopLayer, this)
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

        HalloweenSocketManager.releaseSelf()
        HalloweenEventManager.releaseSelf();
    }

    pResize(){
        ExternalFun.ScreenResize1(this.m_pro, this.m_lan);
    }

    start() {

    }

    update(deltaTime: number) {
        
    }

    onEventUserScore(item:tagMobileUserInfoHead){
        log("[HalloweenScene] onEventUserScore", item)
        HalloweenEventManager.instance.postMsg(HALLOWEEN_GAME_EVENT.EVENT_UPDATE_SCORE, item)
        // todo unuse
    }

    // 游戏场景
    onEventGameScene(gameStatus: number, cmdData: any){
        log("[HalloweenScene] onEventGameScene", gameStatus)
        let gConfig:CMD_HW_GameConfig = new CMD_HW_GameConfig().read(cmdData);
        log("[onEventGameScene] gConfig", gConfig)

        HalloweenEventManager.instance.postMsg(HALLOWEEN_GAME_EVENT.HALLOWEEN_GAME_EVENT_CONFIG, gConfig);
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


